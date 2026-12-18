// =========================================================================
// 1. CONSTANTES E DADOS BASE
// =========================================================================
const STORAGE_KEYS = {
  bookings: 'ems_v6_bookings',
  reschedules: 'ems_v6_reschedules',
  profBlocks: 'ems_v6_prof_weekly_blocks',
  profPhotos: 'ems_v6_prof_photos',
  galleryPhotos: 'ems_v6_gallery_photos'
};

const WEEKDAYS_CONFIG = [
  { key: '1', short: 'Seg', label: 'Segunda' },
  { key: '2', short: 'Ter', label: 'Terça' },
  { key: '3', short: 'Qua', label: 'Quarta' },
  { key: '4', short: 'Qui', label: 'Quinta' },
  { key: '5', short: 'Sex', label: 'Sexta' },
  { key: '6', short: 'Sáb', label: 'Sábado' },
  { key: '0', short: 'Dom', label: 'Domingo' }
];

const COURTS = [
  { id: 'q1', name: 'Quadra 1 (WSF)' },
  { id: 'q2', name: 'Quadra 2 (WSF)' },
  { id: 'q3', name: 'Quadra 3 (WSF)' },
  { id: 'q4', name: 'Quadra 4 (WSF)' }
];

const TIME_SLOTS_30 = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'
];

const BOOKING_TYPES = [
  {
    id: 'individual',
    title: 'Aula Individual',
    subtitle: '1 aluno + professor',
    description: 'Treino personalizado focado na sua evolução técnica, tática e movimentação.'
  },
  {
    id: 'dupla',
    title: 'Aula em Dupla',
    subtitle: '2 alunos + professor',
    description: 'Sessão dinâmica em dupla com drills competitivos e situações reais de jogo.'
  },
  {
    id: 'locacao',
    title: 'Locação Avulsa',
    subtitle: 'Reserva de quadra',
    description: 'Aluguel direto de quadra oficial padrão WSF para treino livre ou partida.'
  }
];

// Frequência semanal de 1x a 5x (sem termo "Mensal") + Avulsa
const CLASS_FREQUENCIES = [
  { id: 'avulsa', label: 'Avulsa', shortLabel: 'Avulsa', sessionsPerWeek: 0 },
  { id: '1x', label: '1x / semana', shortLabel: '1x sem.', sessionsPerWeek: 1 },
  { id: '2x', label: '2x / semana', shortLabel: '2x sem.', sessionsPerWeek: 2 },
  { id: '3x', label: '3x / semana', shortLabel: '3x sem.', sessionsPerWeek: 3 },
  { id: '4x', label: '4x / semana', shortLabel: '4x sem.', sessionsPerWeek: 4 },
  { id: '5x', label: '5x / semana', shortLabel: '5x sem.', sessionsPerWeek: 5 }
];

// Período do Pacote com desconto proporcional na hora/aula e parcelamento máximo
const PLAN_PERIODS = [
  { id: 'mensal', label: 'Mensal', months: 1, discount: 0.00, maxInstallments: 1, badge: 'À vista (não parcela)' },
  { id: 'trimestral', label: 'Trimestral', months: 3, discount: 0.05, maxInstallments: 3, badge: '5% OFF • até 3x' },
  { id: 'semestral', label: 'Semestral', months: 6, discount: 0.10, maxInstallments: 6, badge: '10% OFF • até 6x' },
  { id: 'anual', label: 'Anual', months: 12, discount: 0.15, maxInstallments: 12, badge: '15% OFF • até 12x' }
];

const DURATIONS = [
  { minutes: 30, label: '30 min', description: 'Sessão objetiva e intensa' },
  { minutes: 45, label: '45 min', description: 'Duração padrão de treino' },
  { minutes: 60, label: '1 hora', description: 'Treino completo de 60 min' }
];

const PROFESSORES = [
  {
    id: 'samuel',
    nome: 'Samuel Miranda',
    cargo: 'Professor Titular • 1ª Classe',
    iniciais: 'SM',
    fotoLocal: 'images/samuel.jpg',
    customPricing: false,
    resumo: 'Campeão Mineiro da 1ª Classe e Campeão Brasileiro Sub-19 e Sub-23, com experiência internacional pela Seleção Brasileira Juvenil.',
    bio: 'Atleta de alta performance e estudante de Educação Física, Samuel une a vivência competitiva nacional e sul-americana a uma metodologia clara e progressiva para alunos iniciantes, intermediários e competitivos.',
    conquistas: [
      'Campeão Mineiro da 1ª Classe',
      'Campeão Brasileiro Sub-19 e Sub-23',
      'Representou o Brasil no Campeonato Sul-Americano Juvenil',
      'Estudante de Educação Física'
    ]
  },
  {
    id: 'davi',
    nome: 'Davi Miranda',
    cargo: 'Professor • Competidor 1ª Classe',
    iniciais: 'DM',
    fotoLocal: '',
    customPricing: false,
    resumo: 'Joga squash há 10 anos, competidor da 1ª Classe e profissional dedicado à formação técnica de novos atletas.',
    bio: 'Com uma década dedicada às quadras de squash, Davi trabalha fundamentos de empunhadura, movimentação eficiente e ritmo de jogo com foco no desenvolvimento contínuo de cada aluno.',
    conquistas: [
      'Joga squash há 10 anos',
      'Competidor da 1ª Classe',
      'Profissional dedicado à formação de atletas'
    ]
  },
  {
    id: 'guga',
    nome: 'Guga Matias',
    cargo: 'Professor EMS',
    iniciais: 'GM',
    fotoLocal: '',
    customPricing: false,
    resumo: 'Especialista em fundamentos técnicos, consistência de fundo de quadra e evolução gradual para todas as idades.',
    bio: 'Treinador experiente da equipe Escola Mineira de Squash, focado em leitura de bola, controle de ritmo e condicionamento específico para partidas.',
    conquistas: [
      'Treinador da equipe Escola Mineira de Squash',
      'Especialista em iniciação e evolução técnica',
      'Foco em controle de ritmo e movimentação'
    ]
  },
  {
    id: 'paula',
    nome: 'Paula Toledo',
    cargo: 'Professora EMS',
    iniciais: 'PT',
    fotoLocal: '',
    customPricing: false,
    resumo: 'Atendimento acolhedor e técnico para iniciantes, juvenis e adultos que buscam técnica apurada e condicionamento.',
    bio: 'Professora da EMS com abordagem didática e dinâmica, ajudando cada aluno a ganhar confiança desde os primeiros contatos com a raquete até jogos competitivos.',
    conquistas: [
      'Professora da Escola Mineira de Squash',
      'Didática especializada para iniciantes e adultos',
      'Treinos dinâmicos de técnica e agilidade'
    ]
  },
  {
    id: 'marcos',
    nome: 'Marcos Feitosa',
    cargo: 'Professor EMS',
    iniciais: 'MF',
    fotoLocal: '',
    customPricing: false,
    resumo: 'Foco em tática de jogo, precisão nos golpes de ataque e resistência física em quadra.',
    bio: 'Com ampla experiência no squash mineiro, Marcos conduz sessões estruturadas para aprimorar tomadas de decisão, voleios e cobertura de T.',
    conquistas: [
      'Professor da Escola Mineira de Squash',
      'Especialista em tática e jogo de ataque',
      'Preparação técnica para torneios internos e estaduais'
    ]
  },
  {
    id: 'yuri',
    nome: 'Yuri Franca',
    cargo: 'Professor Sênior • Tabela Diferenciada',
    iniciais: 'YF',
    fotoLocal: '',
    customPricing: true,
    resumo: 'Treinamento avançado e personalizado com metodologia própria e tabela de valores diferenciada.',
    bio: 'Yuri Franca oferece acompanhamento técnico individualizado de alto nível para alunos que buscam aceleração técnica, ajuste fino de biomecânica e estratégia de competição.',
    conquistas: [
      'Professor Sênior da Escola Mineira de Squash',
      'Metodologia personalizada de alto rendimento',
      'Tabela de preços diferenciada'
    ]
  }
];

const SPACE_GALLERY = [
  {
    id: 'gal1',
    title: '4 Quadras Oficiais Padrão WSF',
    subtitle: 'Alvenaria oficial, piso flutuante e iluminação LED',
    tag: 'Quadras WSF',
    defaultImg: 'images/squashquadra.jpg',
    imgMode: 'cover'
  },
  {
    id: 'gal2',
    title: 'Aulas, Treinos & Locações',
    subtitle: 'Atendimento para iniciantes, juvenis e competidores',
    tag: 'Desde 2003',
    defaultImg: 'images/raquetes.jpg',
    imgMode: 'cover'
  },
  {
    id: 'gal3',
    title: 'Unidade São Bento — BH',
    subtitle: 'Rua Yvon Magalhães Pinto, 393 • Ambiente acolhedor',
    tag: '5,0 ★ Google',
    defaultImg: 'images/Logo_EMS.jpg',
    imgMode: 'contain'
  }
];

// =========================================================================
// 2. ESTADO PERSISTENTE E INICIALIZAÇÃO
// =========================================================================
let liveBookings = [];
let rescheduleRequests = [];
let professorBlocks = {}; // { 'Samuel Miranda': { '1': ['07:00', '07:30'], ... } }
let customProfPhotos = {};
let customGalleryPhotos = {};
let pendingPhotoProfId = null;
let pendingGalleryId = null;

let state = {
  activeTab: 'inicio',
  bookingType: 'individual',      // 'individual' | 'dupla' | 'locacao'
  classFrequency: 'avulsa',       // 'avulsa' | '1x' | '2x' | '3x' | '4x' | '5x'
  planPeriod: 'mensal',           // 'mensal' | 'trimestral' | 'semestral' | 'anual'
  durationMinutes: 45,            // 30 | 45 | 60
  dates: [],
  selectedDateIndex: 0,
  selectedTime: '08:00',
  selectedProfessor: 'Samuel Miranda',
  paymentMethod: 'pix',
  currentUser: null,              // null | { role: 'student' | 'admin' | 'professor', name, email, phone }
  mapDateIndex: 0,
  editingBookingId: null,
  reschedulingBookingId: null,
  rescheduleSelectedTime: '',
  lastReceiptData: null
};

let dbConnected = false;
let serverProfessorUsers = [];

function syncCustomProfessorsFromServer(profUsers) {
  serverProfessorUsers = Array.isArray(profUsers) ? profUsers : [];
  serverProfessorUsers.forEach(u => {
    if (!u || !u.name) return;
    const exists = PROFESSORES.some(p => p.nome.toLowerCase() === u.name.trim().toLowerCase());
    if (!exists) {
      const parts = u.name.trim().split(/\s+/).filter(Boolean);
      const initials = parts.slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'PR';
      PROFESSORES.push({
        id: u.id,
        nome: u.name.trim(),
        cargo: 'Professor EMS',
        iniciais: initials,
        fotoLocal: '',
        customPricing: false,
        resumo: 'Professor cadastrado pela administração da Escola Mineira de Squash.',
        bio: `Professor integrante da equipe Escola Mineira de Squash (${u.email}).`,
        conquistas: ['Professor da Escola Mineira de Squash']
      });
    }
  });
}

function applyProfessorProfilesFromServer(profiles) {
  if (!Array.isArray(profiles)) return;
  profiles.forEach(saved => {
    if (!saved || !saved.id) return;
    const target = PROFESSORES.find(p => p.id === saved.id);
    if (!target) return;
    if (saved.nome) {
      target.nome = saved.nome;
      const parts = saved.nome.trim().split(/\s+/).filter(Boolean);
      target.iniciais = parts.slice(0, 2).map(w => w[0].toUpperCase()).join('') || target.iniciais;
    }
    if (typeof saved.cargo === 'string' && saved.cargo.trim()) target.cargo = saved.cargo;
    if (typeof saved.resumo === 'string') target.resumo = saved.resumo;
    if (typeof saved.bio === 'string') target.bio = saved.bio;
    if (Array.isArray(saved.conquistas)) target.conquistas = saved.conquistas;
    target.customPricing = Boolean(saved.customPricing);
  });
}

async function loadPersistedData() {
  try {
    if (window.location.protocol !== 'file:') {
      const response = await fetch('/api/state', { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        liveBookings = Array.isArray(data.bookings) ? data.bookings : [];
        rescheduleRequests = Array.isArray(data.rescheduleRequests) ? data.rescheduleRequests : [];
        professorBlocks = data.professorBlocks && typeof data.professorBlocks === 'object' ? data.professorBlocks : {};
        customProfPhotos = data.customProfPhotos && typeof data.customProfPhotos === 'object' ? data.customProfPhotos : {};
        customGalleryPhotos = data.customGalleryPhotos && typeof data.customGalleryPhotos === 'object' ? data.customGalleryPhotos : {};
        syncCustomProfessorsFromServer(data.professors);
        applyProfessorProfilesFromServer(data.professorProfiles);
        dbConnected = true;
        return;
      }
    }
  } catch (e) {
    console.warn('API do banco indisponível, usando fallback localStorage:', e);
  }

  try {
    const b = localStorage.getItem(STORAGE_KEYS.bookings);
    liveBookings = b ? JSON.parse(b) : [];

    const r = localStorage.getItem(STORAGE_KEYS.reschedules);
    rescheduleRequests = r ? JSON.parse(r) : [];

    const pb = localStorage.getItem(STORAGE_KEYS.profBlocks);
    professorBlocks = pb ? JSON.parse(pb) : {};

    const pp = localStorage.getItem(STORAGE_KEYS.profPhotos);
    customProfPhotos = pp ? JSON.parse(pp) : {};

    const gp = localStorage.getItem(STORAGE_KEYS.galleryPhotos);
    customGalleryPhotos = gp ? JSON.parse(gp) : {};
  } catch (e) {
    liveBookings = [];
    rescheduleRequests = [];
    professorBlocks = {};
  }
}

let persistQueue = Promise.resolve();

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(liveBookings));
    localStorage.setItem(STORAGE_KEYS.reschedules, JSON.stringify(rescheduleRequests));
    localStorage.setItem(STORAGE_KEYS.profBlocks, JSON.stringify(professorBlocks));
    localStorage.setItem(STORAGE_KEYS.profPhotos, JSON.stringify(customProfPhotos));
    localStorage.setItem(STORAGE_KEYS.galleryPhotos, JSON.stringify(customGalleryPhotos));
  } catch (e) {
    // Ignora erro de quota caso imagens muito grandes sejam carregadas
  }

  if (window.location.protocol === 'file:') return Promise.resolve();

  const payload = JSON.stringify({
    bookings: liveBookings,
    rescheduleRequests,
    professorBlocks,
    customProfPhotos,
    customGalleryPhotos
  });

  persistQueue = persistQueue
    .then(() =>
      fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      })
    )
    .then((res) => {
      if (res.ok) {
        dbConnected = true;
        return true;
      } else {
        console.error('Erro ao salvar no banco de dados:', res.status);
        return false;
      }
    })
    .catch((err) => {
      console.error('Falha de conexão com o banco de dados:', err);
      return false;
    });

  return persistQueue;
}

function seedInitialDemoData() {
  if (liveBookings.length > 0) return;
  const d0 = state.dates[0];
  const d1 = state.dates[1];
  if (!d0 || !d1) return;

  // Cria também uma aula próxima (dentro de < 12h a partir de agora) para demonstrar a trava da norma da academia
  const now = new Date();
  const nearDate = new Date(now.getTime() + 3 * 60 * 60 * 1000); // +3 horas
  const ny = nearDate.getFullYear();
  const nm = String(nearDate.getMonth() + 1).padStart(2, '0');
  const nd = String(nearDate.getDate()).padStart(2, '0');
  const nearDateKey = `${ny}-${nm}-${nd}`;
  const nearHour = String(nearDate.getHours()).padStart(2, '0');
  const nearMin = nearDate.getMinutes() >= 30 ? '30' : '00';
  const nearTime = `${nearHour}:${nearMin}`;

  liveBookings = [
    {
      id: 'EMS-4820',
      dateKey: nearDateKey,
      time: nearTime,
      durationMinutes: 45,
      courtId: 'q3',
      type: 'individual',
      frequencyLabel: 'Avulsa',
      planLabel: '',
      professor: 'Samuel Miranda',
      studentName: 'Mariana Oliveira',
      studentEmail: 'mariana@email.com',
      studentPhone: '(31) 99123-4567',
      totalPrice: 110.00,
      status: 'Confirmado'
    },
    {
      id: 'EMS-4821',
      dateKey: d0.dateKey,
      time: '08:00',
      durationMinutes: 45,
      courtId: 'q1',
      type: 'individual',
      frequencyLabel: '2x / semana',
      planLabel: 'Trimestral',
      professor: 'Samuel Miranda',
      studentName: 'Mariana Oliveira',
      studentEmail: 'mariana@email.com',
      studentPhone: '(31) 99123-4567',
      totalPrice: 1660.55,
      status: 'Confirmado'
    },
    {
      id: 'EMS-4822',
      dateKey: d0.dateKey,
      time: '09:00',
      durationMinutes: 60,
      courtId: 'q2',
      type: 'locacao',
      frequencyLabel: 'Avulsa',
      planLabel: '',
      professor: '',
      studentName: 'Rafael Mendes',
      studentEmail: 'rafael@email.com',
      studentPhone: '(31) 99876-5432',
      totalPrice: 82.00,
      status: 'Confirmado'
    },
    {
      id: 'EMS-4823',
      dateKey: d1.dateKey,
      time: '18:00',
      durationMinutes: 45,
      courtId: 'q1',
      type: 'dupla',
      frequencyLabel: '1x / semana',
      planLabel: 'Mensal',
      professor: 'Davi Miranda',
      studentName: 'Mariana Oliveira & Lucas Costa',
      studentEmail: 'mariana@email.com',
      studentPhone: '(31) 99123-4567',
      totalPrice: 346.00,
      status: 'Confirmado'
    }
  ];
  persistState();
}

// =========================================================================
// 3. UTILITÁRIOS DE DATA, HORÁRIOS E DISPONIBILIDADE
// =========================================================================
function generateUpcomingDates(count = 10) {
  const daysShort = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const monthsShort = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const result = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (result.length < count) {
    if (cursor.getDay() !== 0) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      result.push({
        dateKey: `${y}-${m}-${d}`,
        dateObj: new Date(cursor),
        dayName: daysShort[cursor.getDay()],
        dayNumber: d,
        monthName: monthsShort[cursor.getMonth()],
        fullFormatted: `${d}/${m}/${y}`,
        isSaturday: cursor.getDay() === 6
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return result;
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBRL(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

let _toastTimer = null;
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  const toastIcon = document.getElementById('toast-icon');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toastIcon.className = `w-2.5 h-2.5 rounded-full flex-shrink-0 ${type === 'error' ? 'bg-ems-terracotta' : 'bg-ems-gold'
    }`;

  toast.classList.remove('translate-y-24', 'opacity-0');
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0');
    _toastTimer = null;
  }, 3200);
}

// Retorna os blocos de 30 minutos cobertos por um agendamento (45m e 60m cobrem 2 blocos)
function getCoveredSlots30(startTime, durationMinutes = 45) {
  const idx = TIME_SLOTS_30.indexOf(startTime);
  if (idx === -1) return [startTime];
  const blocksCount = durationMinutes > 30 ? 2 : 1;
  return TIME_SLOTS_30.slice(idx, idx + blocksCount);
}

// Retorna horários válidos para o dia (Sábado fecha às 14h -> último início 13:30)
function getValidSlotsForDay(dayObj, durationMinutes = 30) {
  const maxSlots = dayObj && dayObj.isSaturday
    ? TIME_SLOTS_30.filter(t => t >= '09:00' && t <= '13:30')
    : TIME_SLOTS_30;

  if (durationMinutes > 30) {
    return maxSlots.filter((_, i) => i < maxSlots.length - 1);
  }
  return maxSlots;
}

function getWeekdayFromDateKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d).getDay(); // 0=Dom, 1=Seg, ..., 6=Sáb
}

function isClubOpenAtWeekdaySlot(weekdayKey, slot) {
  if (weekdayKey === '0') return false; // Domingo fechado
  if (weekdayKey === '6') return slot >= '09:00' && slot <= '13:30'; // Sábado 09h às 14h
  return true; // Segunda a Sexta 07h às 22h
}

// Valida a norma da academia: remarcação exige antecedência mínima de 12 horas
function canStudentRescheduleBooking(booking) {
  if (!booking || !booking.dateKey || !booking.time) {
    return { allowed: false, hoursRemaining: 0 };
  }
  const [y, m, d] = booking.dateKey.split('-').map(Number);
  const [hh, mm] = booking.time.split(':').map(Number);
  const classStart = new Date(y, m - 1, d, hh, mm, 0, 0);
  const diffHours = (classStart.getTime() - Date.now()) / (1000 * 60 * 60);
  return {
    allowed: diffHours >= 12,
    hoursRemaining: diffHours
  };
}

// Verifica quadras livres em um horário e duração
function getFreeCourtsForSlot(dateKey, startTime, durationMinutes = 45, ignoreBookingId = null) {
  const targetSlots = getCoveredSlots30(startTime, durationMinutes);
  return COURTS.filter(court => {
    const conflict = liveBookings.some(b => {
      if (ignoreBookingId && b.id === ignoreBookingId) return false;
      if (b.dateKey !== dateKey || b.courtId !== court.id) return false;
      const bSlots = getCoveredSlots30(b.time, b.durationMinutes || 45);
      return targetSlots.some(s => bSlots.includes(s));
    });
    return !conflict;
  });
}

// Verifica se um professor está disponível (sem aula marcada e sem bloqueio individual)
function isProfessorAvailableAtSlot(profName, dateKey, startTime, durationMinutes = 45, ignoreBookingId = null) {
  const targetSlots = getCoveredSlots30(startTime, durationMinutes);
  const weekdayKey = String(getWeekdayFromDateKey(dateKey));

  // 1. Verifica bloqueios individuais semanais do professor (não afetam quadras)
  const dayBlocks = (professorBlocks[profName] && professorBlocks[profName][weekdayKey]) || [];
  if (targetSlots.some(s => dayBlocks.includes(s))) {
    return false;
  }

  // 2. Verifica se já está dando aula em alguma quadra no intervalo
  const busyTeaching = liveBookings.some(b => {
    if (ignoreBookingId && b.id === ignoreBookingId) return false;
    if (b.dateKey !== dateKey || b.professor !== profName) return false;
    const bSlots = getCoveredSlots30(b.time, b.durationMinutes || 45);
    return targetSlots.some(s => bSlots.includes(s));
  });

  return !busyTeaching;
}

// =========================================================================
// 4. PRECIFICAÇÃO OFICIAL (EMS + YURI FRANCA + 1x..5x + PACOTES)
// =========================================================================
function isNightTimeSlot(timeStr) {
  if (!timeStr) return false;
  const hour = Number(timeStr.split(':')[0]);
  return hour >= 18;
}

/**
 * Calcula o valor base mensal (1 mês) para a frequência semanal (1x a 5x),
 * mantendo a mesma redução proporcional por hora/aula observada de 1x para 2x.
 */
function getBaseMonthlyRate(type, freqId, durationMinutes, isNight, profName) {
  const sessionsPerWeek = Number(freqId.replace('x', '')) || 1;
  const isYuri = profName === 'Yuri Franca' && type === 'individual';

  let m1 = 0;
  let m2 = 0;

  if (isYuri) {
    // Tabela oficial do Yuri Franca (imagem enviada)
    const yuriTable = {
      day: {
        30: { m1: 396, m2: 699 },
        45: { m1: 580, m2: 995 },
        60: { m1: 699, m2: 1282 }
      },
      night: {
        30: { m1: 430, m2: 785 },
        45: { m1: 645, m2: 1091 },
        60: { m1: 785, m2: 1453 }
      }
    };
    const row = (isNight ? yuriTable.night : yuriTable.day)[durationMinutes];
    m1 = row.m1;
    m2 = row.m2;
  } else if (type === 'individual') {
    // Tabela oficial EMS Individual (1h proporcional)
    const stdInd = {
      day: {
        30: { m1: 336, m2: 583 },
        45: { m1: 505, m2: 874 },
        60: { m1: Math.round(505 * (60 / 45)), m2: Math.round(874 * (60 / 45)) } // 673 e 1165
      },
      night: {
        30: { m1: 374, m2: 632 },
        45: { m1: 561, m2: 949 },
        60: { m1: Math.round(561 * (60 / 45)), m2: Math.round(949 * (60 / 45)) } // 748 e 1265
      }
    };
    const row = (isNight ? stdInd.night : stdInd.day)[durationMinutes];
    m1 = row.m1;
    m2 = row.m2;
  } else {
    // Tabela oficial EMS Dupla (valor por aluno, 1h proporcional)
    const stdDupla = {
      day: {
        30: { m1: 214, m2: 390 },
        45: { m1: 321, m2: 586 },
        60: { m1: Math.round(321 * (60 / 45)), m2: Math.round(586 * (60 / 45)) } // 428 e 781
      },
      night: {
        30: { m1: 231, m2: 418 },
        45: { m1: 346, m2: 627 },
        60: { m1: Math.round(346 * (60 / 45)), m2: Math.round(627 * (60 / 45)) } // 461 e 836
      }
    };
    const row = (isNight ? stdDupla.night : stdDupla.day)[durationMinutes];
    m1 = row.m1;
    m2 = row.m2;
  }

  if (sessionsPerWeek === 1) return m1;
  if (sessionsPerWeek === 2) return m2;

  // Taxa unitária por aula semanal em 1x vs 2x -> aplica a mesma razão proporcional para 3x, 4x e 5x
  const unit1 = m1 / 1;
  const unit2 = m2 / 2;
  const stepRatio = Math.min(0.96, Math.max(0.84, unit2 / unit1));
  const unitN = unit1 * Math.pow(stepRatio, sessionsPerWeek - 1);
  return Math.round(unitN * sessionsPerWeek);
}

function calculatePricingBreakdown(customOverride = {}) {
  const type = customOverride.bookingType || state.bookingType;
  const freqId = customOverride.classFrequency || state.classFrequency;
  const periodId = customOverride.planPeriod || state.planPeriod;
  const duration = customOverride.durationMinutes || state.durationMinutes;
  const timeStr = customOverride.selectedTime || state.selectedTime;
  const profName = customOverride.selectedProfessor !== undefined
    ? customOverride.selectedProfessor
    : state.selectedProfessor;

  const isNight = isNightTimeSlot(timeStr);

  // 1. Locação Avulsa de Quadra (R$ 82/h diurno, R$ 104/h noturno)
  if (type === 'locacao') {
    const hourly = isNight ? 104 : 82;
    const total = Number(((hourly * duration) / 60).toFixed(2));
    return {
      total,
      perSession: total,
      hourlyRate: hourly,
      savings: 0,
      totalSessions: 1,
      unitNote: isNight ? 'Tarifa noturna (18h–22h)' : 'Tarifa diurna (07h–18h)',
      isYuriSpecial: false
    };
  }

  // 2. Aula Avulsa / Experimental
  if (freqId === 'avulsa') {
    if (profName === 'Yuri Franca' && type === 'individual') {
      const yuriAvulsa = { 30: 130, 45: 185, 60: 225 };
      const val = yuriAvulsa[duration] || 185;
      return {
        total: val,
        perSession: val,
        hourlyRate: Number(((val * 60) / duration).toFixed(2)),
        savings: 0,
        totalSessions: 1,
        unitNote: 'Aula avulsa • Tabela Yuri Franca',
        isYuriSpecial: true
      };
    }

    // Tabela padrão EMS: R$ 110 (individual) / R$ 126 (dupla por aluno) na duração padrão (45m), proporcional para 30m e 1h
    const base45 = type === 'individual' ? 110 : 126;
    const val = duration === 45
      ? base45
      : Math.round((base45 * duration) / 45);

    return {
      total: val,
      perSession: val,
      hourlyRate: Number(((val * 60) / duration).toFixed(2)),
      savings: 0,
      totalSessions: 1,
      unitNote: type === 'dupla' ? 'Aula avulsa • Valor por aluno' : 'Aula avulsa / experimental',
      isYuriSpecial: false
    };
  }

  // 3. Pacotes Recorrentes (1x a 5x por semana × Mensal, Trimestral, Semestral, Anual)
  const freqObj = CLASS_FREQUENCIES.find(f => f.id === freqId) || CLASS_FREQUENCIES[1];
  const periodObj = PLAN_PERIODS.find(p => p.id === periodId) || PLAN_PERIODS[0];

  const baseMonthly = getBaseMonthlyRate(type, freqId, duration, isNight, profName);
  const totalWithoutPlanDiscount = baseMonthly * periodObj.months;
  const totalWithPlanDiscount = Math.round(totalWithoutPlanDiscount * (1 - periodObj.discount));
  const savings = Math.max(0, totalWithoutPlanDiscount - totalWithPlanDiscount);

  // Estimativa de 4,33 semanas por mês para exibir valor unitário por aula e hora/aula
  const totalSessions = Math.max(1, Math.round(freqObj.sessionsPerWeek * 4.33 * periodObj.months));
  const perSession = Number((totalWithPlanDiscount / totalSessions).toFixed(2));
  const hourlyRate = Number(((perSession * 60) / duration).toFixed(2));

  return {
    total: totalWithPlanDiscount,
    perSession,
    hourlyRate,
    savings,
    totalSessions,
    unitNote: `${periodObj.label} (${freqObj.label})${type === 'dupla' ? ' • por aluno' : ''}`,
    isYuriSpecial: profName === 'Yuri Franca' && type === 'individual'
  };
}

// =========================================================================
// 5. NAVEGAÇÃO ENTRE ABAS E SCROLL SUAVE
// =========================================================================
function switchMainTab(tabName) {
  if (tabName === 'admin-professores' && (!state.currentUser || state.currentUser.role !== 'admin')) {
    showToast('Acesso restrito à administração.', 'error');
    tabName = 'inicio';
  }
  state.activeTab = tabName;
  const views = ['inicio', 'professores', 'minhas-aulas', 'mapa', 'admin-professores'];
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    const btn = document.getElementById(`nav-tab-${v}`);
    if (el) el.classList.toggle('hidden', v !== tabName);
    if (btn) {
      if (v === tabName) {
        btn.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-ems-navy shadow-sm whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5';
      } else {
        const isHiddenTab = btn.classList.contains('hidden');
        btn.className = `${isHiddenTab ? 'hidden' : 'inline-flex'} px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all text-ems-muted hover:text-ems-graphite whitespace-nowrap cursor-pointer items-center gap-1.5`;
      }
    }
  });

  const mobileBar = document.getElementById('mobile-sticky-bar');
  if (mobileBar) {
    mobileBar.classList.toggle('hidden', tabName !== 'inicio');
  }

  if (tabName === 'professores') renderProfessorsCatalog();
  if (tabName === 'minhas-aulas') renderStudentPortal();
  if (tabName === 'mapa') renderAdminMapPanel();
  if (tabName === 'admin-professores') renderAdminProfessorsPanel();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHomeTop() {
  switchMainTab('inicio');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToBooking() {
  const el = document.getElementById('booking-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function scrollToPayment() {
  const el = document.getElementById('step-payment-card');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// =========================================================================
// 6. GALERIA DO ESPAÇO & FOTOS DOS PROFESSORES
// =========================================================================
function isAdminUser() {
  return Boolean(state.currentUser && state.currentUser.role === 'admin');
}

function renderSpaceGallery() {
  const grid = document.getElementById('space-gallery-grid');
  if (!grid) return;

  grid.innerHTML = SPACE_GALLERY.map((item, idx) => {
    const customImg = customGalleryPhotos[item.id];
    const displayImg = customImg || item.defaultImg;
    const isContain = !customImg && item.imgMode === 'contain';
    return `
      <div class="group bg-white rounded-3xl border border-ems-border overflow-hidden shadow-soft flex flex-col justify-between transition-shadow duration-300 hover:shadow-card-active">
        <div class="relative aspect-[16/10] bg-gradient-to-br ${idx === 0
        ? 'from-ems-navy to-ems-navyDark'
        : idx === 1
          ? 'from-slate-800 to-ems-graphite'
          : 'from-ems-bg to-white'
      } flex items-center justify-center overflow-hidden">
          ${displayImg
        ? `<img src="${escapeHtml(displayImg)}" alt="${escapeHtml(item.title)}" loading="lazy" class="w-full h-full ${isContain ? 'object-contain p-6' : 'object-cover'} transition-transform duration-500 group-hover:scale-105" />`
        : `
                <div class="text-center px-6">
                  <div class="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 mx-auto flex items-center justify-center text-ems-gold mb-2.5">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                    </svg>
                  </div>
                  <span class="text-[11px] font-bold uppercase tracking-widest text-ems-gold">${escapeHtml(item.tag)}</span>
                </div>
              `
      }
          ${isAdminUser()
        ? `<button type="button" onclick="triggerGalleryPhotoUpload('${escapeHtml(item.id)}')" class="absolute bottom-3 right-3 bg-white/95 hover:bg-white text-ems-graphite text-[11px] font-semibold px-2.5 py-1.5 rounded-lg shadow-sm border border-ems-border/60 cursor-pointer">
                  Trocar foto
                </button>`
        : ''
      }
        </div>
        <div class="p-5">
          <h3 class="font-display font-bold text-base text-ems-graphite">${escapeHtml(item.title)}</h3>
          <p class="text-xs text-ems-muted mt-1 leading-relaxed">${escapeHtml(item.subtitle)}</p>
        </div>
      </div>
    `;
  }).join('');
}

function triggerGalleryPhotoUpload(galId) {
  if (!isAdminUser()) {
    showToast('Apenas administradores podem alterar fotos.', 'error');
    return;
  }
  pendingGalleryId = galId;
  document.getElementById('gallery-photo-input').click();
}

function compressImageFileToDataUrl(file, maxDimension = 1280, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler o arquivo de imagem.'));
    reader.onload = (e) => {
      const rawDataUrl = e.target.result;
      const img = new Image();
      img.onerror = () => resolve(rawDataUrl);
      img.onload = () => {
        try {
          let { width, height } = img;
          if (!width || !height) {
            resolve(rawDataUrl);
            return;
          }
          if (width > maxDimension || height > maxDimension) {
            if (width >= height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

async function saveSinglePhoto(endpoint, photoData, storageKey, storageObj, targetId) {
  storageObj[targetId] = photoData;
  try {
    localStorage.setItem(storageKey, JSON.stringify(storageObj));
  } catch (e) {
    // Ignora erro de quota do localStorage; o banco SQLite é a fonte principal
  }

  if (window.location.protocol === 'file:') return true;

  const res = await fetch(endpoint, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ photoData })
  });
  if (!res.ok) {
    throw new Error(`Erro HTTP ${res.status}`);
  }
  dbConnected = true;
  return true;
}

async function handleGalleryPhotoUpload(event) {
  if (!isAdminUser()) {
    event.target.value = '';
    showToast('Apenas administradores podem alterar fotos.', 'error');
    return;
  }
  const file = event.target.files && event.target.files[0];
  const galId = pendingGalleryId;
  event.target.value = '';
  if (!file || !galId) return;

  try {
    const photoData = await compressImageFileToDataUrl(file);
    await saveSinglePhoto(
      `/api/photos/gallery/${encodeURIComponent(galId)}`,
      photoData,
      STORAGE_KEYS.galleryPhotos,
      customGalleryPhotos,
      galId
    );
    renderSpaceGallery();
    showToast('Foto do espaço atualizada e salva!');
  } catch (err) {
    console.error('Erro ao salvar foto do espaço:', err);
    showToast('Não foi possível salvar a foto no servidor.', 'error');
  }
}

function getProfessorImageSrc(prof) {
  if (customProfPhotos[prof.id]) return customProfPhotos[prof.id];
  if (prof.fotoLocal) return prof.fotoLocal;
  return '';
}

function triggerProfessorPhotoUpload(profId) {
  if (!isAdminUser()) {
    showToast('Apenas administradores podem alterar fotos.', 'error');
    return;
  }
  pendingPhotoProfId = profId;
  document.getElementById('prof-photo-input').click();
}

async function handleProfessorPhotoUpload(event) {
  if (!isAdminUser()) {
    event.target.value = '';
    showToast('Apenas administradores podem alterar fotos.', 'error');
    return;
  }
  const file = event.target.files && event.target.files[0];
  const profId = pendingPhotoProfId;
  event.target.value = '';
  if (!file || !profId) return;

  try {
    const photoData = await compressImageFileToDataUrl(file);
    await saveSinglePhoto(
      `/api/photos/professor/${encodeURIComponent(profId)}`,
      photoData,
      STORAGE_KEYS.profPhotos,
      customProfPhotos,
      profId
    );
    renderProfessorsCatalog();
    renderBookingProfessors();
    showToast('Foto do professor atualizada e salva!');
  } catch (err) {
    console.error('Erro ao salvar foto do professor:', err);
    showToast('Não foi possível salvar a foto do professor no servidor.', 'error');
  }
}

// =========================================================================
// 7. RENDERIZAÇÃO DO FLUXO DE AGENDAMENTO (PASSOS 01 A 04)
// =========================================================================
function renderBookingTypes() {
  const grid = document.getElementById('booking-types-grid');
  if (!grid) return;

  grid.innerHTML = BOOKING_TYPES.map(item => {
    const active = state.bookingType === item.id;
    return `
      <button type="button" onclick="selectBookingType('${item.id}')"
        class="text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${active
        ? 'bg-white border-ems-navy ring-2 ring-ems-navy/15 shadow-card-active'
        : 'bg-ems-bg/60 border-ems-border hover:border-ems-navy/40'
      }">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[11px] font-semibold uppercase tracking-wider ${active ? 'text-ems-terracotta' : 'text-ems-muted'}">
              ${item.subtitle}
            </span>
            <span class="w-5 h-5 rounded-full border flex items-center justify-center ${active ? 'bg-ems-navy border-ems-navy text-white' : 'border-gray-300 text-transparent'
      }">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
            </span>
          </div>
          <h4 class="font-display font-bold text-base text-ems-graphite">${item.title}</h4>
          <p class="text-xs text-ems-muted mt-1.5 leading-relaxed">${item.description}</p>
        </div>
      </button>
    `;
  }).join('');

  // Exibe/oculta frequência e professor conforme tipo de locação
  const isClass = state.bookingType !== 'locacao';
  const freqWrapper = document.getElementById('class-frequency-wrapper');
  const profCard = document.getElementById('step-professor-card');
  const duplaNote = document.getElementById('dupla-price-note');

  if (freqWrapper) freqWrapper.classList.toggle('hidden', !isClass);
  if (profCard) profCard.classList.toggle('hidden', !isClass);
  if (duplaNote) duplaNote.classList.toggle('hidden', state.bookingType !== 'dupla');
}

function selectBookingType(typeId) {
  state.bookingType = typeId;
  renderBookingTypes();
  renderClassFrequencies();
  renderPlanPeriods();
  renderDurations();
  renderBookingProfessors();
  updateSummaryAndInstallments();
}

function renderClassFrequencies() {
  const grid = document.getElementById('class-frequency-grid');
  if (!grid || state.bookingType === 'locacao') return;

  grid.innerHTML = CLASS_FREQUENCIES.map(freq => {
    const active = state.classFrequency === freq.id;
    const preview = calculatePricingBreakdown({
      classFrequency: freq.id,
      planPeriod: freq.id === 'avulsa' ? 'mensal' : state.planPeriod
    });

    return `
      <button type="button" onclick="selectClassFrequency('${freq.id}')"
        class="p-2.5 rounded-xl border text-center transition-all cursor-pointer ${active
        ? 'bg-ems-navy border-ems-navy text-white shadow-sm'
        : 'bg-white border-ems-border text-ems-graphite hover:border-ems-navy/50'
      }">
        <span class="block text-xs font-bold">${freq.shortLabel}</span>
        <span class="block text-[10px] mt-0.5 ${active ? 'text-ems-gold font-semibold' : 'text-ems-muted'}">
          ${formatBRL(preview.perSession)}/aula
        </span>
      </button>
    `;
  }).join('');
}

function selectClassFrequency(freqId) {
  state.classFrequency = freqId;
  if (freqId === 'avulsa') {
    state.planPeriod = 'mensal';
  }
  renderClassFrequencies();
  renderPlanPeriods();
  renderDurations();
  renderBookingProfessors();
  updateSummaryAndInstallments();
}

function renderPlanPeriods() {
  const wrapper = document.getElementById('plan-period-wrapper');
  const grid = document.getElementById('plan-period-grid');
  if (!wrapper || !grid) return;

  const showPeriods = state.bookingType !== 'locacao' && state.classFrequency !== 'avulsa';
  wrapper.classList.toggle('hidden', !showPeriods);
  if (!showPeriods) return;

  grid.innerHTML = PLAN_PERIODS.map(period => {
    const active = state.planPeriod === period.id;
    const calc = calculatePricingBreakdown({ planPeriod: period.id });

    return `
      <button type="button" onclick="selectPlanPeriod('${period.id}')"
        class="p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${active
        ? 'bg-white border-ems-navy ring-2 ring-ems-navy/15 shadow-sm'
        : 'bg-white border-ems-border hover:border-ems-navy/40'
      }">
        <div>
          <div class="flex items-center justify-between gap-1 mb-1">
            <span class="font-display font-bold text-sm text-ems-graphite">${period.label}</span>
            ${period.discount > 0
        ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">-${Math.round(period.discount * 100)}%</span>`
        : `<span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-ems-bg text-ems-muted">Padrão</span>`
      }
          </div>
          <span class="block text-[11px] text-ems-muted">${period.badge}</span>
        </div>
        <div class="pt-2.5 mt-2.5 border-t border-ems-border/70">
          <span class="block text-xs font-bold text-ems-navy">${formatBRL(calc.hourlyRate)} / hora</span>
          <span class="block text-[10px] text-ems-muted">${formatBRL(calc.perSession)} por aula</span>
        </div>
      </button>
    `;
  }).join('');
}

function selectPlanPeriod(periodId) {
  state.planPeriod = periodId;
  renderPlanPeriods();
  renderClassFrequencies();
  renderDurations();
  renderBookingProfessors();
  updateSummaryAndInstallments();
}

function renderDurations() {
  const grid = document.getElementById('durations-grid');
  const badge = document.getElementById('duration-pricing-badge');
  if (!grid) return;

  const isYuri = state.bookingType === 'individual' && state.selectedProfessor === 'Yuri Franca';
  if (badge) badge.classList.toggle('hidden', !isYuri);

  grid.innerHTML = DURATIONS.map(dur => {
    const active = state.durationMinutes === dur.minutes;
    const calc = calculatePricingBreakdown({ durationMinutes: dur.minutes });

    return `
      <button type="button" onclick="selectDuration(${dur.minutes})"
        class="p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${active
        ? 'bg-white border-ems-navy ring-2 ring-ems-navy/15 shadow-card-active'
        : 'bg-ems-bg/60 border-ems-border hover:border-ems-navy/40'
      }">
        <div>
          <div class="flex items-center justify-between mb-1">
            <span class="font-display font-bold text-lg text-ems-graphite">${dur.label}</span>
            <span class="w-4 h-4 rounded-full border flex items-center justify-center ${active ? 'bg-ems-navy border-ems-navy text-white' : 'border-gray-300'
      }">
              ${active ? '<span class="w-1.5 h-1.5 rounded-full bg-white"></span>' : ''}
            </span>
          </div>
          <p class="text-xs text-ems-muted">${dur.description}</p>
        </div>
        <div class="pt-3 mt-3 border-t border-ems-border/70 flex items-baseline justify-between">
          <span class="font-display font-extrabold text-base text-ems-navy">${formatBRL(calc.total)}</span>
          <span class="text-[10px] text-ems-muted">${formatBRL(calc.perSession)}/aula</span>
        </div>
      </button>
    `;
  }).join('');
}

function selectDuration(minutes) {
  state.durationMinutes = minutes;
  renderDurations();
  renderTimeSlots();
  renderBookingProfessors();
  updateSummaryAndInstallments();
}

function renderDates() {
  const container = document.getElementById('date-selector');
  if (!container) return;

  container.innerHTML = state.dates.map((item, idx) => {
    const active = idx === state.selectedDateIndex;
    return `
      <button type="button" onclick="selectDate(${idx})"
        class="flex-shrink-0 w-20 py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer ${active
        ? 'bg-ems-navy border-ems-navy text-white shadow-sm'
        : 'bg-ems-bg border-ems-border text-ems-graphite hover:border-ems-navy/40'
      }">
        <span class="block text-[11px] uppercase tracking-wider ${active ? 'text-white/75' : 'text-ems-muted'}">${item.dayName}</span>
        <span class="block font-display font-bold text-xl my-0.5">${item.dayNumber}</span>
        <span class="block text-[11px] ${active ? 'text-ems-gold font-semibold' : 'text-ems-muted'}">${item.monthName}</span>
      </button>
    `;
  }).join('');

  const day = state.dates[state.selectedDateIndex];
  const lbl = document.getElementById('selected-date-label');
  if (lbl && day) {
    lbl.textContent = `${day.dayName}, ${day.dayNumber} de ${day.monthName}`;
  }
}

function selectDate(idx) {
  state.selectedDateIndex = idx;
  const day = state.dates[idx];
  const validSlots = getValidSlotsForDay(day, state.durationMinutes);
  if (!validSlots.includes(state.selectedTime)) {
    const firstFree = validSlots.find(t => getFreeCourtsForSlot(day.dateKey, t, state.durationMinutes).length > 0);
    state.selectedTime = firstFree || validSlots[0] || '';
  }
  renderDates();
  renderTimeSlots();
  renderBookingProfessors();
  updateSummaryAndInstallments();
}

function renderTimeSlots() {
  const container = document.getElementById('time-slots-grid');
  const pill = document.getElementById('available-courts-pill');
  const day = state.dates[state.selectedDateIndex];
  if (!container || !day) return;

  const validSlots = getValidSlotsForDay(day, state.durationMinutes);

  container.innerHTML = validSlots.map(slot => {
    const freeCourts = getFreeCourtsForSlot(day.dateKey, slot, state.durationMinutes);
    const count = freeCourts.length;
    const isFull = count === 0;
    const isSelected = state.selectedTime === slot && !isFull;

    if (isFull) {
      return `
        <button type="button" disabled
          class="py-2.5 px-3 rounded-xl border border-gray-200 bg-gray-100/80 text-gray-400 text-center cursor-not-allowed">
          <span class="block text-xs font-bold line-through">${slot}</span>
          <span class="block text-[10px]">0 quadras</span>
        </button>
      `;
    }

    return `
      <button type="button" onclick="selectTime('${slot}')"
        class="py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${isSelected
        ? 'bg-ems-navy border-ems-navy text-white shadow-sm'
        : 'bg-white border-ems-border text-ems-graphite hover:border-ems-navy'
      }">
        <span class="block text-xs sm:text-sm font-bold">${slot}</span>
        <span class="block text-[10px] mt-0.5 ${isSelected
        ? 'text-ems-gold font-semibold'
        : count === 1
          ? 'text-amber-700 font-semibold'
          : 'text-emerald-700'
      }">
          ${count} ${count === 1 ? 'quadra' : 'quadras'}
        </span>
      </button>
    `;
  }).join('');

  if (pill) {
    const currentFree = state.selectedTime
      ? getFreeCourtsForSlot(day.dateKey, state.selectedTime, state.durationMinutes).length
      : 0;
    pill.textContent = `${currentFree} de 4 quadras livres às ${state.selectedTime || '--:--'}`;
  }
}

function selectTime(slot) {
  state.selectedTime = slot;
  renderTimeSlots();
  renderClassFrequencies();
  renderPlanPeriods();
  renderDurations();
  renderBookingProfessors();
  updateSummaryAndInstallments();
}

function renderBookingProfessors() {
  const grid = document.getElementById('professors-booking-grid');
  if (!grid || state.bookingType === 'locacao') return;

  const day = state.dates[state.selectedDateIndex];
  const availableProfs = PROFESSORES.filter(prof =>
    isProfessorAvailableAtSlot(prof.nome, day.dateKey, state.selectedTime, state.durationMinutes)
  );

  // Se o professor atualmente selecionado ficou indisponível neste horário, troca para o primeiro livre
  if (availableProfs.length > 0 && !availableProfs.some(p => p.nome === state.selectedProfessor)) {
    state.selectedProfessor = availableProfs[0].nome;
    renderClassFrequencies();
    renderPlanPeriods();
    renderDurations();
  } else if (availableProfs.length === 0) {
    state.selectedProfessor = '';
  }

  if (availableProfs.length === 0) {
    grid.innerHTML = `
      <div class="sm:col-span-2 p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">
        Nenhum professor disponível às <strong>${state.selectedTime}</strong> neste dia. Selecione outro horário acima ou opte por <strong>Locação Avulsa</strong>.
      </div>
    `;
    return;
  }

  grid.innerHTML = availableProfs.map(prof => {
    const active = state.selectedProfessor === prof.nome;
    const imgSrc = getProfessorImageSrc(prof);
    const priceForThisProf = calculatePricingBreakdown({ selectedProfessor: prof.nome });
    const showSpecialTag = prof.customPricing && state.bookingType === 'individual';

    return `
      <button type="button" onclick="selectBookingProfessor('${prof.nome}')"
        class="p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 ${active
        ? showSpecialTag
          ? 'bg-amber-50/60 border-amber-500 ring-2 ring-amber-400/30 shadow-sm'
          : 'bg-white border-ems-navy ring-2 ring-ems-navy/15 shadow-sm'
        : showSpecialTag
          ? 'bg-amber-50/30 border-amber-300 hover:border-amber-500'
          : 'bg-ems-bg/60 border-ems-border hover:border-ems-navy/50'
      }">
        <div class="w-12 h-12 rounded-2xl overflow-hidden bg-ems-navy text-white font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
          ${imgSrc
        ? `<img src="${imgSrc}" alt="${prof.nome}" onerror="this.style.display='none'" class="w-full h-full object-cover scale-[1.18]" />`
        : prof.iniciais
      }
        </div>
        <div class="min-w-0 flex-grow">
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-display font-bold text-sm text-ems-graphite truncate">${prof.nome}</h4>
            <span class="text-xs font-extrabold ${showSpecialTag ? 'text-amber-800' : 'text-ems-navy'} flex-shrink-0">
              ${formatBRL(priceForThisProf.total)}
            </span>
          </div>
          <p class="text-[11px] text-ems-muted truncate mt-0.5">${prof.cargo}</p>
          ${showSpecialTag
        ? `<span class="inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                  ★ Tabela de preços diferenciada
                </span>`
        : `<span class="inline-block mt-1.5 text-[10px] font-semibold text-emerald-700">
                  ● Disponível às ${state.selectedTime}
                </span>`
      }
        </div>
      </button>
    `;
  }).join('');
}

function selectBookingProfessor(profName) {
  state.selectedProfessor = profName;
  renderBookingProfessors();
  renderClassFrequencies();
  renderPlanPeriods();
  renderDurations();
  updateSummaryAndInstallments();

  if (profName === 'Yuri Franca' && state.bookingType === 'individual') {
    showToast('Tabela diferenciada do Prof. Yuri Franca aplicada nos valores.');
  }
}

// =========================================================================
// 8. RESUMO LATERAL E PARCELAMENTO VINCULADO AO PLANO
// =========================================================================
function updateSummaryAndInstallments() {
  const day = state.dates[state.selectedDateIndex];
  const typeObj = BOOKING_TYPES.find(t => t.id === state.bookingType) || BOOKING_TYPES[0];
  const freqObj = CLASS_FREQUENCIES.find(f => f.id === state.classFrequency) || CLASS_FREQUENCIES[0];
  const periodObj = PLAN_PERIODS.find(p => p.id === state.planPeriod) || PLAN_PERIODS[0];
  const durObj = DURATIONS.find(d => d.minutes === state.durationMinutes) || DURATIONS[1];
  const calc = calculatePricingBreakdown();

  const isClass = state.bookingType !== 'locacao';
  const isRecurring = isClass && state.classFrequency !== 'avulsa';

  document.getElementById('sum-type').textContent = typeObj.title;
  document.getElementById('sum-freq-row').classList.toggle('hidden', !isClass);
  document.getElementById('sum-freq').textContent = freqObj.label;

  document.getElementById('sum-plan-row').classList.toggle('hidden', !isRecurring);
  document.getElementById('sum-plan').textContent = periodObj.discount > 0
    ? `${periodObj.label} (-${Math.round(periodObj.discount * 100)}%)`
    : periodObj.label;

  document.getElementById('sum-duration').textContent = durObj.label;
  document.getElementById('sum-datetime').textContent = day
    ? `${day.dayName}, ${day.fullFormatted} às ${state.selectedTime || '--:--'}`
    : '—';

  const freeCourtsCount = day && state.selectedTime
    ? getFreeCourtsForSlot(day.dateKey, state.selectedTime, state.durationMinutes).length
    : 0;
  document.getElementById('sum-courts').textContent = `${freeCourtsCount} de 4 quadras livres`;

  document.getElementById('sum-prof-row').classList.toggle('hidden', !isClass);
  document.getElementById('sum-prof').textContent = state.selectedProfessor || 'Nenhum disponível';

  document.getElementById('sum-unit-rate-row').classList.toggle('hidden', !isRecurring);
  document.getElementById('sum-unit-rate').textContent = `${formatBRL(calc.perSession)} (${formatBRL(calc.hourlyRate)}/h)`;

  document.getElementById('sum-savings-row').classList.toggle('hidden', !(isRecurring && calc.savings > 0));
  document.getElementById('sum-savings').textContent = formatBRL(calc.savings);

  document.getElementById('sum-total').textContent = formatBRL(calc.total);
  document.getElementById('sum-price-unit').textContent = calc.unitNote;

  const mobileTotal = document.getElementById('mobile-bar-total');
  if (mobileTotal) mobileTotal.textContent = formatBRL(calc.total);
  const mobileSummary = document.getElementById('mobile-bar-summary');
  if (mobileSummary) {
    const shortType = typeObj ? typeObj.title : 'Reserva';
    const shortWhen = day && state.selectedTime ? `${day.shortDate || day.fullFormatted} às ${state.selectedTime}` : 'Escolha data e horário';
    mobileSummary.textContent = `${shortType} • ${shortWhen}`;
  }

  // Atualiza parcelas do cartão conforme o plano contratado:
  // Mensal = 1x (não parcela), Trimestral = até 3x, Semestral = até 6x, Anual = até 12x
  const maxInst = isRecurring ? periodObj.maxInstallments : 1;
  const selectInst = document.getElementById('card-installments');
  const noteInst = document.getElementById('card-installments-note');

  if (selectInst) {
    let html = '';
    for (let i = 1; i <= maxInst; i++) {
      const valInst = calc.total / i;
      html += `<option value="${i}">${i}x de ${formatBRL(valInst)}${i === 1 ? ' (à vista)' : ' s/ juros'}</option>`;
    }
    selectInst.innerHTML = html;
    selectInst.disabled = maxInst === 1;
  }

  if (noteInst) {
    if (!isRecurring || periodObj.id === 'mensal') {
      noteInst.textContent = 'Plano Mensal / Avulso: pagamento em 1x à vista (sem parcelamento).';
    } else {
      noteInst.textContent = `Plano ${periodObj.label}: parcelamento liberado em até ${maxInst}x sem juros no cartão.`;
    }
  }
}

function switchPaymentTab(method) {
  state.paymentMethod = method;
  const tabPix = document.getElementById('tab-pix');
  const tabCard = document.getElementById('tab-card');
  const panelPix = document.getElementById('panel-pix');
  const panelCard = document.getElementById('panel-card');

  if (method === 'pix') {
    tabPix.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-ems-navy shadow-sm cursor-pointer';
    tabCard.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all text-ems-muted hover:text-ems-graphite cursor-pointer';
    panelPix.classList.remove('hidden');
    panelCard.classList.add('hidden');
  } else {
    tabCard.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-ems-navy shadow-sm cursor-pointer';
    tabPix.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all text-ems-muted hover:text-ems-graphite cursor-pointer';
    panelCard.classList.remove('hidden');
    panelPix.classList.add('hidden');
  }
}

function copyPixCode() {
  const input = document.getElementById('pix-code-input');
  if (!input) return;
  const text = input.value || '';
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast('Código Pix Copia e Cola copiado!'))
      .catch(() => fallbackCopyText(input));
    return;
  }
  fallbackCopyText(input);
}

function fallbackCopyText(input) {
  input.select();
  input.setSelectionRange(0, 99999);
  try {
    document.execCommand('copy');
    showToast('Código Pix Copia e Cola copiado!');
  } catch (e) {
    showToast('Não foi possível copiar automaticamente.', 'error');
  }
}

let _isSubmittingBooking = false;
async function finalizeBooking() {
  if (_isSubmittingBooking) return;
  const name = document.getElementById('student-name').value.trim();
  const phone = document.getElementById('student-phone').value.trim();
  const email = document.getElementById('student-email').value.trim();

  let valid = true;
  document.getElementById('err-name').classList.toggle('hidden', name.length >= 3);
  if (name.length < 3) valid = false;

  document.getElementById('err-phone').classList.toggle('hidden', phone.replace(/\D/g, '').length >= 10);
  if (phone.replace(/\D/g, '').length < 10) valid = false;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  document.getElementById('err-email').classList.toggle('hidden', emailOk);
  if (!emailOk) valid = false;

  const errCardEl = document.getElementById('err-card');
  if (state.paymentMethod === 'card') {
    const num = document.getElementById('card-number').value.replace(/\D/g, '');
    const holder = document.getElementById('card-holder').value.trim();
    const expiry = document.getElementById('card-expiry').value.trim();
    const cvv = document.getElementById('card-cvv').value.replace(/\D/g, '');

    let cardErr = '';
    if (num.length < 13 || num.length > 19) {
      cardErr = 'Informe um número de cartão válido (13 a 19 dígitos).';
    } else if (holder.length < 3) {
      cardErr = 'Informe o nome completo impresso no cartão.';
    } else {
      const match = expiry.match(/^(\d{2})\/(\d{2})$/);
      if (!match) {
        cardErr = 'Informe a validade no formato MM/AA.';
      } else {
        const expMonth = Number(match[1]);
        const expYear = 2000 + Number(match[2]);
        const now = new Date();
        const curYear = now.getFullYear();
        const curMonth = now.getMonth() + 1;
        if (expMonth < 1 || expMonth > 12) {
          cardErr = 'Mês de validade inválido (use 01 a 12).';
        } else if (expYear < curYear || (expYear === curYear && expMonth < curMonth)) {
          cardErr = 'A validade informada está vencida.';
        } else if (cvv.length < 3 || cvv.length > 4) {
          cardErr = 'Informe um código de segurança (CVV) de 3 ou 4 dígitos.';
        }
      }
    }

    if (cardErr) {
      errCardEl.textContent = cardErr;
      errCardEl.classList.remove('hidden');
      valid = false;
    } else {
      errCardEl.classList.add('hidden');
    }
  } else {
    errCardEl.classList.add('hidden');
  }

  const day = state.dates[state.selectedDateIndex];
  const freeCourts = day && state.selectedTime
    ? getFreeCourtsForSlot(day.dateKey, state.selectedTime, state.durationMinutes)
    : [];

  if (freeCourts.length === 0) {
    showToast('Não há quadras livres neste horário. Escolha outro.', 'error');
    return;
  }

  if (state.bookingType !== 'locacao' && !state.selectedProfessor) {
    showToast('Nenhum professor disponível neste horário.', 'error');
    return;
  }

  if (!valid) {
    showToast('Preencha corretamente seus dados obrigatórios.', 'error');
    return;
  }

  const btn = document.getElementById('btn-finalize-booking');
  const btnTextEl = document.getElementById('btn-finalize-text');
  const origBtnText = btnTextEl ? btnTextEl.textContent : 'Confirmar e Pagar Agora';
  _isSubmittingBooking = true;
  if (btn) btn.disabled = true;
  if (btnTextEl) btnTextEl.textContent = 'Confirmando reserva...';

  const calc = calculatePricingBreakdown();
  const typeObj = BOOKING_TYPES.find(t => t.id === state.bookingType);
  const freqObj = CLASS_FREQUENCIES.find(f => f.id === state.classFrequency);
  const periodObj = PLAN_PERIODS.find(p => p.id === state.planPeriod);
  const assignedCourt = freeCourts[0]; // Alocação automática de quadra nos bastidores
  const code = 'EMS-' + Math.floor(1000 + Math.random() * 9000);

  const newBooking = {
    id: code,
    dateKey: day.dateKey,
    time: state.selectedTime,
    durationMinutes: state.durationMinutes,
    courtId: assignedCourt.id,
    type: state.bookingType,
    frequencyLabel: state.bookingType === 'locacao' ? 'Avulsa' : freqObj.label,
    planLabel: state.bookingType !== 'locacao' && state.classFrequency !== 'avulsa' ? periodObj.label : '',
    professor: state.bookingType === 'locacao' ? '' : state.selectedProfessor,
    studentName: name,
    studentEmail: email,
    studentPhone: phone,
    totalPrice: calc.total,
    status: 'Confirmado'
  };

  liveBookings.push(newBooking);
  try {
    const savedOk = await persistState();
    if (!savedOk) {
      liveBookings = liveBookings.filter(b => b.id !== code);
      showToast('Não foi possível salvar sua reserva no servidor. Tente novamente.', 'error');
      return;
    }
  } finally {
    _isSubmittingBooking = false;
    if (btn) btn.disabled = false;
    if (btnTextEl) btnTextEl.textContent = origBtnText;
  }

  // Atualiza grade e exibe comprovante
  renderTimeSlots();
  renderBookingProfessors();
  updateSummaryAndInstallments();

  state.lastReceiptData = {
    code,
    studentName: name,
    typeTitle: `${typeObj.title}${newBooking.planLabel ? ` • ${newBooking.planLabel} (${newBooking.frequencyLabel})` : ''}`,
    datetime: `${day.dayName}, ${day.fullFormatted} às ${state.selectedTime}`,
    professor: newBooking.professor,
    total: formatBRL(calc.total),
    dateObj: day.dateObj,
    time: state.selectedTime,
    durationMinutes: state.durationMinutes
  };

  document.getElementById('rec-code').textContent = code;
  document.getElementById('rec-student').textContent = name;
  document.getElementById('rec-type').textContent = state.lastReceiptData.typeTitle;
  document.getElementById('rec-datetime').textContent = state.lastReceiptData.datetime;
  document.getElementById('rec-prof-row').classList.toggle('hidden', !newBooking.professor);
  document.getElementById('rec-prof').textContent = newBooking.professor || '—';
  document.getElementById('rec-total').textContent = formatBRL(calc.total);

  document.getElementById('receipt-modal').classList.remove('hidden');
  showToast('Agendamento confirmado e sincronizado com o mapa!');
}

function closeReceiptModal() {
  document.getElementById('receipt-modal').classList.add('hidden');
}

function downloadICS() {
  const data = state.lastReceiptData;
  if (!data) return;
  const [h, m] = data.time.split(':').map(Number);
  const start = new Date(data.dateObj);
  start.setHours(h, m, 0, 0);
  const end = new Date(start);
  end.setMinutes(end.getMinutes() + (data.durationMinutes || 45));

  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Escola Mineira de Squash//EMS//PT',
    'BEGIN:VEVENT',
    `UID:${data.code}@emsquash.com.br`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${data.typeTitle} — EMS`,
    `DESCRIPTION:Reserva ${data.code}${data.professor ? ` | Prof. ${data.professor}` : ''}`,
    'LOCATION:Rua Yvon Magalhães Pinto, 393 - São Bento, Belo Horizonte - MG',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `reserva-${data.code}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Evento (.ics) salvo no seu dispositivo!');
}

// =========================================================================
// 9. ABA DE PROFESSORES & MODAL DE PERFIL
// =========================================================================
function renderProfessorsCatalog() {
  const grid = document.getElementById('professors-cards-grid');
  if (!grid) return;

  grid.innerHTML = PROFESSORES.map(prof => {
    const imgSrc = getProfessorImageSrc(prof);
    return `
      <article class="bg-white rounded-3xl border ${prof.customPricing ? 'border-amber-300 ring-1 ring-amber-200/70' : 'border-ems-border'
      } overflow-hidden shadow-soft flex flex-col justify-between">
        <div>
          <div class="relative h-60 bg-gradient-to-br from-ems-navy to-ems-navyDark flex items-center justify-center overflow-hidden">
            ${imgSrc
        ? `<img src="${imgSrc}" alt="${prof.nome}" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" class="w-full h-full object-cover object-center scale-[1.16]" />
                   <span class="hidden font-display font-extrabold text-4xl text-white/90">${prof.iniciais}</span>`
        : `<span class="font-display font-extrabold text-4xl text-white/90">${prof.iniciais}</span>`
      }

            ${prof.customPricing
        ? `<span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-amber-400 text-amber-950 text-[11px] font-extrabold shadow-sm">
                    ★ Tabela diferenciada
                  </span>`
        : ''
      }

            ${isAdminUser()
        ? `<button type="button" onclick="triggerProfessorPhotoUpload('${prof.id}')" class="absolute bottom-3 right-3 bg-white/90 hover:bg-white text-ems-graphite text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-sm cursor-pointer">
                    Trocar foto
                  </button>`
        : ''
      }
          </div>

          <div class="p-6 space-y-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-ems-terracotta">${prof.cargo}</span>
              <h3 class="font-display font-extrabold text-xl text-ems-graphite mt-0.5">${prof.nome}</h3>
            </div>
            <p class="text-xs sm:text-sm text-ems-muted leading-relaxed">
              ${prof.resumo}
            </p>
            <ul class="space-y-1.5 pt-2">
              ${prof.conquistas.slice(0, 3).map(c => `
                <li class="flex items-start gap-2 text-xs text-ems-graphite">
                  <span class="w-1.5 h-1.5 rounded-full bg-ems-gold mt-1.5 flex-shrink-0"></span>
                  <span>${c}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="px-6 pb-6 pt-2 flex items-center gap-2.5">
          <button type="button" onclick="openProfessorModal('${prof.id}')" class="flex-1 py-2.5 px-3 rounded-xl border border-ems-border hover:bg-ems-bg text-xs font-semibold text-ems-graphite transition-colors cursor-pointer">
            Ver perfil
          </button>
          ${isAdminUser()
        ? `<button type="button" onclick="openEditProfessorModal('${prof.id}')" class="flex-1 py-2.5 px-3 rounded-xl bg-ems-navy hover:bg-ems-navyDark text-white text-xs font-semibold transition-colors cursor-pointer">
                  Editar Professor
                </button>`
        : `<button type="button" onclick="bookWithProfessor('${prof.nome}')" class="flex-1 py-2.5 px-3 rounded-xl bg-ems-navy hover:bg-ems-navyDark text-white text-xs font-semibold transition-colors cursor-pointer">
                  Agendar aula
                </button>`
      }
        </div>
      </article>
    `;
  }).join('');
}

function openProfessorModal(profId) {
  const prof = PROFESSORES.find(p => p.id === profId);
  if (!prof) return;
  const imgSrc = getProfessorImageSrc(prof);
  const container = document.getElementById('professor-modal-content');

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex items-center gap-4">
        <div class="w-20 h-20 rounded-2xl overflow-hidden bg-ems-navy text-white font-display font-extrabold text-2xl flex items-center justify-center flex-shrink-0">
          ${imgSrc
      ? `<img src="${imgSrc}" alt="${prof.nome}" class="w-full h-full object-cover scale-[1.16]" />`
      : prof.iniciais
    }
        </div>
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ems-terracotta">${prof.cargo}</span>
          <h3 class="font-display font-extrabold text-2xl text-ems-graphite">${prof.nome}</h3>
          ${prof.customPricing
      ? `<span class="inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">★ Tabela de preços diferenciada</span>`
      : ''
    }
        </div>
      </div>

      <p class="text-sm text-ems-muted leading-relaxed">${prof.bio}</p>

      <div class="bg-ems-bg rounded-2xl border border-ems-border p-4 space-y-2">
        <span class="block text-xs font-bold uppercase tracking-wider text-ems-navy">Destaques & Formação</span>
        <ul class="space-y-1.5">
          ${prof.conquistas.map(c => `
            <li class="flex items-start gap-2 text-xs sm:text-sm text-ems-graphite">
              <span class="w-1.5 h-1.5 rounded-full bg-ems-gold mt-2 flex-shrink-0"></span>
              <span>${c}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      ${isAdminUser()
      ? `<button type="button" onclick="closeProfessorModal(); openEditProfessorModal('${prof.id}');" class="w-full bg-ems-navy hover:bg-ems-navyDark text-white font-semibold text-sm py-3.5 rounded-xl cursor-pointer">
              Editar Professor
            </button>`
      : `<button type="button" onclick="closeProfessorModal(); bookWithProfessor('${prof.nome}');" class="w-full bg-ems-navy hover:bg-ems-navyDark text-white font-semibold text-sm py-3.5 rounded-xl cursor-pointer">
              Agendar Aula com ${prof.nome}
            </button>`
    }
    </div>
  `;

  document.getElementById('professor-modal').classList.remove('hidden');
}

function closeProfessorModal() {
  document.getElementById('professor-modal').classList.add('hidden');
}

function openEditProfessorModal(profId) {
  if (!isAdminUser()) {
    showToast('Apenas administradores podem editar professores.', 'error');
    return;
  }
  const prof = PROFESSORES.find(p => p.id === profId);
  if (!prof) return;

  const userAccount = serverProfessorUsers.find(
    u => u.id === prof.id || u.name.trim().toLowerCase() === prof.nome.trim().toLowerCase()
  );

  document.getElementById('edit-prof-id').value = prof.id;
  document.getElementById('edit-prof-user-id').value = userAccount ? userAccount.id : '';
  document.getElementById('edit-prof-current-name').value = prof.nome;
  document.getElementById('edit-prof-nome').value = prof.nome || '';
  document.getElementById('edit-prof-cargo').value = prof.cargo || '';
  document.getElementById('edit-prof-email').value = userAccount ? userAccount.email : '';
  document.getElementById('edit-prof-phone').value = userAccount ? (userAccount.phone || '') : '';
  document.getElementById('edit-prof-password').value = '';
  document.getElementById('edit-prof-resumo').value = prof.resumo || '';
  document.getElementById('edit-prof-bio').value = prof.bio || '';
  document.getElementById('edit-prof-conquistas').value = Array.isArray(prof.conquistas)
    ? prof.conquistas.join('\n')
    : '';
  document.getElementById('edit-prof-custom-pricing').checked = Boolean(prof.customPricing);

  document.getElementById('edit-professor-modal').classList.remove('hidden');
}

function closeEditProfessorModal() {
  document.getElementById('edit-professor-modal').classList.add('hidden');
}

async function submitEditProfessor() {
  if (!isAdminUser()) {
    showToast('Apenas administradores podem editar professores.', 'error');
    return;
  }

  const profId = document.getElementById('edit-prof-id').value;
  const userId = document.getElementById('edit-prof-user-id').value;
  const currentName = document.getElementById('edit-prof-current-name').value;
  const nome = (document.getElementById('edit-prof-nome').value || '').trim();
  const cargo = (document.getElementById('edit-prof-cargo').value || '').trim();
  const email = (document.getElementById('edit-prof-email').value || '').trim();
  const phone = (document.getElementById('edit-prof-phone').value || '').trim();
  const password = document.getElementById('edit-prof-password').value || '';
  const resumo = (document.getElementById('edit-prof-resumo').value || '').trim();
  const bio = (document.getElementById('edit-prof-bio').value || '').trim();
  const conquistas = (document.getElementById('edit-prof-conquistas').value || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);
  const customPricing = document.getElementById('edit-prof-custom-pricing').checked;

  if (nome.length < 2) {
    showToast('Informe um nome válido para o professor.', 'error');
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Informe um e-mail válido.', 'error');
    return;
  }
  if (password && password.length < 4) {
    showToast('A nova senha deve ter no mínimo 4 caracteres.', 'error');
    return;
  }

  try {
    const res = await fetch(`/api/admin/professors/${encodeURIComponent(profId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        adminUserId: state.currentUser.id,
        userId,
        currentName,
        nome,
        cargo,
        email,
        phone,
        password,
        resumo,
        bio,
        conquistas,
        customPricing
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao salvar alterações do professor.', 'error');
      return;
    }

    const prof = PROFESSORES.find(p => p.id === profId);
    if (prof) {
      const oldName = prof.nome;
      prof.nome = nome;
      prof.cargo = cargo || 'Professor EMS';
      prof.resumo = resumo;
      prof.bio = bio;
      prof.conquistas = conquistas;
      prof.customPricing = customPricing;
      const parts = nome.split(/\s+/).filter(Boolean);
      prof.iniciais = parts.slice(0, 2).map(w => w[0].toUpperCase()).join('') || prof.iniciais;

      if (oldName !== nome) {
        if (state.selectedProfessor === oldName) state.selectedProfessor = nome;
        liveBookings.forEach(b => {
          if (b.professor === oldName) b.professor = nome;
        });
        if (professorBlocks[oldName]) {
          professorBlocks[nome] = professorBlocks[oldName];
          delete professorBlocks[oldName];
        }
      }
    }

    if (data.user) {
      const idx = serverProfessorUsers.findIndex(u => u.id === data.user.id);
      if (idx >= 0) serverProfessorUsers[idx] = data.user;
    }

    closeEditProfessorModal();
    renderProfessorsCatalog();
    renderBookingProfessors();
    renderAdminProfessorsPanel();
    showToast(`Perfil de ${nome} atualizado com sucesso!`);
  } catch (err) {
    console.error('Erro ao editar professor:', err);
    showToast('Não foi possível conectar ao servidor para salvar as alterações.', 'error');
  }
}

function bookWithProfessor(profName) {
  if (state.bookingType === 'locacao') {
    state.bookingType = 'individual';
  }
  state.selectedProfessor = profName;
  switchMainTab('inicio');
  renderBookingTypes();
  renderClassFrequencies();
  renderPlanPeriods();
  renderDurations();
  renderBookingProfessors();
  updateSummaryAndInstallments();
  setTimeout(() => scrollToBooking(), 120);
}

// =========================================================================
// 10. ÁREA DE LOGIN (ALUNOS & FUNCIONÁRIOS) + REMARCAÇÃO PENDENTE
// =========================================================================
const USER_SESSION_KEY = 'ems_v6_current_user';

function openLoginModal(defaultTab = 'login') {
  const normalizedTab = defaultTab === 'register' ? 'register' : 'login';
  switchLoginTab(normalizedTab);
  document.getElementById('login-modal').classList.remove('hidden');
}

function closeLoginModal() {
  document.getElementById('login-modal').classList.add('hidden');
}

function switchLoginTab(tab) {
  const tabLogin = document.getElementById('login-tab-login');
  const tabRegister = document.getElementById('login-tab-register');
  const panelLogin = document.getElementById('login-panel-login');
  const panelRegister = document.getElementById('login-panel-register');
  if (!tabLogin || !tabRegister || !panelLogin || !panelRegister) return;

  if (tab === 'register') {
    tabRegister.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-ems-navy shadow-sm cursor-pointer';
    tabLogin.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all text-ems-muted hover:text-ems-graphite cursor-pointer';
    panelRegister.classList.remove('hidden');
    panelLogin.classList.add('hidden');
  } else {
    tabLogin.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-ems-navy shadow-sm cursor-pointer';
    tabRegister.className = 'py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all text-ems-muted hover:text-ems-graphite cursor-pointer';
    panelLogin.classList.remove('hidden');
    panelRegister.classList.add('hidden');
  }
}

function prefillBookingInputsFromUser(user) {
  if (!user || user.role !== 'student') return;
  const nameEl = document.getElementById('student-name');
  const emailEl = document.getElementById('student-email');
  const phoneEl = document.getElementById('student-phone');
  if (nameEl && !nameEl.value.trim() && user.name) nameEl.value = user.name;
  if (emailEl && !emailEl.value.trim() && user.email) emailEl.value = user.email;
  if (phoneEl && !phoneEl.value.trim() && user.phone) phoneEl.value = user.phone;
}

function completeUserSession(user, message) {
  state.currentUser = user;
  try {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
  } catch (e) {
    // Ignora erro de storage
  }
  applyLoggedUserUI();
  prefillBookingInputsFromUser(user);
  closeLoginModal();
  switchMainTab(user.role === 'student' ? 'minhas-aulas' : 'mapa');
  showToast(message);
}

function restoreSavedUserSession() {
  try {
    const raw = localStorage.getItem(USER_SESSION_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.email && saved.role) {
      state.currentUser = saved;
      applyLoggedUserUI();
      prefillBookingInputsFromUser(saved);
    }
  } catch (e) {
    // Ignora sessão inválida
  }
}

function applyLoggedUserUI() {
  const loginBtn = document.getElementById('btn-header-login');
  const userPill = document.getElementById('logged-user-pill');
  const tabMinhasAulas = document.getElementById('nav-tab-minhas-aulas');
  const tabMapa = document.getElementById('nav-tab-mapa');
  const tabAdminProfs = document.getElementById('nav-tab-admin-professores');

  if (!state.currentUser) {
    loginBtn.classList.remove('hidden');
    userPill.classList.add('hidden');
    userPill.classList.remove('flex');
    tabMinhasAulas.classList.add('hidden');
    tabMapa.classList.add('hidden');
    if (tabAdminProfs) tabAdminProfs.classList.add('hidden');
    renderSpaceGallery();
    renderProfessorsCatalog();
    return;
  }

  loginBtn.classList.add('hidden');
  userPill.classList.remove('hidden');
  userPill.classList.add('flex');
  document.getElementById('logged-user-name').textContent = state.currentUser.name;
  document.getElementById('logged-user-role').textContent =
    state.currentUser.role === 'student'
      ? 'Aluno'
      : state.currentUser.role === 'admin'
        ? 'Administração'
        : 'Professor';

  if (state.currentUser.role === 'student') {
    tabMinhasAulas.classList.remove('hidden');
    tabMinhasAulas.classList.add('inline-flex');
    tabMapa.classList.add('hidden');
  } else {
    tabMapa.classList.remove('hidden');
    tabMapa.classList.add('inline-flex');
    tabMinhasAulas.classList.add('hidden');
  }

  if (tabAdminProfs) {
    if (state.currentUser.role === 'admin') {
      tabAdminProfs.classList.remove('hidden');
      tabAdminProfs.classList.add('inline-flex');
    } else {
      tabAdminProfs.classList.add('hidden');
      tabAdminProfs.classList.remove('inline-flex');
    }
  }

  updatePendingBadges();
  renderSpaceGallery();
  renderProfessorsCatalog();
}

function updatePendingBadges() {
  const pendingCount = rescheduleRequests.filter(r => r.status === 'Pendente').length;
  const adminBadge = document.getElementById('badge-pending-admin');
  if (adminBadge) {
    adminBadge.textContent = pendingCount;
    adminBadge.classList.toggle('hidden', pendingCount === 0);
  }
}

async function submitAccountLogin() {
  const identifier = (document.getElementById('login-identifier').value || '').trim();
  const password = document.getElementById('login-password').value || '';
  const errEl = document.getElementById('err-login');
  const btn = document.getElementById('btn-submit-login');
  const showLoginErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
    showToast(msg, 'error');
  };
  if (errEl) errEl.classList.add('hidden');

  if (!identifier || !password) {
    showLoginErr('Informe seu e-mail/WhatsApp e senha.');
    return;
  }

  if (btn) btn.disabled = true;
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showLoginErr(data.error || 'E-mail/telefone ou senha incorretos.');
      return;
    }
    completeUserSession(data.user, `Bem-vindo(a), ${data.user.name}!`);
  } catch (err) {
    showLoginErr('Não foi possível conectar ao servidor de autenticação.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function quickTestLogin(identifier, password) {
  document.getElementById('login-identifier').value = identifier;
  document.getElementById('login-password').value = password;
  submitAccountLogin();
}

async function submitAccountRegister() {
  const name = (document.getElementById('register-name').value || '').trim();
  const email = (document.getElementById('register-email').value || '').trim();
  const phone = (document.getElementById('register-phone').value || '').trim();
  const password = document.getElementById('register-password').value || '';
  const confirm = document.getElementById('register-password-confirm').value || '';
  const errEl = document.getElementById('err-register');
  const btn = document.getElementById('btn-submit-register');
  const showRegErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
    showToast(msg, 'error');
  };
  if (errEl) errEl.classList.add('hidden');

  if (name.length < 2) {
    showRegErr('Informe seu nome completo.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showRegErr('Informe um e-mail válido.');
    return;
  }
  if (password.length < 4) {
    showRegErr('A senha deve ter no mínimo 4 caracteres.');
    return;
  }
  if (password !== confirm) {
    showRegErr('As senhas não coincidem.');
    return;
  }

  if (btn) btn.disabled = true;
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showRegErr(data.error || 'Erro ao criar conta.');
      return;
    }
    document.getElementById('register-password').value = '';
    document.getElementById('register-password-confirm').value = '';
    completeUserSession(data.user, `Conta de aluno criada com sucesso! Bem-vindo(a), ${data.user.name}.`);
  } catch (err) {
    showRegErr('Não foi possível conectar ao servidor para criar a conta.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function renderAdminProfessorsPanel() {
  const listEl = document.getElementById('admin-professors-list');
  const countEl = document.getElementById('admin-professors-count');
  if (!listEl || !state.currentUser || state.currentUser.role !== 'admin') return;

  try {
    if (window.location.protocol !== 'file:') {
      const res = await fetch('/api/admin/professors', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        syncCustomProfessorsFromServer(data.professors);
      }
    }
  } catch (e) {
    // Usa cache em memória caso offline
  }

  if (countEl) {
    countEl.textContent = `${serverProfessorUsers.length} ${serverProfessorUsers.length === 1 ? 'conta' : 'contas'}`;
  }

  if (serverProfessorUsers.length === 0) {
    listEl.innerHTML = `
      <div class="col-span-full rounded-2xl border border-dashed border-ems-border p-6 text-center text-xs text-ems-muted">
        Nenhuma conta de professor cadastrada ainda.
      </div>
    `;
    return;
  }

  listEl.innerHTML = serverProfessorUsers.map(prof => {
    const matchedProf = PROFESSORES.find(
      p => p.id === prof.id || (p.nome || '').trim().toLowerCase() === (prof.name || '').trim().toLowerCase()
    );
    const targetProfId = matchedProf ? matchedProf.id : prof.id;
    return `
    <div class="rounded-2xl border border-ems-border bg-white p-4 flex flex-col justify-between gap-3">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="font-display font-bold text-sm text-ems-graphite truncate">${escapeHtml(prof.name)}</p>
          <p class="text-xs text-ems-muted truncate">${escapeHtml(prof.email)}</p>
          ${prof.phone ? `<p class="text-[11px] text-ems-muted mt-0.5">${escapeHtml(prof.phone)}</p>` : ''}
        </div>
        <span class="flex-shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-ems-goldLight text-ems-navy">
          Professor
        </span>
      </div>
      <div class="pt-2 border-t border-ems-border flex justify-end">
        <button type="button" onclick="openEditProfessorModal('${String(targetProfId).replace(/'/g, "\\'")}')"
          aria-label="Editar professor ${String(prof.name || '').replace(/"/g, '&quot;')}"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-ems-navy bg-ems-bg hover:bg-ems-navy hover:text-white border border-ems-border hover:border-ems-navy px-3 py-1.5 rounded-lg transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-ems-navy">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
          </svg>
          Editar
        </button>
      </div>
    </div>
  `;
  }).join('');
}

async function submitAdminCreateProfessor() {
  if (!state.currentUser || state.currentUser.role !== 'admin') {
    showToast('Apenas administradores podem criar contas de professor.', 'error');
    return;
  }

  const name = (document.getElementById('admin-prof-name').value || '').trim();
  const email = (document.getElementById('admin-prof-email').value || '').trim();
  const phone = (document.getElementById('admin-prof-phone').value || '').trim();
  const password = document.getElementById('admin-prof-password').value || '';
  const confirm = document.getElementById('admin-prof-password-confirm').value || '';

  if (name.length < 2) {
    showToast('Informe o nome completo do professor.', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Informe um e-mail válido.', 'error');
    return;
  }
  if (password.length < 4) {
    showToast('A senha deve ter no mínimo 4 caracteres.', 'error');
    return;
  }
  if (password !== confirm) {
    showToast('As senhas não coincidem.', 'error');
    return;
  }

  try {
    const res = await fetch('/api/admin/professors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        adminUserId: state.currentUser.id,
        name,
        email,
        phone,
        password
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao criar conta de professor.', 'error');
      return;
    }

    document.getElementById('admin-prof-name').value = '';
    document.getElementById('admin-prof-email').value = '';
    document.getElementById('admin-prof-phone').value = '';
    document.getElementById('admin-prof-password').value = '';
    document.getElementById('admin-prof-password-confirm').value = '';

    syncCustomProfessorsFromServer([...serverProfessorUsers, data.user]);
    renderAdminProfessorsPanel();
    renderProfessorsCatalog();
    renderBookingProfessors();
    showToast(`Conta de professor criada para ${data.user.name}!`);
  } catch (err) {
    showToast('Não foi possível conectar ao servidor para criar o professor.', 'error');
  }
}

function logoutUser() {
  state.currentUser = null;
  try {
    localStorage.removeItem(USER_SESSION_KEY);
  } catch (e) {
    // Ignora erro de storage
  }
  if (window.location.protocol !== 'file:') {
    fetch('/api/auth/logout', { method: 'POST' }).catch(() => { });
  }
  applyLoggedUserUI();
  switchMainTab('inicio');
  showToast('Sessão encerrada.');
}

// Portal do Aluno: Lista reservas e solicitações de remarcação pendentes
function renderStudentPortal() {
  const list = document.getElementById('student-bookings-list');
  if (!list || !state.currentUser) return;

  const emailNorm = (state.currentUser.email || state.currentUser.identifier || '').toLowerCase();
  const nameNorm = (state.currentUser.name || '').toLowerCase();
  const phoneDigits = (state.currentUser.phone || state.currentUser.identifier || '').replace(/\D/g, '');

  const myBookings = liveBookings.filter(b =>
    (emailNorm && b.studentEmail && b.studentEmail.toLowerCase() === emailNorm) ||
    (nameNorm && b.studentName && b.studentName.toLowerCase().includes(nameNorm)) ||
    (phoneDigits.length >= 6 && b.studentPhone && b.studentPhone.replace(/\D/g, '').includes(phoneDigits))
  );

  if (myBookings.length === 0) {
    list.innerHTML = `
      <div class="bg-white rounded-3xl border border-ems-border p-8 text-center space-y-3">
        <p class="text-sm text-ems-muted">Nenhuma aula ou locação localizada para <strong>${state.currentUser.name}</strong>.</p>
        <button type="button" onclick="switchMainTab('inicio'); scrollToBooking();" class="bg-ems-navy text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer">
          Fazer Primeira Reserva
        </button>
      </div>
    `;
    return;
  }

  list.innerHTML = myBookings.map(b => {
    const dayObj = state.dates.find(d => d.dateKey === b.dateKey);
    const dateDisplay = dayObj ? `${dayObj.dayName}, ${dayObj.fullFormatted}` : b.dateKey;
    const pendingReq = rescheduleRequests.find(r => r.bookingId === b.id && r.status === 'Pendente');
    const lastRejected = !pendingReq
      ? [...rescheduleRequests].reverse().find(r => r.bookingId === b.id && r.status === 'Recusada')
      : null;
    const policyCheck = canStudentRescheduleBooking(b);

    const typeTitle = b.type === 'individual' ? 'Aula Individual' : b.type === 'dupla' ? 'Aula em Dupla' : 'Locação Avulsa';

    return `
      <div class="bg-white rounded-3xl border border-ems-border p-6 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold text-ems-navy bg-ems-bg px-2.5 py-0.5 rounded-md border border-ems-border">${b.id}</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              ${b.status}
            </span>
            ${pendingReq
        ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                    ⏳ Remarcação Pendente (${pendingReq.newDateFormatted} às ${pendingReq.newTime})
                  </span>`
        : !policyCheck.allowed
          ? `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ems-terracottaLight text-ems-terracotta border border-ems-terracotta/30">
                    Prazo &lt; 12h (Fora do prazo de remarcação)
                  </span>`
          : ''
      }
          </div>

          <h3 class="font-display font-bold text-lg text-ems-graphite">
            ${typeTitle} • ${b.durationMinutes || 45} min
          </h3>

          <p class="text-xs sm:text-sm text-ems-muted">
            Data atual: <strong class="text-ems-graphite">${dateDisplay} às ${b.time}</strong>
            ${b.professor ? ` • Prof. <strong class="text-ems-navy">${b.professor}</strong>` : ''}
          </p>

          ${lastRejected
        ? `<p class="text-xs text-ems-terracotta">Última solicitação (${lastRejected.newDateFormatted} às ${lastRejected.newTime}) não pôde ser aprovada pela recepção.</p>`
        : ''
      }
        </div>

        <div class="flex items-center gap-2 self-start md:self-center">
          ${pendingReq
        ? `<span class="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl">
                  Aguardando confirmação do Admin
                </span>`
        : `<button type="button" onclick="openRescheduleModal('${b.id}')" class="${policyCheck.allowed
          ? 'bg-ems-navy hover:bg-ems-navyDark text-white'
          : 'bg-gray-100 hover:bg-ems-terracottaLight text-ems-muted hover:text-ems-terracotta border border-ems-border'
        } text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer">
                  Solicitar Remarcação
                </button>`
      }
        </div>
      </div>
    `;
  }).join('');
}

// Modal de Solicitação de Remarcação pelo Aluno
function openRescheduleModal(bookingId) {
  const booking = liveBookings.find(b => b.id === bookingId);
  if (!booking) return;

  // Bloqueia tentativa se não cumprir a norma de 12 horas de antecedência
  const policyCheck = canStudentRescheduleBooking(booking);
  if (!policyCheck.allowed) {
    showToast(
      'Não é possível remarcar por não estar cumprindo com as normas da academia (antecedência mínima de 12h antes da aula).',
      'error'
    );
    return;
  }

  state.reschedulingBookingId = bookingId;
  state.rescheduleSelectedTime = '';

  const dayObj = state.dates.find(d => d.dateKey === booking.dateKey);
  document.getElementById('reschedule-current-info').textContent =
    `Reserva ${booking.id}: ${dayObj ? dayObj.fullFormatted : booking.dateKey} às ${booking.time}${booking.professor ? ` • Prof. ${booking.professor}` : ''}`;

  const dateSelect = document.getElementById('reschedule-date-select');
  dateSelect.innerHTML = state.dates.map(d =>
    `<option value="${d.dateKey}">${d.dayName}, ${d.fullFormatted}</option>`
  ).join('');

  document.getElementById('reschedule-note').value = '';
  renderRescheduleSlots();
  document.getElementById('reschedule-modal').classList.remove('hidden');
}

function closeRescheduleModal() {
  document.getElementById('reschedule-modal').classList.add('hidden');
}

function renderRescheduleSlots() {
  const booking = liveBookings.find(b => b.id === state.reschedulingBookingId);
  const dateKey = document.getElementById('reschedule-date-select').value;
  const dayObj = state.dates.find(d => d.dateKey === dateKey);
  const grid = document.getElementById('reschedule-slots-grid');
  if (!booking || !dayObj || !grid) return;

  const dur = booking.durationMinutes || 45;
  const validSlots = getValidSlotsForDay(dayObj, dur);

  // Filtra apenas horários com quadra livre E professor previamente disponível
  const eligibleSlots = validSlots.filter(slot => {
    if (booking.dateKey === dateKey && booking.time === slot) return false;
    const hasCourt = getFreeCourtsForSlot(dateKey, slot, dur, booking.id).length > 0;
    if (!hasCourt) return false;
    if (booking.professor) {
      return isProfessorAvailableAtSlot(booking.professor, dateKey, slot, dur, booking.id);
    }
    return true;
  });

  if (eligibleSlots.length === 0) {
    state.rescheduleSelectedTime = '';
    grid.innerHTML = `<p class="col-span-full text-xs text-ems-muted py-3">Nenhum horário disponível com quadra e professor livres nesta data.</p>`;
    return;
  }

  if (!eligibleSlots.includes(state.rescheduleSelectedTime)) {
    state.rescheduleSelectedTime = eligibleSlots[0];
  }

  grid.innerHTML = eligibleSlots.map(slot => {
    const active = state.rescheduleSelectedTime === slot;
    return `
      <button type="button" onclick="selectRescheduleSlot('${slot}')"
        class="py-2 px-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${active
        ? 'bg-ems-navy border-ems-navy text-white'
        : 'bg-ems-bg border-ems-border text-ems-graphite hover:border-ems-navy'
      }">
        ${slot}
      </button>
    `;
  }).join('');
}

function selectRescheduleSlot(slot) {
  state.rescheduleSelectedTime = slot;
  renderRescheduleSlots();
}

function submitRescheduleRequest() {
  const booking = liveBookings.find(b => b.id === state.reschedulingBookingId);
  const newDateKey = document.getElementById('reschedule-date-select').value;
  const newTime = state.rescheduleSelectedTime;
  const note = document.getElementById('reschedule-note').value.trim();

  if (!booking || !newDateKey || !newTime) {
    showToast('Selecione uma data e um horário disponível.', 'error');
    return;
  }

  const policyCheck = canStudentRescheduleBooking(booking);
  if (!policyCheck.allowed) {
    closeRescheduleModal();
    showToast(
      'Não é possível remarcar por não estar cumprindo com as normas da academia (antecedência mínima de 12h antes da aula).',
      'error'
    );
    return;
  }

  const oldDay = state.dates.find(d => d.dateKey === booking.dateKey);
  const newDay = state.dates.find(d => d.dateKey === newDateKey);

  rescheduleRequests.push({
    id: 'REQ-' + Math.floor(1000 + Math.random() * 9000),
    bookingId: booking.id,
    studentName: booking.studentName,
    professor: booking.professor,
    durationMinutes: booking.durationMinutes || 45,
    oldDateFormatted: oldDay ? oldDay.fullFormatted : booking.dateKey,
    oldTime: booking.time,
    newDateKey,
    newDateFormatted: newDay ? `${newDay.dayName}, ${newDay.fullFormatted}` : newDateKey,
    newTime,
    note,
    status: 'Pendente'
  });

  persistState();
  updatePendingBadges();
  closeRescheduleModal();
  renderStudentPortal();
  showToast('Solicitação enviada! Aguardando confirmação do administrador.');
}

// =========================================================================
// 11. CONTROLE DE MAPA (ADMIN & PROFESSORES — BLOCOS DE 30 MIN)
// =========================================================================
function renderAdminMapPanel() {
  const badge = document.getElementById('map-logged-badge');
  const isProf = state.currentUser && state.currentUser.role === 'professor';
  const isAdmin = isAdminUser();
  const newSlotBtn = document.getElementById('btn-map-new-slot');
  const finJumpBtn = document.getElementById('btn-map-scroll-finance');

  if (badge && state.currentUser) {
    badge.textContent = `Logado como: ${state.currentUser.name}`;
  }

  if (newSlotBtn) {
    newSlotBtn.textContent = isProf ? '+ Lançar Minha Aula' : '+ Lançar Horário / Mensalista';
  }

  if (finJumpBtn) {
    finJumpBtn.classList.toggle('hidden', !isAdmin);
  }

  renderPendingRescheduleRequests();
  renderMapDateSelector();
  renderMapMatrix();
  renderAdminFinanceSection();
  populateProfessorBlockSelector();
  renderProfessorBlocksGrid();
}

function renderPendingRescheduleRequests() {
  const panel = document.getElementById('admin-reschedule-panel');
  const list = document.getElementById('admin-reschedule-list');
  const countEl = document.getElementById('pending-req-count');
  if (!panel || !list) return;

  // Somente o Admin visualiza e aprova solicitações de remarcação
  if (!state.currentUser || state.currentUser.role !== 'admin') {
    panel.classList.add('hidden');
    return;
  }

  const pending = rescheduleRequests.filter(r => r.status === 'Pendente');
  countEl.textContent = pending.length;
  panel.classList.toggle('hidden', pending.length === 0);

  if (pending.length === 0) return;

  list.innerHTML = pending.map(req => `
    <div class="bg-white rounded-2xl border border-amber-300 p-4 flex flex-col justify-between gap-3 shadow-sm">
      <div class="space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="font-display font-bold text-sm text-ems-graphite">${req.studentName}</span>
          <span class="font-mono text-[11px] font-bold text-ems-navy">${req.bookingId}</span>
        </div>
        <p class="text-xs text-ems-muted">
          De: <span class="line-through">${req.oldDateFormatted} às ${req.oldTime}</span>
        </p>
        <p class="text-xs font-bold text-ems-navy">
          Para: ${req.newDateFormatted} às ${req.newTime}${req.professor ? ` • Prof. ${req.professor}` : ''}
        </p>
        ${req.note ? `<p class="text-[11px] text-ems-muted italic">"${req.note}"</p>` : ''}
      </div>
      <div class="flex items-center gap-2 pt-1">
        <button type="button" onclick="handleRescheduleDecision('${req.id}', true)" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-3 rounded-xl cursor-pointer">
          Aceitar Remarcação
        </button>
        <button type="button" onclick="handleRescheduleDecision('${req.id}', false)" class="flex-1 bg-white hover:bg-red-50 text-ems-terracotta border border-ems-terracotta/40 text-xs font-semibold py-2 px-3 rounded-xl cursor-pointer">
          Recusar
        </button>
      </div>
    </div>
  `).join('');
}

function handleRescheduleDecision(reqId, approve) {
  const req = rescheduleRequests.find(r => r.id === reqId);
  if (!req) return;

  if (approve) {
    const booking = liveBookings.find(b => b.id === req.bookingId);
    if (booking) {
      const freeCourts = getFreeCourtsForSlot(req.newDateKey, req.newTime, booking.durationMinutes || 45, booking.id);
      if (freeCourts.length === 0) {
        showToast('Não há mais quadra livre neste horário para aprovar.', 'error');
        return;
      }
      booking.dateKey = req.newDateKey;
      booking.time = req.newTime;
      booking.courtId = freeCourts[0].id;
    }
    req.status = 'Aprovada';
    showToast('Remarcação aceita e atualizada no mapa!');
  } else {
    req.status = 'Recusada';
    showToast('Solicitação de remarcação recusada.');
  }

  persistState().then(() => {
    if (isAdminUser()) refreshAdminFinancialReport();
  });
  updatePendingBadges();
  renderAdminMapPanel();
  renderTimeSlots();
  renderBookingProfessors();
}

function renderMapDateSelector() {
  const container = document.getElementById('map-date-selector');
  if (!container) return;

  container.innerHTML = state.dates.map((item, idx) => {
    const active = idx === state.mapDateIndex;
    return `
      <button type="button" onclick="selectMapDate(${idx})"
        class="flex-shrink-0 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${active
        ? 'bg-ems-navy border-ems-navy text-white'
        : 'bg-ems-bg border-ems-border text-ems-graphite hover:border-ems-navy/40'
      }">
        ${item.dayName}, ${item.dayNumber}/${item.monthName}
      </button>
    `;
  }).join('');
}

function selectMapDate(idx) {
  state.mapDateIndex = idx;
  renderMapDateSelector();
  renderMapMatrix();
}

function renderMapMatrix() {
  const tbody = document.getElementById('map-matrix-body');
  const day = state.dates[state.mapDateIndex];
  const highlightBanner = document.getElementById('prof-map-highlight-banner');
  const highlightTitle = document.getElementById('prof-map-highlight-title');
  const highlightCount = document.getElementById('prof-map-day-count');
  if (!tbody || !day) return;

  const isProf = state.currentUser && state.currentUser.role === 'professor';
  const loggedProfName = isProf ? state.currentUser.name : '';

  if (highlightBanner) {
    highlightBanner.classList.toggle('hidden', !isProf);
    if (isProf) {
      const myDayBookings = liveBookings.filter(
        b => b.dateKey === day.dateKey && b.professor === loggedProfName
      );
      if (highlightTitle) {
        highlightTitle.textContent = `Grade de ${loggedProfName} — Suas aulas em destaque`;
      }
      if (highlightCount) {
        highlightCount.textContent = `${myDayBookings.length} ${myDayBookings.length === 1 ? 'aula' : 'aulas'} neste dia`;
      }
    }
  }

  const slots = getValidSlotsForDay(day, 30);

  tbody.innerHTML = slots.map(slot => {
    const cells = COURTS.map(court => {
      // Procura reserva que começa neste slot ou continua de um slot anterior (45m/60m)
      const booking = liveBookings.find(b => {
        if (b.dateKey !== day.dateKey || b.courtId !== court.id) return false;
        const covered = getCoveredSlots30(b.time, b.durationMinutes || 45);
        return covered.includes(slot);
      });

      if (!booking) {
        return `
          <td class="p-1.5">
            <button type="button" onclick="openSlotEditorModal(null, '${court.id}', '${slot}')"
              class="w-full py-2 px-2.5 rounded-xl bg-emerald-50/50 hover:bg-emerald-50 border border-dashed border-emerald-300/80 text-emerald-800 text-left transition-colors cursor-pointer">
              <span class="block text-[11px] font-semibold">+ Livre</span>
            </button>
          </td>
        `;
      }

      const isContinuation = booking.time !== slot;
      const isOwnClass = isProf && booking.professor === loggedProfName;
      const isLockedForProf = isProf && !isOwnClass;

      let cardStyle = '';
      if (isOwnClass) {
        // Destaque máximo para as aulas do professor logado
        cardStyle = 'bg-ems-navy text-white ring-2 ring-ems-gold border-l-4 border-l-ems-gold shadow-md';
      } else if (isLockedForProf) {
        // Grade de outro professor / locação / bloqueio da recepção (somente leitura para o professor)
        cardStyle =
          booking.type === 'bloqueio'
            ? 'bg-red-100/80 text-ems-terracotta border border-red-200 opacity-75'
            : booking.type === 'locacao'
              ? 'bg-amber-100/80 text-amber-950 border border-amber-200 opacity-75'
              : 'bg-slate-200/85 text-slate-700 border border-slate-300 opacity-75';
      } else {
        // Visão padrão do Admin (acesso total)
        cardStyle =
          booking.type === 'bloqueio'
            ? 'bg-ems-terracotta text-white'
            : booking.type === 'locacao'
              ? 'bg-ems-gold text-ems-graphite'
              : 'bg-ems-navy text-white';
      }

      return `
        <td class="p-1.5">
          <button type="button" onclick="openSlotEditorModal('${booking.id}')"
            class="w-full py-2 px-2.5 rounded-xl ${cardStyle} text-left transition-all ${isLockedForProf ? 'cursor-not-allowed' : 'hover:opacity-95 cursor-pointer'
        }">
            <div class="flex items-center justify-between gap-1">
              <span class="block font-bold text-[11px] truncate">
                ${isContinuation ? `↳ Continuação (${booking.studentName})` : booking.studentName}
              </span>
              ${isOwnClass && !isContinuation
          ? `<span class="flex-shrink-0 text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-ems-gold text-ems-navyDark">★ Sua aula</span>`
          : isLockedForProf && !isContinuation
            ? `<span class="flex-shrink-0 text-[10px]" title="Grade protegida">🔒</span>`
            : ''
        }
            </div>
            <span class="block text-[10px] opacity-90 truncate mt-0.5">
              ${booking.type === 'bloqueio'
          ? 'Bloqueio Quadra'
          : booking.type === 'locacao'
            ? `Locação • ${booking.durationMinutes || 60}m`
            : `Prof. ${booking.professor} • ${booking.durationMinutes || 45}m`
        }
            </span>
          </button>
        </td>
      `;
    }).join('');

    return `
      <tr>
        <td class="py-2 px-4 font-mono font-bold text-ems-navy sticky left-0 bg-white z-10 border-r border-ems-border">
          ${slot}
        </td>
        ${cells}
      </tr>
    `;
  }).join('');
}

function openSlotEditorModal(bookingId = null, defaultCourt = 'q1', defaultTime = '08:00') {
  const isProf = state.currentUser && state.currentUser.role === 'professor';
  const loggedProfName = isProf ? state.currentUser.name : '';

  // Professor não pode editar/alterar horários de outro professor, locações ou bloqueios de quadra
  if (bookingId && isProf) {
    const target = liveBookings.find(item => item.id === bookingId);
    if (target && target.professor !== loggedProfName) {
      showToast('Acesso restrito: você só pode editar horários da sua própria grade.', 'error');
      return;
    }
  }

  state.editingBookingId = bookingId;

  const timeSel = document.getElementById('editor-time');
  timeSel.innerHTML = TIME_SLOTS_30.map(t => `<option value="${t}">${t}</option>`).join('');

  const typeSel = document.getElementById('editor-type');
  if (isProf) {
    typeSel.innerHTML = `
      <option value="individual">Aula Individual</option>
      <option value="dupla">Aula em Dupla</option>
    `;
  } else {
    typeSel.innerHTML = `
      <option value="individual">Aula Individual</option>
      <option value="dupla">Aula em Dupla</option>
      <option value="locacao">Locação de Quadra</option>
      <option value="bloqueio">Bloqueio de Quadra</option>
    `;
  }

  const profSel = document.getElementById('editor-professor');
  if (isProf) {
    profSel.innerHTML = `<option value="${loggedProfName}">${loggedProfName}</option>`;
    profSel.value = loggedProfName;
    profSel.disabled = true;
  } else {
    profSel.innerHTML = PROFESSORES.map(p => `<option value="${p.nome}">${p.nome}</option>`).join('');
    profSel.disabled = false;
  }

  const delBtn = document.getElementById('btn-editor-delete');
  const titleEl = document.getElementById('slot-editor-title');
  const priceInput = document.getElementById('editor-price');

  if (bookingId) {
    const b = liveBookings.find(item => item.id === bookingId);
    if (!b) return;
    titleEl.textContent = isProf ? `Editar Minha Aula (${b.id})` : `Editar Reserva (${b.id})`;
    document.getElementById('editor-court').value = b.courtId;
    timeSel.value = b.time;
    typeSel.value = b.type;
    document.getElementById('editor-duration').value = String(b.durationMinutes || 45);
    profSel.value = isProf ? loggedProfName : (b.professor || PROFESSORES[0].nome);
    document.getElementById('editor-student').value = b.studentName;
    if (priceInput) {
      priceInput.value = Number(b.totalPrice) > 0 ? Number(b.totalPrice).toFixed(2) : '';
    }
    delBtn.classList.remove('hidden');
  } else {
    titleEl.textContent = isProf ? `Lançar Aula — ${loggedProfName}` : 'Novo Lançamento no Mapa';
    document.getElementById('editor-court').value = defaultCourt;
    timeSel.value = defaultTime;
    typeSel.value = 'individual';
    document.getElementById('editor-duration').value = '45';
    profSel.value = isProf ? loggedProfName : PROFESSORES[0].nome;
    document.getElementById('editor-student').value = '';
    if (priceInput) {
      priceInput.value = '';
    }
    delBtn.classList.add('hidden');
  }

  toggleEditorProfessorField();
  document.getElementById('slot-editor-modal').classList.remove('hidden');
}

function closeSlotEditorModal() {
  document.getElementById('slot-editor-modal').classList.add('hidden');
}

function toggleEditorProfessorField() {
  const type = document.getElementById('editor-type').value;
  const wrap = document.getElementById('editor-prof-wrapper');
  const priceWrap = document.getElementById('editor-price-wrapper');
  wrap.classList.toggle('hidden', type === 'locacao' || type === 'bloqueio');
  if (priceWrap) {
    priceWrap.classList.toggle('hidden', type === 'bloqueio');
  }
}

function saveSlotFromEditor() {
  const isProf = state.currentUser && state.currentUser.role === 'professor';
  const loggedProfName = isProf ? state.currentUser.name : '';
  const day = state.dates[state.mapDateIndex];
  const courtId = document.getElementById('editor-court').value;
  const time = document.getElementById('editor-time').value;
  let type = document.getElementById('editor-type').value;

  if (isProf && type !== 'individual' && type !== 'dupla') {
    type = 'individual';
  }

  const durationMinutes = Number(document.getElementById('editor-duration').value);
  const professor = isProf
    ? loggedProfName
    : (type === 'locacao' || type === 'bloqueio')
      ? ''
      : document.getElementById('editor-professor').value;
  const studentName = document.getElementById('editor-student').value.trim() ||
    (type === 'bloqueio' ? 'Manutenção / Bloqueio Interno' : 'Aluno Recepção');

  const priceEl = document.getElementById('editor-price');
  const rawPrice = priceEl ? String(priceEl.value || '').replace(',', '.').trim() : '';
  const parsedPrice =
    type === 'bloqueio' || rawPrice === ''
      ? 0
      : Math.max(0, Math.round((Number(rawPrice) || 0) * 100) / 100);

  const newCoveredSlots = getCoveredSlots30(time, durationMinutes);
  const courtConflict = liveBookings.find(item =>
    item.id !== state.editingBookingId &&
    item.dateKey === day.dateKey &&
    item.courtId === courtId &&
    getCoveredSlots30(item.time, item.durationMinutes || 45).some(s => newCoveredSlots.includes(s))
  );
  if (courtConflict) {
    showToast(`Conflito de horário: esta quadra já está ocupada às ${courtConflict.time} (${courtConflict.studentName}).`, 'error');
    return;
  }
  if (professor) {
    const profConflict = liveBookings.find(item =>
      item.id !== state.editingBookingId &&
      item.dateKey === day.dateKey &&
      item.professor === professor &&
      getCoveredSlots30(item.time, item.durationMinutes || 45).some(s => newCoveredSlots.includes(s))
    );
    if (profConflict) {
      showToast(`Conflito de professor: ${professor} já tem aula às ${profConflict.time} (${profConflict.studentName}).`, 'error');
      return;
    }
  }

  if (state.editingBookingId) {
    const b = liveBookings.find(item => item.id === state.editingBookingId);
    if (b) {
      if (isProf && b.professor !== loggedProfName) {
        showToast('Você não tem permissão para alterar horários de outro professor.', 'error');
        return;
      }
      b.courtId = courtId;
      b.time = time;
      b.type = type;
      b.durationMinutes = durationMinutes;
      b.professor = professor;
      b.studentName = studentName;
      b.totalPrice = parsedPrice;
    }
  } else {
    liveBookings.push({
      id: 'EMS-' + Math.floor(1000 + Math.random() * 9000),
      dateKey: day.dateKey,
      time,
      durationMinutes,
      courtId,
      type,
      frequencyLabel: isProf ? 'Professor' : 'Recepção',
      planLabel: '',
      professor,
      studentName,
      studentEmail: '',
      studentPhone: '',
      totalPrice: parsedPrice,
      status: 'Confirmado'
    });
  }

  persistState().then(() => {
    if (isAdminUser()) refreshAdminFinancialReport();
  });
  closeSlotEditorModal();
  renderMapMatrix();
  renderTimeSlots();
  renderBookingProfessors();
  showToast('Mapa atualizado e sincronizado!');
}

const saveSlotEditor = saveSlotFromEditor;

function deleteSlotFromEditor() {
  if (!state.editingBookingId) return;
  const isProf = state.currentUser && state.currentUser.role === 'professor';
  const target = liveBookings.find(b => b.id === state.editingBookingId);
  if (isProf && target && target.professor !== state.currentUser.name) {
    showToast('Você não tem permissão para remover horários de outro professor.', 'error');
    return;
  }
  liveBookings = liveBookings.filter(b => b.id !== state.editingBookingId);
  persistState().then(() => {
    if (isAdminUser()) refreshAdminFinancialReport();
  });
  closeSlotEditorModal();
  renderMapMatrix();
  renderTimeSlots();
  renderBookingProfessors();
  showToast('Horário liberado no mapa.');
}

// =========================================================================
// 11-B. MÓDULO FINANCEIRO & EXPORTAÇÃO (EXCLUSIVO ADMIN)
// =========================================================================
function getAdminAuthHeaders() {
  if (state.currentUser && state.currentUser.token) {
    return { Authorization: `Bearer ${state.currentUser.token}` };
  }
  return {};
}

function scrollToAdminFinance() {
  const el = document.getElementById('admin-finance-panel');
  if (el && !el.classList.contains('hidden')) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

function toIsoDateKeyLocal(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateBadgePtBr(isoStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoStr || ''));
  return m ? `${m[3]}/${m[2]}/${m[1]}` : isoStr;
}

function formatHoursPtBr(hours) {
  return Number(hours || 0).toFixed(2).replace('.', ',');
}

function updateFinancePresetButtons(activePreset) {
  const presets = ['today', 'mapdate', 'month', '30days', 'all'];
  presets.forEach((key) => {
    const btn = document.getElementById(`fin-preset-${key}`);
    if (!btn) return;
    if (key === activePreset) {
      btn.className = 'px-3 py-1.5 rounded-xl border border-ems-navy bg-ems-navy text-white text-xs font-semibold transition-all cursor-pointer';
    } else {
      btn.className = 'px-3 py-1.5 rounded-xl border border-ems-border bg-ems-bg hover:border-ems-navy text-xs font-semibold text-ems-graphite transition-all cursor-pointer';
    }
  });
}

function setFinanceDatePreset(preset) {
  const singleEl = document.getElementById('fin-single-date');
  const profDateEl = document.getElementById('fin-prof-date');
  const startEl = document.getElementById('fin-start-date');
  const endEl = document.getElementById('fin-end-date');
  if (!startEl || !endEl) return;

  const now = new Date();
  if (preset === 'today') {
    const todayStr = toIsoDateKeyLocal(now);
    if (singleEl) singleEl.value = todayStr;
    if (profDateEl) profDateEl.value = todayStr;
    startEl.value = todayStr;
    endEl.value = todayStr;
  } else if (preset === 'mapdate') {
    const mapDay = state.dates && state.dates[state.mapDateIndex];
    const mapStr = mapDay && mapDay.dateKey ? mapDay.dateKey : toIsoDateKeyLocal(now);
    if (singleEl) singleEl.value = mapStr;
    if (profDateEl) profDateEl.value = mapStr;
    startEl.value = mapStr;
    endEl.value = mapStr;
  } else if (preset === 'month') {
    const first = new Date(now.getFullYear(), now.getMonth(), 1);
    const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    if (singleEl) singleEl.value = '';
    if (profDateEl) profDateEl.value = '';
    startEl.value = toIsoDateKeyLocal(first);
    endEl.value = toIsoDateKeyLocal(last);
  } else if (preset === '30days') {
    const past = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29);
    if (singleEl) singleEl.value = '';
    if (profDateEl) profDateEl.value = '';
    startEl.value = toIsoDateKeyLocal(past);
    endEl.value = toIsoDateKeyLocal(now);
  } else {
    if (singleEl) singleEl.value = '';
    if (profDateEl) profDateEl.value = '';
    startEl.value = '';
    endEl.value = '';
  }

  updateFinancePresetButtons(preset);
  refreshAdminFinancialReport();
}

function onFinanceSingleDateChange() {
  const singleEl = document.getElementById('fin-single-date');
  const profDateEl = document.getElementById('fin-prof-date');
  const startEl = document.getElementById('fin-start-date');
  const endEl = document.getElementById('fin-end-date');
  const val = (singleEl?.value || '').trim();

  if (profDateEl) profDateEl.value = val;
  if (startEl) startEl.value = val;
  if (endEl) endEl.value = val;

  updateFinancePresetButtons(val ? '' : 'all');
  refreshAdminFinancialReport();
}

function onProfessorExportDateChange() {
  const profDateEl = document.getElementById('fin-prof-date');
  const singleEl = document.getElementById('fin-single-date');
  const startEl = document.getElementById('fin-start-date');
  const endEl = document.getElementById('fin-end-date');
  const val = (profDateEl?.value || '').trim();

  if (singleEl) singleEl.value = val;
  if (startEl) startEl.value = val;
  if (endEl) endEl.value = val;

  updateFinancePresetButtons(val ? '' : 'all');
  refreshAdminFinancialReport();
}

function onFinanceCustomDateChange() {
  const singleEl = document.getElementById('fin-single-date');
  const profDateEl = document.getElementById('fin-prof-date');
  const startEl = document.getElementById('fin-start-date');
  const endEl = document.getElementById('fin-end-date');
  const sVal = (startEl?.value || '').trim();
  const eVal = (endEl?.value || '').trim();

  const exactSingle = sVal && sVal === eVal ? sVal : '';
  if (singleEl) singleEl.value = exactSingle;
  if (profDateEl) profDateEl.value = exactSingle;

  const isAll = !sVal && !eVal;
  updateFinancePresetButtons(isAll ? 'all' : '');
  refreshAdminFinancialReport();
}

function buildFinanceDateQueryParams() {
  const singleVal = (document.getElementById('fin-single-date')?.value || '').trim();
  const profVal = (document.getElementById('fin-prof-date')?.value || '').trim();
  let startDate = (document.getElementById('fin-start-date')?.value || '').trim();
  let endDate = (document.getElementById('fin-end-date')?.value || '').trim();

  if (!startDate && !endDate && (singleVal || profVal)) {
    const chosen = profVal || singleVal;
    startDate = chosen;
    endDate = chosen;
  }

  const qs = new URLSearchParams();
  // Envia sempre start e end (além de date quando for 1 dia) para garantir
  // filtragem tanto na planilha geral quanto na exportação individual de professores
  if (startDate) qs.set('start', startDate);
  if (endDate) qs.set('end', endDate);
  if (startDate && endDate && startDate === endDate) {
    qs.set('date', startDate);
  }

  let humanLabel = 'Todo o período';
  if (startDate && endDate && startDate === endDate) {
    humanLabel = `Dia ${formatDateBadgePtBr(startDate)}`;
  } else if (startDate && endDate) {
    humanLabel = `${formatDateBadgePtBr(startDate)} até ${formatDateBadgePtBr(endDate)}`;
  } else if (startDate) {
    humanLabel = `A partir de ${formatDateBadgePtBr(startDate)}`;
  } else if (endDate) {
    humanLabel = `Até ${formatDateBadgePtBr(endDate)}`;
  }

  return { startDate, endDate, qs, humanLabel };
}

function populateFinanceProfessorSelect(reportProfessors = []) {
  const sel = document.getElementById('fin-professor-select');
  if (!sel) return;
  const currentVal = sel.value;

  const names = [];
  const seen = new Set();
  const addName = (n) => {
    const clean = String(n || '').trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      names.push(clean);
    }
  };

  reportProfessors.forEach((p) => addName(p.professor));
  PROFESSORES.forEach((p) => addName(p.nome));

  sel.innerHTML = names.map((n) => `<option value="${n}">${n}</option>`).join('');
  if (currentVal && names.includes(currentVal)) {
    sel.value = currentVal;
  }
}

function renderAdminFinanceSection() {
  const panel = document.getElementById('admin-finance-panel');
  if (!panel) return;

  if (!isAdminUser()) {
    panel.classList.add('hidden');
    return;
  }

  panel.classList.remove('hidden');
  populateFinanceProfessorSelect();
  refreshAdminFinancialReport();
}

async function refreshAdminFinancialReport() {
  const panel = document.getElementById('admin-finance-panel');
  if (!panel || !isAdminUser()) return;

  const { qs, humanLabel } = buildFinanceDateQueryParams();
  const periodBadge = document.getElementById('fin-period-badge');
  const exportLabel = document.getElementById('fin-export-filter-label');
  const authWarn = document.getElementById('fin-auth-warning');

  if (periodBadge) {
    periodBadge.textContent = `Filtro: ${humanLabel}`;
  }
  if (exportLabel) {
    exportLabel.textContent = humanLabel;
  }

  if (window.location.protocol === 'file:') return;

  const qsStr = qs.toString();

  try {
    const res = await fetch(qsStr ? `/api/finance/summary?${qsStr}` : '/api/finance/summary', {
      cache: 'no-store',
      headers: getAdminAuthHeaders()
    });

    if (res.status === 404) {
      showToast('Reinicie o servidor (Ctrl+C e node server.js) para ativar o módulo financeiro.', 'error');
      return;
    }

    if (res.status === 401 || res.status === 403) {
      if (authWarn) authWarn.classList.remove('hidden');
      return;
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    if (authWarn) authWarn.classList.add('hidden');
    const report = await res.json();

    document.getElementById('fin-card-rentals-total').textContent = formatBRL(report.rentalsSummary.totalRevenue);
    document.getElementById('fin-card-rentals-meta').textContent =
      `${report.rentalsSummary.count} ${report.rentalsSummary.count === 1 ? 'locação' : 'locações'} • ${formatHoursPtBr(report.rentalsSummary.totalHours)} h`;

    document.getElementById('fin-card-classes-total').textContent = formatBRL(report.classesSummary.totalRevenue);
    document.getElementById('fin-card-classes-meta').textContent =
      `${report.classesSummary.count} ${report.classesSummary.count === 1 ? 'aula' : 'aulas'} • ${formatHoursPtBr(report.classesSummary.totalHours)} h`;

    document.getElementById('fin-card-grand-total').textContent = formatBRL(report.grandTotal.totalRevenue);
    document.getElementById('fin-card-grand-meta').textContent =
      `${report.grandTotal.count} ${report.grandTotal.count === 1 ? 'atendimento confirmado' : 'atendimentos confirmados'} • ${formatHoursPtBr(report.grandTotal.totalHours)} h`;

    populateFinanceProfessorSelect(report.professors || []);

    const tbody = document.getElementById('fin-professors-tbody');
    if (tbody) {
      const profList = Array.isArray(report.professors) ? report.professors : [];
      if (profList.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" class="py-6 px-4 text-center text-xs text-ems-muted">
              Nenhuma aula confirmada encontrada para o período selecionado.
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = profList.map((p) => {
          const safeNameAttr = String(p.professor).replace(/'/g, "\\'");
          return `
            <tr class="hover:bg-ems-bg/60 transition-colors">
              <td class="py-3 px-4 font-semibold text-ems-graphite">${p.professor}</td>
              <td class="py-3 px-4 text-center font-mono text-ems-navy font-semibold">${p.count}</td>
              <td class="py-3 px-4 text-center text-ems-muted">${p.totalMinutes} min (${formatHoursPtBr(p.totalHours)} h)</td>
              <td class="py-3 px-4 text-right font-display font-bold text-ems-navy">${formatBRL(p.totalRevenue)}</td>
              <td class="py-3 px-4 text-right">
                <button type="button" onclick="downloadSingleProfessorCsv('${safeNameAttr}')"
                  class="px-2.5 py-1 rounded-lg border border-ems-border bg-white hover:border-ems-navy text-[11px] font-semibold text-ems-navy transition-colors cursor-pointer">
                  Baixar CSV
                </button>
              </td>
            </tr>
          `;
        }).join('');
      }
    }
  } catch (err) {
    console.error('Erro ao carregar resumo financeiro:', err);
  }
}

function downloadSingleProfessorCsv(profName) {
  const sel = document.getElementById('fin-professor-select');
  if (sel && profName) {
    sel.value = profName;
  }
  downloadAdminExport('professor', profName);
}

async function downloadAdminExport(kind, explicitProfName = '') {
  if (!isAdminUser()) {
    showToast('Apenas administradores podem exportar relatórios.', 'error');
    return;
  }

  const { qs } = buildFinanceDateQueryParams();

  let endpoint = '';
  let fallbackFilename = 'ems_financeiro_geral.zip';
  const qsStr = qs.toString();

  if (kind === 'finance') {
    endpoint = qsStr ? `/api/export/finance?${qsStr}` : '/api/export/finance';
    fallbackFilename = 'ems_financeiro_geral.zip';
  } else if (kind === 'professor') {
    const profName = (explicitProfName || document.getElementById('fin-professor-select')?.value || '').trim();
    if (!profName) {
      showToast('Selecione um professor para exportar o CSV.', 'error');
      return;
    }
    qs.set('professor', profName);
    endpoint = `/api/export/professor?${qs.toString()}`;
    fallbackFilename = `aulas_${profName.replace(/\s+/g, '_')}.csv`;
  } else {
    return;
  }

  try {
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: getAdminAuthHeaders()
    });

    if (!res.ok) {
      let errMsg = 'Não foi possível gerar o arquivo de exportação.';
      try {
        const errData = await res.json();
        if (errData && errData.error) errMsg = errData.error;
      } catch {
        // Ignora caso não seja JSON
      }
      if (res.status === 404) {
        errMsg = 'Reinicie o servidor Node (Ctrl+C e node server.js) para ativar as rotas de exportação.';
      }
      if (res.status === 401) {
        const authWarn = document.getElementById('fin-auth-warning');
        if (authWarn) authWarn.classList.remove('hidden');
      }
      showToast(errMsg, 'error');
      return;
    }

    const disposition = res.headers.get('Content-Disposition') || '';
    const match = /filename="([^"]+)"/i.exec(disposition);
    const filename = match && match[1] ? match[1] : fallbackFilename;

    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);

    showToast(`Download iniciado: ${filename}`);
  } catch (err) {
    console.error('Erro na exportação:', err);
    showToast('Falha de conexão com o servidor ao exportar.', 'error');
  }
}

// Bloqueios Individuais de Professores (Mapa Semanal 30 em 30 min — NÃO bloqueiam quadras)
function populateProfessorBlockSelector() {
  const sel = document.getElementById('prof-block-selector');
  const lockedBadge = document.getElementById('prof-block-locked-badge');
  const lockedName = document.getElementById('prof-block-locked-name');
  const heading = document.getElementById('prof-blocks-heading');
  if (!sel) return;

  const isProf = state.currentUser && state.currentUser.role === 'professor';

  if (isProf) {
    // Professor logado visualiza e edita APENAS a própria grade semanal
    sel.innerHTML = `<option value="${state.currentUser.name}">${state.currentUser.name}</option>`;
    sel.value = state.currentUser.name;
    sel.classList.add('hidden');
    if (lockedBadge) {
      lockedBadge.classList.remove('hidden');
      lockedBadge.classList.add('inline-flex');
    }
    if (lockedName) {
      lockedName.textContent = `Grade exclusiva: ${state.currentUser.name}`;
    }
    if (heading) {
      heading.textContent = `Meus Bloqueios de Horários — ${state.currentUser.name}`;
    }
  } else {
    // Somente o Admin tem acesso ao seletor de todos os professores
    const currentVal = sel.value;
    sel.classList.remove('hidden');
    if (lockedBadge) {
      lockedBadge.classList.add('hidden');
      lockedBadge.classList.remove('inline-flex');
    }
    if (heading) {
      heading.textContent = 'Bloqueios de Horários do Professor (Todos os Dias da Semana)';
    }
    sel.innerHTML = PROFESSORES.map(p => `<option value="${p.nome}">${p.nome}</option>`).join('');
    if (currentVal && PROFESSORES.some(p => p.nome === currentVal)) {
      sel.value = currentVal;
    }
  }
}

function getAuthorizedBlockProfessorName() {
  if (state.currentUser && state.currentUser.role === 'professor') {
    return state.currentUser.name;
  }
  const sel = document.getElementById('prof-block-selector');
  return sel ? sel.value : PROFESSORES[0].nome;
}

function renderProfessorBlocksGrid() {
  const thead = document.getElementById('prof-blocks-head');
  const tbody = document.getElementById('prof-blocks-grid');
  if (!thead || !tbody) return;

  const profName = getAuthorizedBlockProfessorName();
  const profWeekData = professorBlocks[profName] || {};

  // Cabeçalho com todos os dias da semana (clique no dia alterna o dia inteiro)
  thead.innerHTML = `
    <tr class="bg-ems-bg border-b border-ems-border text-xs font-bold uppercase tracking-wider text-ems-navy">
      <th class="py-3 px-3.5 w-24 sticky left-0 bg-ems-bg z-10 border-r border-ems-border">Horário</th>
      ${WEEKDAYS_CONFIG.map(day => {
    const isClosedDay = day.key === '0';
    if (isClosedDay) {
      return `
            <th class="py-3 px-2.5 text-center text-ems-muted font-semibold">
              <span class="block">${day.label}</span>
              <span class="block text-[9px] font-normal">Fechado</span>
            </th>
          `;
    }
    return `
          <th class="py-2.5 px-2 text-center">
            <button type="button" onclick="toggleProfessorWeekdayColumn(${jsArg(profName)}, '${day.key}')"
              title="Clique para bloquear ou liberar toda a ${day.label}"
              class="w-full py-1 px-2 rounded-lg hover:bg-ems-navy/10 transition-colors cursor-pointer">
              <span class="block text-ems-navy">${day.label}</span>
              <span class="block text-[9px] font-medium text-ems-muted normal-case">Alternar dia</span>
            </button>
          </th>
        `;
  }).join('')}
    </tr>
  `;

  // Linhas de 30 em 30 minutos
  tbody.innerHTML = TIME_SLOTS_30.map(slot => {
    const cells = WEEKDAYS_CONFIG.map(day => {
      const isOpen = isClubOpenAtWeekdaySlot(day.key, slot);
      if (!isOpen) {
        return `
          <td class="p-1 text-center">
            <div class="py-2 px-1.5 rounded-lg bg-gray-100/80 border border-gray-200/70 text-[10px] text-gray-400 select-none">
              Fechado
            </div>
          </td>
        `;
      }

      const blockedList = profWeekData[day.key] || [];
      const isBlocked = blockedList.includes(slot);

      return `
        <td class="p-1">
          <button type="button" onclick="toggleProfessorIndividualBlock(${jsArg(profName)}, '${day.key}', '${slot}')"
            class="w-full py-2 px-2 rounded-lg border text-center transition-all cursor-pointer ${isBlocked
          ? 'bg-ems-terracotta border-ems-terracotta text-white font-bold shadow-sm'
          : 'bg-emerald-50/50 border-dashed border-emerald-300/80 hover:bg-emerald-50 text-emerald-800 font-semibold'
        }">
            <span class="block text-[10px] leading-tight">
              ${isBlocked ? 'Bloqueado' : 'Livre'}
            </span>
          </button>
        </td>
      `;
    }).join('');

    return `
      <tr>
        <td class="py-1.5 px-3.5 font-mono font-bold text-ems-navy sticky left-0 bg-white z-10 border-r border-ems-border">
          ${slot}
        </td>
        ${cells}
      </tr>
    `;
  }).join('');
}

function toggleProfessorIndividualBlock(profName, weekdayKey, slot) {
  const authorizedProf = getAuthorizedBlockProfessorName();
  if (state.currentUser && state.currentUser.role === 'professor' && profName !== authorizedProf) {
    showToast('Acesso restrito: você só pode bloquear seus próprios horários.', 'error');
    return;
  }
  const targetProf = authorizedProf;
  if (!isClubOpenAtWeekdaySlot(weekdayKey, slot)) return;
  if (!professorBlocks[targetProf]) professorBlocks[targetProf] = {};
  if (!professorBlocks[targetProf][weekdayKey]) professorBlocks[targetProf][weekdayKey] = [];

  const arr = professorBlocks[targetProf][weekdayKey];
  const idx = arr.indexOf(slot);
  if (idx >= 0) {
    arr.splice(idx, 1);
  } else {
    arr.push(slot);
  }

  persistState();
  renderProfessorBlocksGrid();
  renderBookingProfessors();
  const dayInfo = WEEKDAYS_CONFIG.find(d => d.key === weekdayKey);
  showToast(`${targetProf} (${dayInfo ? dayInfo.label : ''} • ${slot}) atualizado.`);
}

function toggleProfessorWeekdayColumn(profName, weekdayKey) {
  const authorizedProf = getAuthorizedBlockProfessorName();
  if (state.currentUser && state.currentUser.role === 'professor' && profName !== authorizedProf) {
    showToast('Acesso restrito: você só pode alterar sua própria grade.', 'error');
    return;
  }
  const targetProf = authorizedProf;
  if (weekdayKey === '0') return;
  if (!professorBlocks[targetProf]) professorBlocks[targetProf] = {};
  const openSlots = TIME_SLOTS_30.filter(s => isClubOpenAtWeekdaySlot(weekdayKey, s));
  const current = professorBlocks[targetProf][weekdayKey] || [];
  const allBlocked = openSlots.every(s => current.includes(s));

  professorBlocks[targetProf][weekdayKey] = allBlocked ? [] : [...openSlots];

  persistState();
  renderProfessorBlocksGrid();
  renderBookingProfessors();
  const dayInfo = WEEKDAYS_CONFIG.find(d => d.key === weekdayKey);
  showToast(
    allBlocked
      ? `${dayInfo ? dayInfo.label : 'Dia'} liberado para ${targetProf}.`
      : `${dayInfo ? dayInfo.label : 'Dia'} bloqueado para ${targetProf} (quadras seguem livres).`
  );
}

function applyProfessorBulkBlock(period) {
  const profName = getAuthorizedBlockProfessorName();
  if (!profName) return;
  if (!professorBlocks[profName]) professorBlocks[profName] = {};

  if (period === 'clear') {
    professorBlocks[profName] = {};
  } else {
    WEEKDAYS_CONFIG.forEach(day => {
      if (day.key === '0') return;
      const current = new Set(professorBlocks[profName][day.key] || []);
      TIME_SLOTS_30.forEach(s => {
        if (!isClubOpenAtWeekdaySlot(day.key, s)) return;
        const h = Number(s.split(':')[0]);
        if (period === 'manha' && h < 12) current.add(s);
        if (period === 'tarde' && h >= 12 && h < 18) current.add(s);
        if (period === 'noite' && h >= 18) current.add(s);
      });
      professorBlocks[profName][day.key] = Array.from(current);
    });
  }

  persistState();
  renderProfessorBlocksGrid();
  renderBookingProfessors();
  showToast('Mapa semanal individual do professor atualizado.');
}

// =========================================================================
// 12. MÁSCARAS DE INPUT E INICIALIZAÇÃO
// =========================================================================
function setupInputListeners() {
  const phoneInput = document.getElementById('student-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      else if (v.length > 0) v = `(${v}`;
      e.target.value = v;
    });
  }

  const cardNum = document.getElementById('card-number');
  const cardHolder = document.getElementById('card-holder');
  const cardExpiry = document.getElementById('card-expiry');

  if (cardNum) {
    cardNum.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 16);
      v = v.replace(/(\d{4})(?=\d)/g, '$1 ');
      e.target.value = v;
      document.getElementById('card-preview-number').textContent = v || '•••• •••• •••• ••••';
    });
  }

  if (cardHolder) {
    cardHolder.addEventListener('input', (e) => {
      document.getElementById('card-preview-holder').textContent = e.target.value.toUpperCase() || 'NOME DO TITULAR';
    });
  }

  if (cardExpiry) {
    cardExpiry.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 4);
      if (v.length >= 3) v = `${v.slice(0, 2)}/${v.slice(2)}`;
      e.target.value = v;
      document.getElementById('card-preview-expiry').textContent = v || 'MM/AA';
    });
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  state.dates = generateUpcomingDates(10);
  await loadPersistedData();
  seedInitialDemoData();

  renderSpaceGallery();
  renderBookingTypes();
  renderClassFrequencies();
  renderPlanPeriods();
  renderDurations();
  renderDates();
  renderTimeSlots();
  renderBookingProfessors();
  updateSummaryAndInstallments();
  renderProfessorsCatalog();
  setupInputListeners();
  setupModalAccessibility();
  updatePendingBadges();
  restoreSavedUserSession();
});

function setupModalAccessibility() {
  const modalClosers = [
    ['login-modal', closeLoginModal],
    ['reschedule-modal', closeRescheduleModal],
    ['slot-editor-modal', closeSlotEditorModal],
    ['professor-modal', closeProfessorModal],
    ['receipt-modal', closeReceiptModal],
    ['edit-professor-modal', closeEditProfessorModal]
  ];

  modalClosers.forEach(([id, closeFn]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      if (e.target === el) closeFn();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    for (let i = modalClosers.length - 1; i >= 0; i--) {
      const [id, closeFn] = modalClosers[i];
      const el = document.getElementById(id);
      if (el && !el.classList.contains('hidden')) {
        closeFn();
        break;
      }
    }
  });
}
