const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const db = require('./db');

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;
const MAX_BODY_BYTES = 15 * 1024 * 1024; // 15 MB para suportar uploads de fotos em base64
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 dias
const SESSION_SECRET =
  process.env.EMS_SESSION_SECRET ||
  crypto.createHash('sha256').update(`${db.DB_PATH}::ems-admin-session-secret-v1`).digest('hex');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.jfif': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(body);
}

// =========================================================================
// SESSÃO & AUTORIZAÇÃO (HMAC-SHA256 + VALIDAÇÃO NO BANCO)
// =========================================================================
function createSessionToken(user) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: user.id,
      role: user.role,
      exp: Date.now() + SESSION_TTL_MS
    }),
    'utf8'
  ).toString('base64url');

  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function buildSessionCookie(token, maxAgeSeconds = Math.floor(SESSION_TTL_MS / 1000)) {
  return `ems_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAgeSeconds}`;
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

function extractRequestToken(req) {
  const authHeader = String(req.headers.authorization || '').trim();
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie);
  if (cookies.ems_session) {
    return cookies.ems_session;
  }
  return '';
}

function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payloadB64, sig] = token.split('.');
  if (!payloadB64 || !sig) return null;

  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!decoded || !decoded.sub || !decoded.exp || Date.now() > decoded.exp) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

function requireAdminSession(req, res) {
  const token = extractRequestToken(req);
  if (!token) {
    sendJson(res, 401, { error: 'Não autenticado. Faça login como administrador.' });
    return null;
  }

  const claims = verifySessionToken(token);
  if (!claims) {
    sendJson(res, 401, { error: 'Sessão inválida ou expirada. Faça login novamente.' });
    return null;
  }

  const liveUser = db.getUserById(claims.sub);
  if (!liveUser) {
    sendJson(res, 401, { error: 'Usuário da sessão não encontrado.' });
    return null;
  }

  if (liveUser.role !== 'admin') {
    sendJson(res, 403, { error: 'Acesso negado: recurso exclusivo para administradores.' });
    return null;
  }

  return liveUser;
}

// =========================================================================
// GERAÇÃO DE CSVs (UTF-8 BOM + SEPARADOR ';') E COMPACTADOR .ZIP NATIVO
// =========================================================================
const UTF8_BOM = '\uFEFF';

function escapeCsvCell(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[;"\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildCsvContent(rows) {
  return UTF8_BOM + rows.map((row) => row.map(escapeCsvCell).join(';')).join('\r\n') + '\r\n';
}

function formatMoneyCsv(val) {
  return Number(val || 0).toFixed(2).replace('.', ',');
}

function formatHoursCsv(val) {
  return Number(val || 0).toFixed(2).replace('.', ',');
}

function formatDatePtBr(dateKey) {
  const str = String(dateKey || '');
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : str;
}

function sanitizeFileSlug(text) {
  return (
    String(text || 'Professor')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'Professor'
  );
}

function buildPeriodSuffix(filters) {
  if (filters.startDate && filters.endDate) {
    if (filters.startDate === filters.endDate) return `dia_${filters.startDate}`;
    return `${filters.startDate}_a_${filters.endDate}`;
  }
  if (filters.startDate) return `a_partir_${filters.startDate}`;
  if (filters.endDate) return `ate_${filters.endDate}`;
  return 'todo_periodo';
}

function resolveDateFiltersFromQuery(searchParams) {
  const singleDate = (searchParams.get('date') || '').trim();
  if (singleDate) {
    return { startDate: singleDate, endDate: singleDate };
  }
  return {
    startDate: (searchParams.get('start') || '').trim(),
    endDate: (searchParams.get('end') || '').trim()
  };
}

function formatPeriodLabel(filters = {}) {
  if (filters.startDate && filters.endDate && filters.startDate === filters.endDate) {
    return `Dia ${formatDatePtBr(filters.startDate)}`;
  }
  if (filters.startDate || filters.endDate) {
    return `${formatDatePtBr(filters.startDate) || 'Início'} até ${formatDatePtBr(filters.endDate) || 'Hoje'}`;
  }
  return 'Todo o período';
}

function generateResumoFinanceiroCsv(report) {
  const periodLabel = formatPeriodLabel(report.filters);

  const rows = [
    ['Relatório Financeiro EMS — Escola Mineira de Squash', '', '', '', '', ''],
    ['Período Filtrado', periodLabel, '', '', '', ''],
    ['', '', '', '', '', ''],
    ['Categoria', 'Descrição', 'Quantidade', 'Minutos Totais', 'Horas Totais', 'Faturamento (R$)']
  ];

  for (const c of report.rentalsByCourt) {
    rows.push([
      'Locação por Quadra',
      c.courtLabel,
      c.count,
      c.totalMinutes,
      formatHoursCsv(c.totalHours),
      formatMoneyCsv(c.totalRevenue)
    ]);
  }

  rows.push([
    'Subtotal Locações',
    'Total Geral de Locações de Quadra',
    report.rentalsSummary.count,
    report.rentalsSummary.totalMinutes,
    formatHoursCsv(report.rentalsSummary.totalHours),
    formatMoneyCsv(report.rentalsSummary.totalRevenue)
  ]);

  for (const p of report.professors) {
    rows.push([
      'Aulas por Professor',
      p.professor,
      p.count,
      p.totalMinutes,
      formatHoursCsv(p.totalHours),
      formatMoneyCsv(p.totalRevenue)
    ]);
  }

  rows.push([
    'Subtotal Aulas',
    'Total Geral de Aulas (Individuais e Duplas)',
    report.classesSummary.count,
    report.classesSummary.totalMinutes,
    formatHoursCsv(report.classesSummary.totalHours),
    formatMoneyCsv(report.classesSummary.totalRevenue)
  ]);

  rows.push([
    'FATURAMENTO GERAL',
    'Total Consolidado (Locações + Aulas)',
    report.grandTotal.count,
    report.grandTotal.totalMinutes,
    formatHoursCsv(report.grandTotal.totalHours),
    formatMoneyCsv(report.grandTotal.totalRevenue)
  ]);

  return buildCsvContent(rows);
}

function generateLocacoesCsv(report) {
  const periodLabel = formatPeriodLabel(report.filters);
  const rows = [
    ['Relatório de Locações de Quadra — EMS', '', '', '', '', '', '', '', '', ''],
    ['Período Filtrado', periodLabel, '', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', '', '', ''],
    ['ID', 'Data', 'Horário', 'Duração (min)', 'Quadra', 'Cliente', 'Telefone', 'E-mail', 'Status', 'Valor (R$)']
  ];

  for (const r of report.rentals) {
    rows.push([
      r.id,
      formatDatePtBr(r.dateKey),
      r.time,
      r.durationMinutes,
      r.courtLabel,
      r.studentName,
      r.studentPhone,
      r.studentEmail,
      r.status,
      formatMoneyCsv(r.totalPrice)
    ]);
  }

  rows.push([
    'TOTAL LOCAÇÕES',
    '',
    '',
    report.rentalsSummary.totalMinutes,
    `${report.rentalsSummary.count} locação(ões)`,
    '',
    '',
    '',
    `${formatHoursCsv(report.rentalsSummary.totalHours)} h`,
    formatMoneyCsv(report.rentalsSummary.totalRevenue)
  ]);

  return buildCsvContent(rows);
}

function generateProfessorClassesCsv(profGroup, filters = {}) {
  const periodLabel = formatPeriodLabel(filters);
  const rows = [
    ['Relatório Individual de Aulas — EMS', '', '', '', '', '', '', '', '', '', '', '', '', ''],
    ['Professor', profGroup.professor, 'Período Filtrado', periodLabel, '', '', '', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', '', '', '', '', '', '', ''],
    [
      'ID',
      'Data',
      'Horário',
      'Duração (min)',
      'Quadra',
      'Modalidade',
      'Frequência',
      'Plano',
      'Professor',
      'Aluno',
      'Telefone',
      'E-mail',
      'Status',
      'Valor (R$)'
    ]
  ];

  for (const item of profGroup.classes) {
    rows.push([
      item.id,
      formatDatePtBr(item.dateKey),
      item.time,
      item.durationMinutes,
      item.courtLabel,
      item.typeLabel,
      item.frequencyLabel,
      item.planLabel,
      item.professor,
      item.studentName,
      item.studentPhone,
      item.studentEmail,
      item.status,
      formatMoneyCsv(item.totalPrice)
    ]);
  }

  rows.push([
    'TOTAL PROFESSOR',
    '',
    '',
    profGroup.totalMinutes,
    `${profGroup.count} aula(s)`,
    `${formatHoursCsv(profGroup.totalHours)} h`,
    '',
    '',
    profGroup.professor,
    '',
    '',
    '',
    '',
    formatMoneyCsv(profGroup.totalRevenue)
  ]);

  return buildCsvContent(rows);
}

function buildFinanceZipEntries(report) {
  const entries = [
    {
      name: 'financeiro/resumo_financeiro.csv',
      data: Buffer.from(generateResumoFinanceiroCsv(report), 'utf8')
    },
    {
      name: 'financeiro/locacoes_quadras.csv',
      data: Buffer.from(generateLocacoesCsv(report), 'utf8')
    }
  ];

  const usedSlugs = new Set();
  for (const profGroup of report.professors) {
    let slug = sanitizeFileSlug(profGroup.professor);
    let candidate = slug;
    let suffix = 2;
    while (usedSlugs.has(candidate.toLowerCase())) {
      candidate = `${slug}_${suffix++}`;
    }
    usedSlugs.add(candidate.toLowerCase());

    entries.push({
      name: `financeiro/aulas_${candidate}.csv`,
      data: Buffer.from(generateProfessorClassesCsv(profGroup, report.filters), 'utf8')
    });
  }

  return entries;
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computeCrc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function getDosDateTime(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  return { dosDate, dosTime };
}

function createZipArchiveBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const { dosDate, dosTime } = getDosDateTime();

  for (const entry of entries) {
    const nameBuf = Buffer.from(String(entry.name).replace(/\\/g, '/'), 'utf8');
    const rawData = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const crc = computeCrc32(rawData);
    const deflated = zlib.deflateRawSync(rawData, { level: 6 });
    const useDeflate = deflated.length < rawData.length;
    const compData = useDeflate ? deflated : rawData;
    const method = useDeflate ? 8 : 0;
    const flags = 0x0800; // UTF-8 filename flag

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(flags, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compData.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(flags, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compData.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    localParts.push(localHeader, nameBuf, compData);
    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compData.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Payload muito grande.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('JSON inválido.'));
      }
    });
    req.on('error', reject);
  });
}

function serveStaticFile(reqPath, res) {
  const cleanPath = reqPath === '/' ? '/SiteEMS.html' : reqPath;
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(ROOT_DIR, safePath);

  if (!fullPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end('Acesso negado');
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo não encontrado');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  if (pathname.startsWith('/api/')) {
    try {
      if (req.method === 'GET' && pathname === '/api/health') {
        return sendJson(res, 200, { ok: true, database: 'sqlite', path: db.DB_PATH });
      }

      if (req.method === 'POST' && pathname === '/api/auth/register') {
        const body = await readJsonBody(req);
        try {
          const user = db.createUser({
            name: body && body.name,
            email: body && body.email,
            phone: body && body.phone,
            password: body && body.password,
            role: 'student'
          });
          const token = createSessionToken(user);
          return sendJson(
            res,
            201,
            { user: { ...user, token }, token },
            { 'Set-Cookie': buildSessionCookie(token) }
          );
        } catch (authErr) {
          const status = authErr.statusCode || 400;
          return sendJson(res, status, { error: authErr.message });
        }
      }

      if (req.method === 'GET' && pathname === '/api/admin/professors') {
        return sendJson(res, 200, { professors: db.getAllProfessorUsers() });
      }

      if (req.method === 'POST' && pathname === '/api/admin/professors') {
        const body = await readJsonBody(req);
        if (!db.isAdminUser(body && body.adminUserId)) {
          return sendJson(res, 403, { error: 'Apenas administradores podem criar contas de professor.' });
        }
        try {
          const user = db.createUser({
            name: body && body.name,
            email: body && body.email,
            phone: body && body.phone,
            password: body && body.password,
            role: 'professor'
          });
          return sendJson(res, 201, { user });
        } catch (authErr) {
          const status = authErr.statusCode || 400;
          return sendJson(res, status, { error: authErr.message });
        }
      }

      if (req.method === 'PUT' && pathname.startsWith('/api/admin/professors/')) {
        const profId = decodeURIComponent(pathname.slice('/api/admin/professors/'.length));
        const body = await readJsonBody(req);
        if (!db.isAdminUser(body && body.adminUserId)) {
          return sendJson(res, 403, { error: 'Apenas administradores podem editar contas de professor.' });
        }
        try {
          const updatedUser = db.updateProfessorUser({
            userId: body && body.userId,
            currentName: body && body.currentName,
            name: body && body.nome,
            email: body && body.email,
            phone: body && body.phone,
            password: body && body.password
          });
          const profile = db.upsertProfessorProfile({
            id: profId,
            nome: body && body.nome,
            cargo: body && body.cargo,
            resumo: body && body.resumo,
            bio: body && body.bio,
            conquistas: body && body.conquistas,
            customPricing: body && body.customPricing
          });
          return sendJson(res, 200, { ok: true, profile, user: updatedUser });
        } catch (editErr) {
          const status = editErr.statusCode || 400;
          return sendJson(res, status, { error: editErr.message });
        }
      }

      if (req.method === 'POST' && pathname === '/api/auth/login') {
        const body = await readJsonBody(req);
        const identifier = body && body.identifier;
        const password = body && body.password;
        if (!identifier || !password) {
          return sendJson(res, 400, { error: 'Informe e-mail/telefone e senha.' });
        }
        const user = db.authenticateUser(identifier, password);
        if (!user) {
          return sendJson(res, 401, { error: 'E-mail/telefone ou senha incorretos.' });
        }
        const token = createSessionToken(user);
        return sendJson(
          res,
          200,
          { user: { ...user, token }, token },
          { 'Set-Cookie': buildSessionCookie(token) }
        );
      }

      if (req.method === 'POST' && pathname === '/api/auth/logout') {
        return sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildSessionCookie('', 0) });
      }

      // =====================================================================
      // RELATÓRIO FINANCEIRO & EXPORTAÇÕES (EXCLUSIVO ADMIN AUTENTICADO)
      // =====================================================================
      if (req.method === 'GET' && pathname === '/api/finance/summary') {
        if (!requireAdminSession(req, res)) return;
        const { startDate, endDate } = resolveDateFiltersFromQuery(url.searchParams);
        const report = db.getFinancialReport({ startDate, endDate });
        return sendJson(res, 200, report);
      }

      if (req.method === 'GET' && pathname === '/api/export/finance') {
        if (!requireAdminSession(req, res)) return;
        const { startDate, endDate } = resolveDateFiltersFromQuery(url.searchParams);
        const report = db.getFinancialReport({ startDate, endDate });
        const entries = buildFinanceZipEntries(report);
        const zipBuffer = createZipArchiveBuffer(entries);
        const filename = `ems_financeiro_geral_${buildPeriodSuffix(report.filters)}.zip`;

        res.writeHead(200, {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="${filename}"`,
          'Content-Length': zipBuffer.length,
          'Cache-Control': 'no-store'
        });
        return res.end(zipBuffer);
      }

      if (req.method === 'GET' && pathname === '/api/export/professor') {
        if (!requireAdminSession(req, res)) return;
        const profQuery = (url.searchParams.get('professor') || '').trim();
        if (!profQuery) {
          return sendJson(res, 400, { error: 'Informe o nome do professor para exportar.' });
        }
        const { startDate, endDate } = resolveDateFiltersFromQuery(url.searchParams);
        const report = db.getFinancialReport({ startDate, endDate });

        const found = report.professors.find(
          (p) => p.professor.toLowerCase() === profQuery.toLowerCase()
        ) || {
          professor: profQuery,
          count: 0,
          totalMinutes: 0,
          totalHours: 0,
          totalRevenue: 0,
          classes: []
        };

        const csvBuffer = Buffer.from(generateProfessorClassesCsv(found, report.filters), 'utf8');
        const slug = sanitizeFileSlug(found.professor);
        const filename = `aulas_${slug}_${buildPeriodSuffix(report.filters)}.csv`;

        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${filename}"`,
          'Content-Length': csvBuffer.length,
          'Cache-Control': 'no-store'
        });
        return res.end(csvBuffer);
      }

      if (req.method === 'GET' && pathname === '/api/state') {
        return sendJson(res, 200, db.getFullState());
      }

      if (req.method === 'PUT' && pathname === '/api/state') {
        const body = await readJsonBody(req);
        db.syncFullState(body);
        return sendJson(res, 200, { ok: true });
      }

      if (req.method === 'GET' && pathname === '/api/bookings') {
        return sendJson(res, 200, db.getAllBookings());
      }

      if (req.method === 'POST' && pathname === '/api/bookings') {
        const booking = await readJsonBody(req);
        if (!booking || !booking.id || !booking.dateKey || !booking.time || !booking.courtId || !booking.studentName) {
          return sendJson(res, 400, { error: 'Campos obrigatórios do agendamento ausentes.' });
        }
        db.upsertBooking(booking);
        return sendJson(res, 201, booking);
      }

      if (req.method === 'PUT' && pathname.startsWith('/api/bookings/')) {
        const id = decodeURIComponent(pathname.slice('/api/bookings/'.length));
        const booking = await readJsonBody(req);
        db.upsertBooking({ ...booking, id });
        return sendJson(res, 200, { ok: true, id });
      }

      if (req.method === 'DELETE' && pathname.startsWith('/api/bookings/')) {
        const id = decodeURIComponent(pathname.slice('/api/bookings/'.length));
        const deleted = db.deleteBooking(id);
        return sendJson(res, deleted ? 200 : 404, { ok: deleted });
      }

      if (req.method === 'GET' && pathname === '/api/reschedules') {
        return sendJson(res, 200, db.getAllReschedules());
      }

      if (req.method === 'POST' && pathname === '/api/reschedules') {
        const reqItem = await readJsonBody(req);
        if (!reqItem || !reqItem.id || !reqItem.bookingId) {
          return sendJson(res, 400, { error: 'Campos obrigatórios da remarcação ausentes.' });
        }
        db.upsertReschedule(reqItem);
        return sendJson(res, 201, reqItem);
      }

      if (req.method === 'PATCH' && pathname.startsWith('/api/reschedules/')) {
        const id = decodeURIComponent(pathname.slice('/api/reschedules/'.length));
        const body = await readJsonBody(req);
        const updated = db.updateRescheduleStatus(id, body.status);
        return sendJson(res, updated ? 200 : 404, { ok: updated });
      }

      if (req.method === 'GET' && pathname === '/api/professor-blocks') {
        return sendJson(res, 200, db.getAllProfessorBlocks());
      }

      if (req.method === 'PUT' && pathname.startsWith('/api/professor-blocks/')) {
        const profName = decodeURIComponent(pathname.slice('/api/professor-blocks/'.length));
        const body = await readJsonBody(req);
        db.setProfessorBlocksForProf(profName, body);
        return sendJson(res, 200, { ok: true });
      }

      if (req.method === 'PUT' && pathname.startsWith('/api/photos/professor/')) {
        const profId = decodeURIComponent(pathname.slice('/api/photos/professor/'.length));
        const body = await readJsonBody(req);
        db.upsertProfessorPhoto(profId, body.photoData || '');
        return sendJson(res, 200, { ok: true });
      }

      if (req.method === 'PUT' && pathname.startsWith('/api/photos/gallery/')) {
        const galId = decodeURIComponent(pathname.slice('/api/photos/gallery/'.length));
        const body = await readJsonBody(req);
        db.upsertGalleryPhoto(galId, body.photoData || '');
        return sendJson(res, 200, { ok: true });
      }

      return sendJson(res, 404, { error: 'Endpoint não encontrado.' });
    } catch (err) {
      console.error('Erro na API:', err);
      return sendJson(res, 500, { error: err.message || 'Erro interno do servidor.' });
    }
  }

  return serveStaticFile(pathname, res);
});

server.listen(PORT, () => {
  console.log(`Servidor EMS rodando em http://localhost:${PORT}`);
  console.log(`Banco de dados SQLite ativo em: ${db.DB_PATH}`);
});
