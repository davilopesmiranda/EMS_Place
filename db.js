const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = path.join(__dirname, 'ems.db');
const db = new DatabaseSync(DB_PATH);

function initDatabase() {
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      date_key TEXT NOT NULL,
      time TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL DEFAULT 45,
      court_id TEXT NOT NULL,
      type TEXT NOT NULL,
      frequency_label TEXT NOT NULL DEFAULT '',
      plan_label TEXT NOT NULL DEFAULT '',
      professor TEXT NOT NULL DEFAULT '',
      student_name TEXT NOT NULL,
      student_email TEXT NOT NULL DEFAULT '',
      student_phone TEXT NOT NULL DEFAULT '',
      total_price REAL NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'Confirmado',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_bookings_date_key ON bookings(date_key);
    CREATE INDEX IF NOT EXISTS idx_bookings_student_email ON bookings(student_email);
    CREATE INDEX IF NOT EXISTS idx_bookings_professor ON bookings(professor);

    CREATE TABLE IF NOT EXISTS reschedule_requests (
      id TEXT PRIMARY KEY,
      booking_id TEXT NOT NULL,
      student_name TEXT NOT NULL,
      professor TEXT NOT NULL DEFAULT '',
      duration_minutes INTEGER NOT NULL DEFAULT 45,
      old_date_formatted TEXT NOT NULL,
      old_time TEXT NOT NULL,
      new_date_key TEXT NOT NULL,
      new_date_formatted TEXT NOT NULL,
      new_time TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Pendente',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_reschedules_booking_id ON reschedule_requests(booking_id);
    CREATE INDEX IF NOT EXISTS idx_reschedules_status ON reschedule_requests(status);

    CREATE TABLE IF NOT EXISTS professor_blocks (
      professor_name TEXT NOT NULL,
      weekday_key TEXT NOT NULL,
      slot TEXT NOT NULL,
      PRIMARY KEY (professor_name, weekday_key, slot)
    );

    CREATE TABLE IF NOT EXISTS professor_photos (
      prof_id TEXT PRIMARY KEY,
      photo_data TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_photos (
      gallery_id TEXT PRIMARY KEY,
      photo_data TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS professor_profiles (
      prof_id TEXT PRIMARY KEY,
      nome TEXT NOT NULL,
      cargo TEXT NOT NULL DEFAULT '',
      resumo TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      conquistas_json TEXT NOT NULL DEFAULT '[]',
      custom_pricing INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL DEFAULT '',
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('student', 'professor', 'admin')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
  `);

  seedDefaultTestUsers();
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, originalHash] = storedHash.split(':');
  const candidate = crypto.scryptSync(String(password), salt, 64);
  const original = Buffer.from(originalHash, 'hex');
  if (candidate.length !== original.length) return false;
  return crypto.timingSafeEqual(candidate, original);
}

function mapUserRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || '',
    role: row.role
  };
}

function seedDefaultTestUsers() {
  const testUsers = [
    {
      id: 'usr-student-mariana',
      name: 'Mariana Oliveira',
      email: 'mariana@email.com',
      phone: '(31) 99123-4567',
      password: 'ems2026',
      role: 'student'
    },
    {
      id: 'usr-admin-recepcao',
      name: 'Recepção / Admin',
      email: 'admin@ems.com',
      phone: '(31) 3333-0000',
      password: 'ems2026',
      role: 'admin'
    },
    {
      id: 'usr-prof-samuel',
      name: 'Samuel Miranda',
      email: 'samuel@ems.com',
      phone: '(31) 99001-0001',
      password: 'ems2026',
      role: 'professor'
    },
    {
      id: 'usr-prof-davi',
      name: 'Davi Miranda',
      email: 'davi@ems.com',
      phone: '(31) 99001-0002',
      password: 'ems2026',
      role: 'professor'
    },
    {
      id: 'usr-prof-guga',
      name: 'Guga Matias',
      email: 'guga@ems.com',
      phone: '(31) 99001-0003',
      password: 'ems2026',
      role: 'professor'
    },
    {
      id: 'usr-prof-paula',
      name: 'Paula Toledo',
      email: 'paula@ems.com',
      phone: '(31) 99001-0004',
      password: 'ems2026',
      role: 'professor'
    },
    {
      id: 'usr-prof-marcos',
      name: 'Marcos Feitosa',
      email: 'marcos@ems.com',
      phone: '(31) 99001-0005',
      password: 'ems2026',
      role: 'professor'
    },
    {
      id: 'usr-prof-yuri',
      name: 'Yuri Franca',
      email: 'yuri@ems.com',
      phone: '(31) 99001-0006',
      password: 'ems2026',
      role: 'professor'
    }
  ];

  const insert = db.prepare(`
    INSERT OR IGNORE INTO users (id, name, email, phone, password_hash, role)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const u of testUsers) {
    insert.run(u.id, u.name, u.email.toLowerCase(), u.phone, hashPassword(u.password), u.role);
  }
}

function findUserByIdentifier(identifier) {
  const clean = String(identifier || '').trim().toLowerCase();
  if (!clean) return null;

  const byEmail = db.prepare('SELECT * FROM users WHERE lower(email) = ?').get(clean);
  if (byEmail) return byEmail;

  const digits = clean.replace(/\D/g, '');
  if (digits.length >= 6) {
    const all = db.prepare('SELECT * FROM users').all();
    const byPhone = all.find((u) => (u.phone || '').replace(/\D/g, '') === digits);
    if (byPhone) return byPhone;
  }

  return null;
}

function createUser({ name, email, phone = '', password, role = 'student' }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPhone = String(phone || '').trim();
  const cleanPass = String(password || '');
  const validRoles = ['student', 'professor', 'admin'];

  if (cleanName.length < 2) {
    throw new Error('Informe um nome válido (mínimo 2 caracteres).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Informe um e-mail válido.');
  }
  if (cleanPass.length < 4) {
    throw new Error('A senha deve ter no mínimo 4 caracteres.');
  }
  if (!validRoles.includes(role)) {
    throw new Error('Tipo de conta inválido.');
  }

  const existing = db.prepare('SELECT id FROM users WHERE lower(email) = ?').get(cleanEmail);
  if (existing) {
    const err = new Error('Já existe uma conta cadastrada com este e-mail.');
    err.statusCode = 409;
    throw err;
  }

  const id = 'usr-' + crypto.randomUUID();
  const passwordHash = hashPassword(cleanPass);

  db.prepare(`
    INSERT INTO users (id, name, email, phone, password_hash, role)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, cleanName, cleanEmail, cleanPhone, passwordHash, role);

  return {
    id,
    name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    role
  };
}

function authenticateUser(identifier, password) {
  const row = findUserByIdentifier(identifier);
  if (!row) return null;
  if (!verifyPassword(password, row.password_hash)) return null;
  return mapUserRow(row);
}

function getAllProfessorUsers() {
  return db
    .prepare("SELECT id, name, email, phone, role FROM users WHERE role = 'professor' ORDER BY created_at ASC")
    .all()
    .map(mapUserRow);
}

function isAdminUser(userId) {
  if (!userId) return false;
  const row = db
    .prepare("SELECT id FROM users WHERE id = ? AND role = 'admin'")
    .get(String(userId).trim());
  return Boolean(row);
}

function getUserById(userId) {
  if (!userId) return null;
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(String(userId).trim());
  return mapUserRow(row);
}

function getAllProfessorProfiles() {
  const rows = db.prepare('SELECT * FROM professor_profiles').all();
  return rows.map((row) => {
    let conquistas = [];
    try {
      conquistas = JSON.parse(row.conquistas_json || '[]');
    } catch {
      conquistas = [];
    }
    return {
      id: row.prof_id,
      nome: row.nome,
      cargo: row.cargo || '',
      resumo: row.resumo || '',
      bio: row.bio || '',
      conquistas: Array.isArray(conquistas) ? conquistas : [],
      customPricing: Boolean(row.custom_pricing)
    };
  });
}

function upsertProfessorProfile(profile) {
  const profId = String(profile.id || '').trim();
  const nome = String(profile.nome || '').trim();
  if (!profId || nome.length < 2) {
    throw new Error('Identificador e nome do professor são obrigatórios.');
  }
  const cargo = String(profile.cargo || '').trim();
  const resumo = String(profile.resumo || '').trim();
  const bio = String(profile.bio || '').trim();
  const conquistas = Array.isArray(profile.conquistas) ? profile.conquistas : [];
  const customPricing = profile.customPricing ? 1 : 0;

  db.prepare(`
    INSERT INTO professor_profiles (prof_id, nome, cargo, resumo, bio, conquistas_json, custom_pricing, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(prof_id) DO UPDATE SET
      nome = excluded.nome,
      cargo = excluded.cargo,
      resumo = excluded.resumo,
      bio = excluded.bio,
      conquistas_json = excluded.conquistas_json,
      custom_pricing = excluded.custom_pricing,
      updated_at = datetime('now')
  `).run(profId, nome, cargo, resumo, bio, JSON.stringify(conquistas), customPricing);

  return {
    id: profId,
    nome,
    cargo,
    resumo,
    bio,
    conquistas,
    customPricing: Boolean(customPricing)
  };
}

function updateProfessorUser({ userId, currentName, name, email, phone, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPhone = String(phone || '').trim();
  const cleanPass = String(password || '');

  if (cleanName.length < 2) {
    throw new Error('Informe um nome válido (mínimo 2 caracteres).');
  }

  let existing = null;
  if (userId) {
    existing = db.prepare("SELECT * FROM users WHERE id = ? AND role = 'professor'").get(String(userId).trim());
  }
  if (!existing && currentName) {
    existing = db
      .prepare("SELECT * FROM users WHERE lower(name) = ? AND role = 'professor'")
      .get(String(currentName).trim().toLowerCase());
  }
  if (!existing) {
    return null;
  }

  const targetEmail = cleanEmail || existing.email;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
    throw new Error('Informe um e-mail válido.');
  }

  const emailConflict = db
    .prepare('SELECT id FROM users WHERE lower(email) = ? AND id != ?')
    .get(targetEmail, existing.id);
  if (emailConflict) {
    const err = new Error('Já existe outra conta cadastrada com este e-mail.');
    err.statusCode = 409;
    throw err;
  }

  if (cleanPass && cleanPass.length < 4) {
    throw new Error('A senha deve ter no mínimo 4 caracteres.');
  }

  const nextHash = cleanPass ? hashPassword(cleanPass) : existing.password_hash;

  db.prepare(`
    UPDATE users
    SET name = ?, email = ?, phone = ?, password_hash = ?
    WHERE id = ?
  `).run(cleanName, targetEmail, cleanPhone, nextHash, existing.id);

  if (existing.name !== cleanName) {
    db.prepare('UPDATE bookings SET professor = ? WHERE professor = ?').run(cleanName, existing.name);
    db.prepare('UPDATE professor_blocks SET professor_name = ? WHERE professor_name = ?').run(cleanName, existing.name);
  }

  return mapUserRow(db.prepare('SELECT * FROM users WHERE id = ?').get(existing.id));
}

function mapBookingRow(row) {
  return {
    id: row.id,
    dateKey: row.date_key,
    time: row.time,
    durationMinutes: row.duration_minutes,
    courtId: row.court_id,
    type: row.type,
    frequencyLabel: row.frequency_label || '',
    planLabel: row.plan_label || '',
    professor: row.professor || '',
    studentName: row.student_name,
    studentEmail: row.student_email || '',
    studentPhone: row.student_phone || '',
    totalPrice: Number(row.total_price || 0),
    status: row.status || 'Confirmado'
  };
}

function mapRescheduleRow(row) {
  return {
    id: row.id,
    bookingId: row.booking_id,
    studentName: row.student_name,
    professor: row.professor || '',
    durationMinutes: row.duration_minutes || 45,
    oldDateFormatted: row.old_date_formatted,
    oldTime: row.old_time,
    newDateKey: row.new_date_key,
    newDateFormatted: row.new_date_formatted,
    newTime: row.new_time,
    note: row.note || '',
    status: row.status || 'Pendente'
  };
}

function getAllBookings() {
  const rows = db.prepare('SELECT * FROM bookings ORDER BY date_key ASC, time ASC, id ASC').all();
  return rows.map(mapBookingRow);
}

function getAllReschedules() {
  const rows = db.prepare('SELECT * FROM reschedule_requests ORDER BY created_at DESC, id ASC').all();
  return rows.map(mapRescheduleRow);
}

function getAllProfessorBlocks() {
  const rows = db.prepare('SELECT professor_name, weekday_key, slot FROM professor_blocks ORDER BY professor_name, weekday_key, slot').all();
  const blocks = {};
  for (const row of rows) {
    if (!blocks[row.professor_name]) blocks[row.professor_name] = {};
    if (!blocks[row.professor_name][row.weekday_key]) blocks[row.professor_name][row.weekday_key] = [];
    blocks[row.professor_name][row.weekday_key].push(row.slot);
  }
  return blocks;
}

function getAllProfessorPhotos() {
  const rows = db.prepare('SELECT prof_id, photo_data FROM professor_photos').all();
  const photos = {};
  for (const row of rows) {
    photos[row.prof_id] = row.photo_data;
  }
  return photos;
}

function getAllGalleryPhotos() {
  const rows = db.prepare('SELECT gallery_id, photo_data FROM gallery_photos').all();
  const photos = {};
  for (const row of rows) {
    photos[row.gallery_id] = row.photo_data;
  }
  return photos;
}

function getFullState() {
  return {
    bookings: getAllBookings(),
    rescheduleRequests: getAllReschedules(),
    professorBlocks: getAllProfessorBlocks(),
    customProfPhotos: getAllProfessorPhotos(),
    customGalleryPhotos: getAllGalleryPhotos(),
    professors: getAllProfessorUsers(),
    professorProfiles: getAllProfessorProfiles()
  };
}

function upsertBooking(b) {
  db.prepare(`
    INSERT INTO bookings (
      id, date_key, time, duration_minutes, court_id, type,
      frequency_label, plan_label, professor, student_name,
      student_email, student_phone, total_price, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      date_key = excluded.date_key,
      time = excluded.time,
      duration_minutes = excluded.duration_minutes,
      court_id = excluded.court_id,
      type = excluded.type,
      frequency_label = excluded.frequency_label,
      plan_label = excluded.plan_label,
      professor = excluded.professor,
      student_name = excluded.student_name,
      student_email = excluded.student_email,
      student_phone = excluded.student_phone,
      total_price = excluded.total_price,
      status = excluded.status
  `).run(
    b.id,
    b.dateKey,
    b.time,
    Number(b.durationMinutes || 45),
    b.courtId,
    b.type,
    b.frequencyLabel || '',
    b.planLabel || '',
    b.professor || '',
    b.studentName,
    b.studentEmail || '',
    b.studentPhone || '',
    Number(b.totalPrice || 0),
    b.status || 'Confirmado'
  );
}

function deleteBooking(id) {
  const result = db.prepare('DELETE FROM bookings WHERE id = ?').run(id);
  return result.changes > 0;
}

function upsertReschedule(r) {
  db.prepare(`
    INSERT INTO reschedule_requests (
      id, booking_id, student_name, professor, duration_minutes,
      old_date_formatted, old_time, new_date_key, new_date_formatted,
      new_time, note, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      booking_id = excluded.booking_id,
      student_name = excluded.student_name,
      professor = excluded.professor,
      duration_minutes = excluded.duration_minutes,
      old_date_formatted = excluded.old_date_formatted,
      old_time = excluded.old_time,
      new_date_key = excluded.new_date_key,
      new_date_formatted = excluded.new_date_formatted,
      new_time = excluded.new_time,
      note = excluded.note,
      status = excluded.status
  `).run(
    r.id,
    r.bookingId,
    r.studentName,
    r.professor || '',
    Number(r.durationMinutes || 45),
    r.oldDateFormatted,
    r.oldTime,
    r.newDateKey,
    r.newDateFormatted,
    r.newTime,
    r.note || '',
    r.status || 'Pendente'
  );
}

function updateRescheduleStatus(id, status) {
  const result = db.prepare('UPDATE reschedule_requests SET status = ? WHERE id = ?').run(status, id);
  return result.changes > 0;
}

function setProfessorBlocksForProf(professorName, blocksByWeekday) {
  db.exec('BEGIN');
  try {
    db.prepare('DELETE FROM professor_blocks WHERE professor_name = ?').run(professorName);
    const insert = db.prepare('INSERT INTO professor_blocks (professor_name, weekday_key, slot) VALUES (?, ?, ?)');
    for (const [weekdayKey, slots] of Object.entries(blocksByWeekday || {})) {
      if (!Array.isArray(slots)) continue;
      for (const slot of slots) {
        insert.run(professorName, String(weekdayKey), String(slot));
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function upsertProfessorPhoto(profId, photoData) {
  db.prepare(`
    INSERT INTO professor_photos (prof_id, photo_data, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(prof_id) DO UPDATE SET
      photo_data = excluded.photo_data,
      updated_at = datetime('now')
  `).run(profId, photoData);
}

function upsertGalleryPhoto(galleryId, photoData) {
  db.prepare(`
    INSERT INTO gallery_photos (gallery_id, photo_data, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(gallery_id) DO UPDATE SET
      photo_data = excluded.photo_data,
      updated_at = datetime('now')
  `).run(galleryId, photoData);
}

function syncFullState(payload) {
  const bookings = Array.isArray(payload.bookings) ? payload.bookings : [];
  const reschedules = Array.isArray(payload.rescheduleRequests) ? payload.rescheduleRequests : [];
  const professorBlocks = payload.professorBlocks && typeof payload.professorBlocks === 'object' ? payload.professorBlocks : {};
  const customProfPhotos = payload.customProfPhotos && typeof payload.customProfPhotos === 'object' ? payload.customProfPhotos : {};
  const customGalleryPhotos = payload.customGalleryPhotos && typeof payload.customGalleryPhotos === 'object' ? payload.customGalleryPhotos : {};

  db.exec('BEGIN');
  try {
    db.exec('DELETE FROM reschedule_requests');
    db.exec('DELETE FROM bookings');
    for (const b of bookings) {
      upsertBooking(b);
    }
    for (const r of reschedules) {
      upsertReschedule(r);
    }

    db.exec('DELETE FROM professor_blocks');
    const insertBlock = db.prepare('INSERT INTO professor_blocks (professor_name, weekday_key, slot) VALUES (?, ?, ?)');
    for (const [profName, byWeekday] of Object.entries(professorBlocks)) {
      if (!byWeekday || typeof byWeekday !== 'object') continue;
      for (const [weekdayKey, slots] of Object.entries(byWeekday)) {
        if (!Array.isArray(slots)) continue;
        for (const slot of slots) {
          insertBlock.run(profName, String(weekdayKey), String(slot));
        }
      }
    }

    db.exec('DELETE FROM professor_photos');
    for (const [profId, photoData] of Object.entries(customProfPhotos)) {
      if (photoData) upsertProfessorPhoto(profId, photoData);
    }

    db.exec('DELETE FROM gallery_photos');
    for (const [galId, photoData] of Object.entries(customGalleryPhotos)) {
      if (photoData) upsertGalleryPhoto(galId, photoData);
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

const COURT_LABELS = {
  q1: 'Quadra 1',
  q2: 'Quadra 2',
  q3: 'Quadra 3',
  q4: 'Quadra 4'
};

function getCourtLabel(courtId) {
  return COURT_LABELS[courtId] || String(courtId || 'Quadra');
}

function roundMoney(val) {
  return Math.round((Number(val || 0) + Number.EPSILON) * 100) / 100;
}

function roundHours(minutes) {
  return Math.round(((Number(minutes || 0) / 60) + Number.EPSILON) * 100) / 100;
}

function getFinancialReport({ startDate = '', endDate = '' } = {}) {
  const cleanStart = /^\d{4}-\d{2}-\d{2}$/.test(String(startDate || '').trim())
    ? String(startDate).trim()
    : '';
  const cleanEnd = /^\d{4}-\d{2}-\d{2}$/.test(String(endDate || '').trim())
    ? String(endDate).trim()
    : '';

  const conditions = ["status = 'Confirmado'", "type != 'bloqueio'"];
  const params = [];

  if (cleanStart) {
    conditions.push('date_key >= ?');
    params.push(cleanStart);
  }
  if (cleanEnd) {
    conditions.push('date_key <= ?');
    params.push(cleanEnd);
  }

  const sql = `
    SELECT *
    FROM bookings
    WHERE ${conditions.join(' AND ')}
    ORDER BY date_key ASC, time ASC, court_id ASC
  `;
  const rows = db.prepare(sql).all(...params).map(mapBookingRow);

  // 1. Locações de Quadra (type = 'locacao')
  const courtMap = new Map();
  for (const [cid, clabel] of Object.entries(COURT_LABELS)) {
    courtMap.set(cid, {
      courtId: cid,
      courtLabel: clabel,
      count: 0,
      totalMinutes: 0,
      totalHours: 0,
      totalRevenue: 0
    });
  }

  const rentals = [];
  let rentalsMinutes = 0;
  let rentalsRevenue = 0;

  // 2. Aulas por Professor (type IN ('individual', 'dupla'))
  const profMap = new Map();
  const ensureProfessorGroup = (profName) => {
    const clean = String(profName || '').trim() || 'Sem Professor';
    const key = clean.toLowerCase();
    if (!profMap.has(key)) {
      profMap.set(key, {
        professor: clean,
        count: 0,
        totalMinutes: 0,
        totalHours: 0,
        totalRevenue: 0,
        classes: []
      });
    }
    return profMap.get(key);
  };

  // Pré-popula com professores cadastrados para garantir CSV individual de cada professor
  for (const u of getAllProfessorUsers()) {
    if (u && u.name) ensureProfessorGroup(u.name);
  }
  for (const p of getAllProfessorProfiles()) {
    if (p && p.nome) ensureProfessorGroup(p.nome);
  }

  let classesCount = 0;
  let classesMinutes = 0;
  let classesRevenue = 0;

  for (const b of rows) {
    const dur = Number(b.durationMinutes || 0);
    const price = roundMoney(b.totalPrice);
    const courtLabel = getCourtLabel(b.courtId);

    if (b.type === 'locacao') {
      const item = {
        id: b.id,
        dateKey: b.dateKey,
        time: b.time,
        durationMinutes: dur,
        courtId: b.courtId,
        courtLabel,
        studentName: b.studentName,
        studentPhone: b.studentPhone,
        studentEmail: b.studentEmail,
        status: b.status,
        totalPrice: price
      };
      rentals.push(item);
      rentalsMinutes += dur;
      rentalsRevenue = roundMoney(rentalsRevenue + price);

      if (!courtMap.has(b.courtId)) {
        courtMap.set(b.courtId, {
          courtId: b.courtId,
          courtLabel,
          count: 0,
          totalMinutes: 0,
          totalHours: 0,
          totalRevenue: 0
        });
      }
      const cGroup = courtMap.get(b.courtId);
      cGroup.count += 1;
      cGroup.totalMinutes += dur;
      cGroup.totalHours = roundHours(cGroup.totalMinutes);
      cGroup.totalRevenue = roundMoney(cGroup.totalRevenue + price);
    } else if (b.type === 'individual' || b.type === 'dupla') {
      const pGroup = ensureProfessorGroup(b.professor);
      const classItem = {
        id: b.id,
        dateKey: b.dateKey,
        time: b.time,
        durationMinutes: dur,
        courtId: b.courtId,
        courtLabel,
        type: b.type,
        typeLabel: b.type === 'dupla' ? 'Aula em Dupla' : 'Aula Individual',
        frequencyLabel: b.frequencyLabel,
        planLabel: b.planLabel,
        professor: pGroup.professor,
        studentName: b.studentName,
        studentPhone: b.studentPhone,
        studentEmail: b.studentEmail,
        status: b.status,
        totalPrice: price
      };
      pGroup.classes.push(classItem);
      pGroup.count += 1;
      pGroup.totalMinutes += dur;
      pGroup.totalHours = roundHours(pGroup.totalMinutes);
      pGroup.totalRevenue = roundMoney(pGroup.totalRevenue + price);

      classesCount += 1;
      classesMinutes += dur;
      classesRevenue = roundMoney(classesRevenue + price);
    }
  }

  const rentalsByCourt = Array.from(courtMap.values());
  const professors = Array.from(profMap.values()).sort((a, b) =>
    b.totalRevenue - a.totalRevenue || a.professor.localeCompare(b.professor, 'pt-BR')
  );

  const rentalsSummary = {
    count: rentals.length,
    totalMinutes: rentalsMinutes,
    totalHours: roundHours(rentalsMinutes),
    totalRevenue: rentalsRevenue
  };

  const classesSummary = {
    count: classesCount,
    totalMinutes: classesMinutes,
    totalHours: roundHours(classesMinutes),
    totalRevenue: classesRevenue
  };

  const grandTotalMinutes = rentalsMinutes + classesMinutes;
  const grandTotal = {
    count: rentals.length + classesCount,
    totalMinutes: grandTotalMinutes,
    totalHours: roundHours(grandTotalMinutes),
    totalRevenue: roundMoney(rentalsRevenue + classesRevenue)
  };

  return {
    filters: { startDate: cleanStart, endDate: cleanEnd },
    rentals,
    rentalsByCourt,
    rentalsSummary,
    professors,
    classesSummary,
    grandTotal
  };
}

function createDatabaseSnapshot(destFilePath) {
  if (!destFilePath) {
    throw new Error('Caminho de destino do snapshot não informado.');
  }
  if (fs.existsSync(destFilePath)) {
    fs.rmSync(destFilePath, { force: true });
  }
  const escaped = String(destFilePath).replace(/'/g, "''");
  db.exec(`VACUUM INTO '${escaped}'`);
  return destFilePath;
}

initDatabase();

if (require.main === module) {
  console.log(`Banco de dados SQLite inicializado em: ${DB_PATH}`);
  console.log('Resumo atual:', {
    bookings: getAllBookings().length,
    rescheduleRequests: getAllReschedules().length
  });
}

module.exports = {
  DB_PATH,
  initDatabase,
  getFullState,
  syncFullState,
  getAllBookings,
  upsertBooking,
  deleteBooking,
  getAllReschedules,
  upsertReschedule,
  updateRescheduleStatus,
  getAllProfessorBlocks,
  setProfessorBlocksForProf,
  upsertProfessorPhoto,
  upsertGalleryPhoto,
  createUser,
  authenticateUser,
  getAllProfessorUsers,
  isAdminUser,
  getUserById,
  getAllProfessorProfiles,
  upsertProfessorProfile,
  updateProfessorUser,
  getFinancialReport,
  createDatabaseSnapshot
};
