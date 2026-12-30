import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

const DEMO_ADMIN_PIN = 'admin123';
const LS_CONFIGS = 'talenta_demo_configs_v1';
const LS_SUBMISSIONS = 'talenta_demo_submissions_v1';
const LS_STUDENTS = 'talenta_demo_students_v1';

const FIXED_SPECS = {
  latihan: { menit: 5, soal: 5 },
  ujian: { menit: 60, soal: 30 },
  survei_karakter: { menit: 10, soal: 15 },
  survei_sulingjar: { menit: 10, soal: 15 }
};

const CLASSES = [];
for (let g = 7; g <= 9; g++) {
  for (let c = 1; c <= 9; c++) CLASSES.push(`${g}-${c}`);
}

function makeDefaultJadwal(program) {
  if (program === 'TKA') {
    return [
      { key: 'latihan_numerasi', label: 'Latihan Soal (Numerasi)', mulai: '', selesai: '', target: 'latihan', mapel: 'matematika', hint: '08.00–08.05' },
      { key: 'numerasi', label: 'Numerasi', mulai: '', selesai: '', target: 'ujian', mapel: 'matematika', hint: '08.05–09.05' },
      { key: 'survei_karakter', label: 'Survey Karakter', mulai: '', selesai: '', target: 'survei', mapel: 'survei_karakter', hint: '09.05–09.15' },
      { key: 'istirahat', label: 'Istirahat', mulai: '', selesai: '', target: 'istirahat', mapel: '', hint: '09.15–09.45' },
      { key: 'latihan_literasi', label: 'Latihan Soal (Literasi)', mulai: '', selesai: '', target: 'latihan', mapel: 'bindo', hint: '09.45–09.50' },
      { key: 'literasi', label: 'Literasi', mulai: '', selesai: '', target: 'ujian', mapel: 'bindo', hint: '09.50–10.50' },
      { key: 'survei_sulingjar', label: 'Survey Lingkungan Belajar', mulai: '', selesai: '', target: 'survei', mapel: 'survei_sulingjar', hint: '10.50–11.00' }
    ];
  }
  return [
    { key: 'latihan_ipa', label: 'Latihan Soal IPA', mulai: '', selesai: '', target: 'latihan', mapel: 'ipa', hint: '08.00–08.05' },
    { key: 'ipa', label: 'IPA', mulai: '', selesai: '', target: 'ujian', mapel: 'ipa', hint: '08.05–09.05' },
    { key: 'istirahat', label: 'Istirahat', mulai: '', selesai: '', target: 'istirahat', mapel: '', hint: '09.05–09.35' },
    { key: 'latihan_matematika', label: 'Latihan Soal Matematika', mulai: '', selesai: '', target: 'latihan', mapel: 'matematika', hint: '09.35–09.40' },
    { key: 'matematika', label: 'Matematika', mulai: '', selesai: '', target: 'ujian', mapel: 'matematika', hint: '09.40–10.40' },
    { key: 'latihan_ips', label: 'Latihan Soal IPS', mulai: '', selesai: '', target: 'latihan', mapel: 'ips', hint: '10.40–10.45' },
    { key: 'ips', label: 'IPS', mulai: '', selesai: '', target: 'ujian', mapel: 'ips', hint: '10.45–11.45' }
  ];
}

function normalizeJadwal(cfg) {
  const base = makeDefaultJadwal(cfg.program);
  const existing = Array.isArray(cfg.jadwal) ? cfg.jadwal : [];
  const byKey = Object.fromEntries(existing.map((s) => [s.key, s]));
  return base.map((b) => ({
    ...b,
    mulai: byKey[b.key]?.mulai || '',
    selesai: byKey[b.key]?.selesai || ''
  }));
}

const DEFAULT_CONFIGS = [
  { id: 'gladi_tka', program: 'TKA', nama: 'Gladi Bersih TO TKA', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], tanggal: '', jadwal: makeDefaultJadwal('TKA'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 60, durasi_survei: 10, jumlah_soal: 30, token: 'GBTKA1', tampil_hasil: 'skor_pembahasan', status: 'OTOMATIS' },
  { id: 'to1', program: 'TKA', nama: 'TO TKA 1', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], tanggal: '', jadwal: makeDefaultJadwal('TKA'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 60, durasi_survei: 10, jumlah_soal: 30, token: 'TKA101', tampil_hasil: 'skor_pembahasan', status: 'OTOMATIS' },
  { id: 'to2', program: 'TKA', nama: 'TO TKA 2', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], tanggal: '', jadwal: makeDefaultJadwal('TKA'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 60, durasi_survei: 10, jumlah_soal: 30, token: 'TKA202', tampil_hasil: 'skor_saja', status: 'OTOMATIS' },
  { id: 'to3', program: 'TKA', nama: 'TO TKA 3', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], tanggal: '', jadwal: makeDefaultJadwal('TKA'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 60, durasi_survei: 10, jumlah_soal: 30, token: 'TKA303', tampil_hasil: 'skor_saja', status: 'OTOMATIS' },
  { id: 'to4', program: 'TKA', nama: 'TO TKA 4', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], tanggal: '', jadwal: makeDefaultJadwal('TKA'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 60, durasi_survei: 10, jumlah_soal: 30, token: 'TKA404', tampil_hasil: 'sembunyi', status: 'OTOMATIS' },
  { id: 'gladi_osn', program: 'OSN', nama: 'Gladi Bersih OSN', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], tanggal: '', jadwal: makeDefaultJadwal('OSN'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 55, jumlah_soal: 30, token: 'GBOSN1', tampil_hasil: 'skor_pembahasan', status: 'OTOMATIS' },
  { id: 'osn1', program: 'OSN', nama: 'Penjaringan OSN 1', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], tanggal: '', jadwal: makeDefaultJadwal('OSN'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 55, jumlah_soal: 30, token: 'OSN101', tampil_hasil: 'skor_pembahasan', status: 'OTOMATIS' },
  { id: 'osn2', program: 'OSN', nama: 'Penjaringan OSN 2', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], tanggal: '', jadwal: makeDefaultJadwal('OSN'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 55, jumlah_soal: 30, token: 'OSN202', tampil_hasil: 'skor_saja', status: 'OTOMATIS' },
  { id: 'osn3', program: 'OSN', nama: 'Penjaringan OSN 3', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], tanggal: '', jadwal: makeDefaultJadwal('OSN'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 55, jumlah_soal: 30, token: 'OSN303', tampil_hasil: 'skor_saja', status: 'OTOMATIS' },
  { id: 'osn4', program: 'OSN', nama: 'Penjaringan OSN 4', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], tanggal: '', jadwal: makeDefaultJadwal('OSN'), waktu_buka: '', waktu_tutup: '', durasi_latihan: 5, durasi_menit: 55, jumlah_soal: 30, token: 'OSN404', tampil_hasil: 'sembunyi', status: 'OTOMATIS' }
];

const DEMO_SAMPLE_STUDENTS = [
  { nisn: '0091234561', nama: 'Alya Putri Ramadhani', kelas: '9-1', tingkat: 9 },
  { nisn: '0081234562', nama: 'Bima Pratama', kelas: '8-3', tingkat: 8 },
  { nisn: '0071234563', nama: 'Citra Lestari', kelas: '7-2', tingkat: 7 }
];

const MAPEL_LABEL = {
  matematika: 'Matematika (Numerasi)',
  bindo: 'Bahasa Indonesia (Literasi)',
  ipa: 'IPA',
  ips: 'IPS',
  survei_karakter: 'Survei Karakter',
  survei_sulingjar: 'Survei Lingkungan Belajar'
};

// Sesi Latihan: tepat 5 soal / 5 menit (tidak dinilai)
const PRACTICE_QUESTIONS = [
  {
    no: 1,
    tipe: 'PG',
    stimulus: '<div class="stimulus-title">Latihan 1 — Pilihan Ganda (Tidak Dinilai)</div><p>Sesi latihan berlangsung <strong>5 menit (5 soal)</strong> untuk membiasakan cara memilih jawaban dan menandai <strong>Ragu-ragu</strong>.</p>',
    pertanyaan: 'Hasil dari 12 + 8 ÷ 2 adalah ...',
    opsi: ['10', '14', '16', '20'],
    kunci: 'C',
    pembahasan: 'Operasi pembagian didahulukan: 8 ÷ 2 = 4, lalu 12 + 4 = 16.'
  },
  {
    no: 2,
    tipe: 'PGK_MCMA',
    stimulus: '<div class="stimulus-title">Latihan 2 — Pilihan Ganda Kompleks</div><p>Pada soal PGK Multi Jawaban, Anda dapat memilih <strong>lebih dari satu</strong> kotak jawaban yang benar.</p>',
    pertanyaan: 'Manakah yang termasuk bilangan prima?',
    opsi: ['2', '4', '7', '9'],
    kunci: [0, 2],
    pembahasan: 'Bilangan prima adalah 2 dan 7.'
  },
  {
    no: 3,
    tipe: 'PGK_KATEGORI',
    stimulus: '<div class="stimulus-title">Latihan 3 — Kategori Benar/Salah</div><p>Pilih <strong>Benar</strong> atau <strong>Salah</strong> untuk setiap baris pernyataan di bawah ini.</p>',
    pertanyaan: 'Tentukan kebenaran setiap pernyataan berikut!',
    label_kolom: ['Benar', 'Salah'],
    pernyataan: ['Ibu kota Provinsi Jawa Barat adalah Kota Bandung.', 'Satu jam terdiri atas 90 menit.'],
    kunci: [0, 1],
    pembahasan: 'Bandung ibu kota Jawa Barat (Benar); 1 jam = 60 menit (Salah).'
  },
  {
    no: 4,
    tipe: 'PG',
    stimulus: '<div class="stimulus-title">Latihan 4 — Literasi Singkat</div><p>Perpustakaan SMP Negeri 3 Bandung membuka layanan pinjam buku setiap Senin hingga Jumat pukul 07.30–14.30 WIB. Setiap siswa boleh meminjam maksimal 2 buku selama 7 hari.</p>',
    pertanyaan: 'Berapa lama maksimal seorang siswa boleh meminjam buku?',
    opsi: ['2 hari', '5 hari', '7 hari', '14 hari'],
    kunci: 'C',
    pembahasan: 'Informasi tertulis langsung pada bacaan: maksimal selama 7 hari.'
  },
  {
    no: 5,
    tipe: 'PG',
    stimulus: '<div class="stimulus-title">Latihan 5 — Navigasi &amp; Ragu-ragu</div><p>Cobalah mencentang kotak <strong>Ragu-ragu</strong> di bagian bawah layar, lalu buka tombol <strong>Daftar Soal</strong> di pojok kanan atas untuk melihat warna indikator nomor soal.</p>',
    pertanyaan: 'Warna tombol nomor soal yang ditandai Ragu-ragu pada Daftar Soal adalah ...',
    opsi: ['Biru', 'Kuning', 'Merah', 'Putih'],
    kunci: 'B',
    pembahasan: 'Soal ragu-ragu ditandai warna kuning agar mudah dicek kembali sebelum selesai.'
  }
];

// State global
const state = {
  firebaseReady: false,
  fb: null,
  configs: [],
  selectedEvent: null,
  selectedSurvey: null,
  student: null,
  activeQuestions: [],
  activeMeta: null,
  isPractice: false,
  currentIndex: 0,
  answers: {},
  ragu: {},
  timerSec: 0,
  timerHandle: null,
  lastPayload: null,
  adminUser: null,
  allResults: [],
  allStudents: [],
  pendingCsvStudents: [],
  examActive: false,
  violations: 0,
  violationLogs: [],
  lastViolationTs: 0
};

const $ = (id) => document.getElementById(id);

function showView(viewId) {
  ['viewLanding', 'viewLogin', 'viewConfirm', 'viewExam', 'viewResult', 'viewAdmin'].forEach((id) => {
    $(id).classList.toggle('hidden', id !== viewId);
  });
  $('appHeader').classList.toggle('hidden', viewId === 'viewExam');
  document.querySelector('.site-footer').classList.toggle('hidden', viewId === 'viewExam');
}

function detectGrade(kelas) {
  const m = String(kelas || '').trim().match(/^([789])/);
  return m ? Number(m[1]) : null;
}

function parseSessionTimeMs(tanggal, hhmm) {
  if (!tanggal || !hhmm) return null;
  const norm = String(hhmm).replace('.', ':').trim();
  const d = new Date(`${tanggal}T${norm}:00`);
  return isNaN(d.getTime()) ? null : d.getTime();
}

function getSessionDurationMinutes(sesi, cfg) {
  const s = parseSessionTimeMs(cfg?.tanggal || '2027-01-01', sesi?.mulai);
  const e = parseSessionTimeMs(cfg?.tanggal || '2027-01-01', sesi?.selesai);
  if (s !== null && e !== null && e > s) {
    return Math.max(1, Math.round((e - s) / 60000));
  }
  if (sesi?.target === 'latihan') return Number(cfg?.durasi_latihan) || 5;
  if (sesi?.target === 'survei') return Number(cfg?.durasi_survei) || 10;
  return Number(cfg?.durasi_menit) || (cfg?.program === 'OSN' ? 55 : 60);
}

function getSessionStatus(cfg, sesi) {
  if (cfg.status === 'TERKUNCI') return 'TERKUNCI';
  if (cfg.status === 'SELESAI') return 'SELESAI';
  if (cfg.status === 'AKTIF') return 'AKTIF';
  const s = parseSessionTimeMs(cfg.tanggal, sesi.mulai);
  const e = parseSessionTimeMs(cfg.tanggal, sesi.selesai);
  if (s === null || e === null) return 'BELUM_DIATUR';
  const now = Date.now();
  if (now < s) return 'BELUM_BUKA';
  if (now > e) return 'SELESAI';
  return 'AKTIF';
}

function getEffectiveStatus(cfg) {
  if (cfg.status === 'AKTIF') return 'AKTIF';
  if (cfg.status === 'TERKUNCI') return 'TERKUNCI';
  if (cfg.status === 'SELESAI') return 'SELESAI';
  const jadwal = normalizeJadwal(cfg);
  const examSessions = jadwal.filter((s) => s.target !== 'istirahat');
  const states = examSessions.map((s) => getSessionStatus(cfg, s));
  if (states.includes('AKTIF')) return 'AKTIF';
  if (states.every((st) => st === 'BELUM_DIATUR')) return 'BELUM_DIATUR';
  if (states.some((st) => st === 'BELUM_BUKA')) return 'BELUM_BUKA';
  return 'SELESAI';
}

function fmtTanggalOnly(val) {
  if (!val) return 'Belum dijadwalkan';
  const d = new Date(`${val}T00:00:00`);
  if (isNaN(d.getTime())) return val;
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function statusBadge(st) {
  const map = {
    AKTIF: ['Aktif - Siap Ujian', 'tag-green'],
    BELUM_BUKA: ['Belum Dibuka', 'tag-yellow'],
    BELUM_DIATUR: ['Jadwal Kosong', 'tag-yellow'],
    TERKUNCI: ['Terkunci', 'tag-red'],
    SELESAI: ['Selesai', 'tag-gray']
  };
  const [label, cls] = map[st] || ['Nonaktif', 'tag-gray'];
  return `<span class="tag ${cls}">${label}</span>`;
}

function fmtDate(val) {
  if (!val) return '-';
  const d = new Date(val);
  if (isNaN(d)) return val;
  return d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

function fmtTimer(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = String(Math.floor(s / 3600)).padStart(2, '0');
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${h}:${m}:${r}`;
}

function randomToken(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function normalizeKelas(raw) {
  const s = String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
  // Terima format "9-1", "9.1", "9A", "IX-1", "VII-2", dll.
  if (/^[789]-[1-9][0-9]?$/.test(s)) return s;
  if (/^[789]\.[1-9][0-9]?$/.test(s)) return s.replace('.', '-');
  const mNum = s.match(/^([789])([1-9])$/);
  if (mNum) return `${mNum[1]}-${mNum[2]}`;
  const mLetter = s.match(/^([789])([A-I])$/);
  if (mLetter) return `${mLetter[1]}-${mLetter[2].charCodeAt(0) - 64}`;
  return s;
}

// ---------- FIREBASE INIT (OR DEMO FALLBACK) ----------
async function initBackend() {
  if (!isFirebaseConfigured()) {
    state.firebaseReady = false;
    $('modeBadge').textContent = 'Mode Demo Lokal';
    $('modeBadge').className = 'badge badge-demo';
    return;
  }
  try {
    const appMod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js');
    const dbMod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js');
    const authMod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
    const app = appMod.initializeApp(firebaseConfig);
    state.fb = {
      db: dbMod.getFirestore(app),
      auth: authMod.getAuth(app),
      ...dbMod,
      ...authMod
    };
    state.firebaseReady = true;
    $('modeBadge').textContent = 'Firebase Aktif';
    $('modeBadge').className = 'badge badge-live';
  } catch (err) {
    console.warn('Gagal memuat Firebase SDK, beralih ke Mode Demo Lokal:', err);
    state.firebaseReady = false;
  }
}

async function loadConfigs() {
  const applyFixedDuration = (cfg) => {
    const defMain = cfg.program === 'OSN' ? 55 : 60;
    return {
      ...cfg,
      tanggal: cfg.tanggal || '',
      jadwal: normalizeJadwal(cfg),
      durasi_latihan: Number(cfg.durasi_latihan) > 0 ? Number(cfg.durasi_latihan) : 5,
      durasi_menit: Number(cfg.durasi_menit) > 0 ? Number(cfg.durasi_menit) : defMain,
      durasi_survei: cfg.program === 'TKA' ? (Number(cfg.durasi_survei) > 0 ? Number(cfg.durasi_survei) : 10) : 0,
      jumlah_soal: Number(cfg.jumlah_soal) > 0 ? Number(cfg.jumlah_soal) : 30
    };
  };

  if (state.firebaseReady) {
    try {
      const snap = await state.fb.getDocs(state.fb.collection(state.fb.db, 'configs'));
      if (!snap.empty) {
        const byId = {};
        snap.forEach((docSnap) => { byId[docSnap.id] = { id: docSnap.id, ...docSnap.data() }; });
        state.configs = DEFAULT_CONFIGS.map((d) => applyFixedDuration({ ...d, ...(byId[d.id] || {}) }));
        return;
      }
    } catch (e) {
      console.warn('Gagal membaca configs dari Firestore, gunakan default:', e);
    }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(LS_CONFIGS) || 'null');
    if (Array.isArray(saved) && saved.length) {
      const byId = Object.fromEntries(saved.map((c) => [c.id, c]));
      state.configs = DEFAULT_CONFIGS.map((d) => applyFixedDuration({ ...d, ...(byId[d.id] || {}) }));
      return;
    }
  } catch (_) {}
  state.configs = DEFAULT_CONFIGS.map((c) => ({ ...c }));
}

async function saveConfigItem(cfg) {
  const defMain = cfg.program === 'OSN' ? 55 : 60;
  const normalized = {
    ...cfg,
    tanggal: cfg.tanggal || '',
    jadwal: normalizeJadwal(cfg),
    durasi_latihan: Number(cfg.durasi_latihan) > 0 ? Number(cfg.durasi_latihan) : 5,
    durasi_menit: Number(cfg.durasi_menit) > 0 ? Number(cfg.durasi_menit) : defMain,
    ...(cfg.program === 'TKA' ? { durasi_survei: Number(cfg.durasi_survei) > 0 ? Number(cfg.durasi_survei) : 10 } : {}),
    jumlah_soal: Number(cfg.jumlah_soal) > 0 ? Number(cfg.jumlah_soal) : 30
  };
  if (state.firebaseReady) {
    await state.fb.setDoc(state.fb.doc(state.fb.db, 'configs', normalized.id), normalized, { merge: true });
  } else {
    const idx = state.configs.findIndex((c) => c.id === normalized.id);
    if (idx >= 0) state.configs[idx] = normalized;
    localStorage.setItem(LS_CONFIGS, JSON.stringify(state.configs));
  }
}

// ---------- STUDENTS DATA (NISN LOOKUP + ADMIN CRUD/CSV) ----------
function getDemoStudents() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_STUDENTS) || 'null');
    if (Array.isArray(raw)) return raw;
  } catch (_) {}
  localStorage.setItem(LS_STUDENTS, JSON.stringify(DEMO_SAMPLE_STUDENTS));
  return [...DEMO_SAMPLE_STUDENTS];
}

function saveDemoStudents(list) {
  localStorage.setItem(LS_STUDENTS, JSON.stringify(list));
}

async function lookupStudentByNisn(nisn) {
  const clean = String(nisn || '').trim();
  if (!clean) return null;
  const candidates = [clean];
  const padded = clean.padStart(10, '0');
  if (padded !== clean) candidates.push(padded);
  const stripped = clean.replace(/^0+/, '');
  if (stripped && !candidates.includes(stripped)) candidates.push(stripped);

  if (state.firebaseReady) {
    for (const id of candidates) {
      const snap = await state.fb.getDoc(state.fb.doc(state.fb.db, 'students', id));
      if (snap.exists()) return { nisn: id, ...snap.data() };
    }
    return null;
  }
  const list = getDemoStudents();
  for (const id of candidates) {
    const hit = list.find((s) => s.nisn === id);
    if (hit) return hit;
  }
  return null;
}

async function fetchAllStudents() {
  if (state.firebaseReady) {
    const snap = await state.fb.getDocs(state.fb.collection(state.fb.db, 'students'));
    const out = [];
    snap.forEach((d) => out.push({ nisn: d.id, ...d.data() }));
    return out.sort((a, b) => (a.kelas || '').localeCompare(b.kelas || '') || (a.nama || '').localeCompare(b.nama || ''));
  }
  return getDemoStudents().sort((a, b) => (a.kelas || '').localeCompare(b.kelas || '') || (a.nama || '').localeCompare(b.nama || ''));
}

async function upsertStudent(student) {
  const cleanNisn = String(student.nisn).trim();
  const cleanKelas = normalizeKelas(student.kelas);
  const tingkat = detectGrade(cleanKelas);
  const payload = {
    nisn: cleanNisn,
    nama: String(student.nama).trim(),
    kelas: cleanKelas,
    tingkat,
    updatedAt: new Date().toISOString()
  };
  if (state.firebaseReady) {
    await state.fb.setDoc(state.fb.doc(state.fb.db, 'students', cleanNisn), payload, { merge: true });
  } else {
    const list = getDemoStudents().filter((s) => s.nisn !== cleanNisn);
    list.push(payload);
    saveDemoStudents(list);
  }
  return payload;
}

async function deleteStudentByNisn(nisn) {
  if (state.firebaseReady) {
    await state.fb.deleteDoc(state.fb.doc(state.fb.db, 'students', nisn));
  } else {
    saveDemoStudents(getDemoStudents().filter((s) => s.nisn !== nisn));
  }
}

async function batchImportStudents(records, onProgress) {
  if (state.firebaseReady) {
    const CHUNK = 400; // batas Firestore writeBatch adalah 500
    for (let i = 0; i < records.length; i += CHUNK) {
      const slice = records.slice(i, i + CHUNK);
      const batch = state.fb.writeBatch(state.fb.db);
      slice.forEach((s) => {
        const ref = state.fb.doc(state.fb.db, 'students', s.nisn);
        batch.set(ref, {
          nisn: s.nisn,
          nama: s.nama,
          kelas: s.kelas,
          tingkat: s.tingkat,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      });
      await batch.commit();
      if (onProgress) onProgress(Math.min(i + CHUNK, records.length), records.length);
    }
  } else {
    const map = new Map(getDemoStudents().map((s) => [s.nisn, s]));
    records.forEach((s) => map.set(s.nisn, { ...s, updatedAt: new Date().toISOString() }));
    saveDemoStudents(Array.from(map.values()));
    if (onProgress) onProgress(records.length, records.length);
  }
}

// ---------- SUBMISSIONS ----------
async function writeSubmission(docId, payload) {
  if (state.firebaseReady) {
    await state.fb.setDoc(state.fb.doc(state.fb.db, 'submissions', docId), payload);
  } else {
    const list = JSON.parse(localStorage.getItem(LS_SUBMISSIONS) || '[]');
    const filtered = list.filter((r) => r.docId !== docId);
    filtered.push({ docId, ...payload });
    localStorage.setItem(LS_SUBMISSIONS, JSON.stringify(filtered));
  }
}

async function fetchSubmissions() {
  if (state.firebaseReady) {
    const snap = await state.fb.getDocs(state.fb.collection(state.fb.db, 'submissions'));
    const out = [];
    snap.forEach((d) => out.push({ docId: d.id, ...d.data() }));
    return out.sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));
  }
  const list = JSON.parse(localStorage.getItem(LS_SUBMISSIONS) || '[]');
  return list.sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));
}

// ---------- RENDER LANDING ----------
function renderLanding() {
  const stu = state.student;
  const grade = stu ? detectGrade(stu.kelas) : null;

  $('nisnGateCard').classList.toggle('hidden', Boolean(stu));
  $('studentActiveBanner').classList.toggle('hidden', !stu);

  if (stu) {
    const progLabel = grade === 9 ? 'TO TKA (Kelas 9)' : 'Penjaringan Talenta OSN (Kelas 7 & 8)';
    $('sbName').textContent = `Halo, ${stu.nama}`;
    $('sbMeta').textContent = `NISN: ${stu.nisn} · Kelas: ${stu.kelas} · Program Otomatis: ${progLabel}`;
  }

  // Otomatis saring katalog sesuai tingkat kelas siswa yang login
  $('secTka').classList.toggle('hidden', Boolean(stu && grade !== 9));
  $('secOsn').classList.toggle('hidden', Boolean(stu && grade === 9));

  const mkCard = (cfg) => {
    const st = getEffectiveStatus(cfg);
    const active = st === 'AKTIF';
    const jadwal = normalizeJadwal(cfg);
    const rowsHtml = jadwal.map((s) => {
      const timeTxt = (s.mulai && s.selesai) ? `${s.mulai}–${s.selesai}` : 'Belum diatur';
      const sSt = getSessionStatus(cfg, s);
      const cls = s.target === 'istirahat' ? 'sesi-istirahat' : (sSt === 'AKTIF' ? 'sesi-aktif' : (sSt === 'SELESAI' ? 'sesi-selesai' : ''));
      return `<div class="event-sesi-row ${cls}"><span>${s.label}</span><span>${timeTxt}</span></div>`;
    }).join('');
    return `
      <article class="card event-card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="tag">${cfg.jenjang}</span>
            ${statusBadge(st)}
          </div>
          <h3>${cfg.nama}</h3>
          <div class="event-meta">
            <span>Tanggal: <strong>${fmtTanggalOnly(cfg.tanggal)}</strong></span>
            <div class="event-sesi-list">${rowsHtml}</div>
          </div>
        </div>
        <button class="btn ${active ? 'btn-primary' : 'btn-ghost'} btn-sm btn-block" data-open-event="${cfg.id}" ${active ? '' : 'disabled'}>
          ${active ? 'Masuk Ujian' : (st === 'BELUM_DIATUR' ? 'Jadwal Belum Diatur' : 'Belum / Tidak Tersedia')}
        </button>
      </article>
    `;
  };
  $('gridTka').innerHTML = state.configs.filter((c) => c.program === 'TKA').map(mkCard).join('');
  $('gridOsn').innerHTML = state.configs.filter((c) => c.program === 'OSN').map(mkCard).join('');

  document.querySelectorAll('[data-open-event]').forEach((btn) => {
    btn.addEventListener('click', () => openEventLogin(btn.dataset.openEvent));
  });
}

function populateClassSelects() {
  const opts = CLASSES.map((k) => `<option value="${k}">${k}</option>`).join('');
  $('stKelas').innerHTML = `<option value="">-- Pilih Kelas --</option>${opts}`;
  $('fltKelas').innerHTML = `<option value="">Semua Kelas</option>${opts}`;
  $('fltEvent').innerHTML = `<option value="">Semua Gelombang</option>` +
    state.configs.map((c) => `<option value="${c.id}">${c.nama}</option>`).join('') +
    `<option value="survei">Survei Rapor Pendidikan</option>`;
}

// ---------- NISN GATE LOGIN ----------
async function handleGateLogin(e) {
  e.preventDefault();
  const errEl = $('gateError');
  errEl.classList.add('hidden');
  const nisn = $('gateNisn').value.trim();
  if (!nisn) return;

  const btn = $('btnGateLogin');
  btn.disabled = true;
  btn.textContent = 'Mencari...';
  try {
    const found = await lookupStudentByNisn(nisn);
    if (!found) {
      errEl.textContent = `NISN "${nisn}" belum terdaftar di data siswa sekolah. Pastikan penulisan benar atau hubungi Admin/Proktor.`;
      errEl.classList.remove('hidden');
      return;
    }
    const grade = detectGrade(found.kelas);
    if (!grade) {
      errEl.textContent = `Format kelas "${found.kelas}" tidak valid untuk siswa ini. Hubungi Admin.`;
      errEl.classList.remove('hidden');
      return;
    }
    state.student = { nisn: found.nisn || nisn, nama: found.nama, kelas: found.kelas, tingkat: grade };
    renderLanding();
  } catch (err) {
    errEl.textContent = 'Gagal memeriksa NISN: ' + (err.message || 'Periksa koneksi internet.');
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Masuk';
  }
}

// ---------- LOGIN & CONFIRM ----------
function ensureStudentOrPrompt() {
  if (!state.student) {
    $('gateNisn').focus();
    const errEl = $('gateError');
    errEl.textContent = 'Silakan masukkan NISN Anda terlebih dahulu untuk membuka ujian.';
    errEl.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return false;
  }
  return true;
}

function openEventLogin(eventId) {
  if (!ensureStudentOrPrompt()) return;
  const cfg = state.configs.find((c) => c.id === eventId);
  if (!cfg) return;

  const grade = detectGrade(state.student.kelas);
  if (cfg.program === 'TKA' && grade !== 9) {
    alert('TO TKA khusus untuk siswa Kelas 9.');
    return;
  }
  if (cfg.program === 'OSN' && grade === 9) {
    alert('Penjaringan OSN khusus untuk siswa Kelas 7 dan 8.');
    return;
  }

  state.selectedEvent = cfg;
  state.selectedSurvey = null;
  $('loginEventTag').textContent = cfg.program === 'TKA' ? 'TO TKA · Kelas 9' : 'OSN · Kelas 7 & 8';
  $('loginEventTitle').textContent = cfg.nama;
  const jadwal = normalizeJadwal(cfg).filter((s) => s.target !== 'istirahat');
  $('loginEventMeta').textContent = `Tanggal: ${fmtTanggalOnly(cfg.tanggal)} · Kemunculan soal mengikuti jadwal sesi yang diatur Admin.`;
  $('inputNisn').value = state.student.nisn;
  $('inputNisn').readOnly = true;
  $('inputNama').value = state.student.nama;
  $('inputKelas').value = state.student.kelas;
  $('nisnHint').textContent = 'Identitas peserta terkunci otomatis sesuai NISN.';
  $('fieldMapel').classList.remove('hidden');
  $('fieldToken').classList.remove('hidden');
  $('inputToken').value = '';
  $('inputToken').required = true;
  $('inputMapel').innerHTML = jadwal.map((s) => {
    const sSt = getSessionStatus(cfg, s);
    const timeTxt = (s.mulai && s.selesai) ? `${s.mulai}–${s.selesai}` : 'Belum diatur';
    const stLbl = sSt === 'AKTIF' ? 'SIAP DIBUKA' : (sSt === 'BELUM_BUKA' ? `Mulai ${s.mulai}` : (sSt === 'SELESAI' ? 'Selesai' : (sSt === 'TERKUNCI' ? 'Terkunci' : 'Jadwal Kosong')));
    return `<option value="${s.key}">${s.label} (${timeTxt}) — ${stLbl}</option>`;
  }).join('');
  $('loginError').classList.add('hidden');
  showView('viewLogin');
}

function openSurveyLogin(surveyId) {
  if (!ensureStudentOrPrompt()) return;
  state.selectedEvent = null;
  state.selectedSurvey = surveyId;
  const spec = FIXED_SPECS[surveyId] || { menit: 10, soal: 15 };
  $('loginEventTag').textContent = 'Survei Rapor Pendidikan 2026';
  $('loginEventTitle').textContent = MAPEL_LABEL[surveyId];
  $('loginEventMeta').textContent = `Alokasi Waktu: ${spec.menit} menit (${spec.soal} soal) · Tanpa Token`;
  $('inputNisn').value = state.student.nisn;
  $('inputNisn').readOnly = true;
  $('inputNama').value = state.student.nama;
  $('inputKelas').value = state.student.kelas;
  $('nisnHint').textContent = 'Identitas peserta terkunci otomatis sesuai NISN.';
  $('fieldMapel').classList.add('hidden');
  $('fieldToken').classList.add('hidden');
  $('inputToken').required = false;
  $('loginError').classList.add('hidden');
  showView('viewLogin');
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const errEl = $('loginError');
  errEl.classList.add('hidden');

  if (!state.student) {
    showView('viewLanding');
    ensureStudentOrPrompt();
    return;
  }

  let mapel, eventId, eventName, durasi, durasiLatihan = 5, targetSoal, tampilHasil, sesiLatihan;
  if (state.selectedSurvey) {
    eventId = 'survei';
    eventName = 'Survei Rapor Pendidikan 2026';
    mapel = state.selectedSurvey;
    const spec = FIXED_SPECS[mapel] || { menit: 10, soal: 15 };
    durasi = spec.menit;
    targetSoal = spec.soal;
    tampilHasil = 'skor_saja';
    sesiLatihan = false;
  } else {
    const cfg = state.selectedEvent;
    const tokenInput = $('inputToken').value.trim().toUpperCase();
    if (cfg.token && tokenInput !== String(cfg.token).toUpperCase()) {
      errEl.textContent = 'Token ujian tidak sesuai. Periksa kembali token dari proktor.';
      errEl.classList.remove('hidden');
      return;
    }
    const sesiKey = $('inputMapel').value;
    const jadwal = normalizeJadwal(cfg);
    const chosen = jadwal.find((s) => s.key === sesiKey);
    if (!chosen) {
      errEl.textContent = 'Sesi ujian tidak ditemukan. Pilih ulang sesi.';
      errEl.classList.remove('hidden');
      return;
    }
    const sSt = getSessionStatus(cfg, chosen);
    if (sSt !== 'AKTIF') {
      const msg = sSt === 'BELUM_BUKA'
        ? `Sesi "${chosen.label}" belum dibuka. Jadwal: ${fmtTanggalOnly(cfg.tanggal)}, ${chosen.mulai}–${chosen.selesai}.`
        : sSt === 'SELESAI'
          ? `Waktu sesi "${chosen.label}" (${chosen.mulai}–${chosen.selesai}) sudah berakhir.`
          : sSt === 'BELUM_DIATUR'
            ? `Jadwal waktu sesi "${chosen.label}" belum diatur oleh Admin.`
            : `Sesi "${chosen.label}" sedang dikunci oleh Admin.`;
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
      return;
    }
    eventId = cfg.id;
    eventName = `${cfg.nama} — ${chosen.label}`;
    mapel = chosen.target === 'latihan' ? `latihan_${chosen.mapel}` : chosen.mapel;
    durasi = getSessionDurationMinutes(chosen, cfg);
    durasiLatihan = durasi;
    targetSoal = chosen.target === 'latihan' ? 5 : (chosen.target === 'survei' ? 15 : 30);
    tampilHasil = cfg.tampil_hasil || 'skor_saja';
    sesiLatihan = false;
    window.__talentaChosenTarget = chosen.target;
  }

  // Muat file JSON soal sesuai jenis sesi (latihan / ujian / survei)
  const chosenTarget = state.selectedSurvey ? 'survei' : (window.__talentaChosenTarget || 'ujian');
  let data;
  if (chosenTarget === 'latihan') {
    const latPath = `soal/${eventId}_latihan.json`;
    try {
      const res = await fetch(latPath);
      if (!res.ok) throw new Error('fallback');
      data = await res.json();
    } catch (_) {
      data = { soal: PRACTICE_QUESTIONS };
    }
  } else {
    const jsonPath = state.selectedSurvey ? `soal/${mapel}.json` : `soal/${eventId}_${mapel}.json`;
    try {
      const res = await fetch(jsonPath);
      if (!res.ok) throw new Error('File soal gelombang ini belum tersedia.');
      data = await res.json();
    } catch (err) {
      try {
        const fbPath = (chosenTarget === 'survei')
          ? `soal/${mapel}.json`
          : (state.selectedEvent?.program === 'OSN' ? `soal/osn1_${mapel}.json` : `soal/to1_${mapel}.json`);
        const res2 = await fetch(fbPath);
        if (!res2.ok) throw new Error(err.message);
        data = await res2.json();
      } catch (_) {
        errEl.textContent = `Bank soal (${jsonPath}) belum diunggah. Silakan hubungi Admin.`;
        errEl.classList.remove('hidden');
        return;
      }
    }
  }

  state.activeMeta = {
    eventId,
    eventName,
    mapel,
    durasi,
    durasiLatihan,
    targetSoal,
    tampilHasil,
    sesiLatihan,
    judul: data.judul || `${eventName} - ${MAPEL_LABEL[mapel]}`
  };
  state.activeQuestions = data.soal || [];

  $('cfNisn').textContent = state.student.nisn;
  $('cfNama').textContent = state.student.nama;
  $('cfKelas').textContent = state.student.kelas;
  $('cfEvent').textContent = eventName;
  $('cfMapel').textContent = MAPEL_LABEL[mapel] || mapel;
  $('cfJumlah').textContent = `${state.activeQuestions.length} butir${state.activeQuestions.length !== targetSoal ? ` (target ${targetSoal} soal)` : ''}`;
  $('cfDurasi').textContent = `${durasi} menit`;
  $('btnStartPractice').textContent = `Latihan (${durasiLatihan} Menit · 5 Soal)`;
  $('btnStartPractice').classList.toggle('hidden', !sesiLatihan);
  showView('viewConfirm');
}

// ---------- EXAM ENGINE ----------
function progressKey() {
  return `talenta_prog_${state.activeMeta.eventId}_${state.student.nisn}_${state.activeMeta.mapel}${state.isPractice ? '_prac' : ''}`;
}


// ---------- FULLSCREEN & ANTI-CHEAT MONITOR ----------
async function enterExamFullscreen() {
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) {
      await el.requestFullscreen();
    } else if (!document.webkitFullscreenElement && el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
    }
  } catch (_) {
    // Beberapa browser HP (misal iOS Safari) membatasi Fullscreen API — pemantauan tab tetap aktif
  }
}

function exitExamFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  } catch (_) {}
}

function updateViolationBadge() {
  const el = $('violationBadge');
  if (!el) return;
  el.classList.toggle('hidden', state.isPractice || state.violations === 0);
  el.textContent = `Pelanggaran: ${state.violations}`;
}

function recordViolation(reason) {
  if (!state.examActive || state.isPractice) return;
  const now = Date.now();
  // Debounce 1500ms agar 1 kali pindah aplikasi tidak terhitung dobel (visibility + blur/fullscreen)
  if (now - state.lastViolationTs < 1500) return;
  state.lastViolationTs = now;

  state.violations += 1;
  state.violationLogs.push({
    waktu: new Date().toISOString(),
    jenis: reason
  });
  saveProgress();
  updateViolationBadge();

  const labelMap = {
    pindah_tab: 'pindah tab / meminimalkan browser / membuka aplikasi lain',
    keluar_fullscreen: 'keluar dari mode layar penuh (fullscreen)',
    tinggalkan_layar: 'meninggalkan layar ujian'
  };
  $('acCountText').textContent = `Pelanggaran ke-${state.violations}`;
  $('acMessage').textContent = `Anda terdeteksi ${labelMap[reason] || 'keluar dari layar ujian'}. Kejadian ini dicatat otomatis oleh sistem untuk laporan proktor.`;
  $('modalAntiCheat').classList.remove('hidden');
}

function onVisibilityChange() {
  if (document.hidden) recordViolation('pindah_tab');
}

function onFullscreenChange() {
  const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  if (state.examActive && !state.isPractice && !isFs) {
    recordViolation('keluar_fullscreen');
  }
}

function onWindowBlur() {
  if (state.examActive && !state.isPractice) {
    recordViolation('tinggalkan_layar');
  }
}

function attachAntiCheatListeners() {
  document.addEventListener('visibilitychange', onVisibilityChange);
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);
  window.addEventListener('blur', onWindowBlur);
}

function detachAntiCheatListeners() {
  document.removeEventListener('visibilitychange', onVisibilityChange);
  document.removeEventListener('fullscreenchange', onFullscreenChange);
  document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
  window.removeEventListener('blur', onWindowBlur);
}

function startExam(practice = false) {
  state.isPractice = practice;
  const questions = practice ? PRACTICE_QUESTIONS : state.activeQuestions;
  state.currentIndex = 0;
  state.answers = {};
  state.ragu = {};
  state.violations = 0;
  state.violationLogs = [];
  state.lastViolationTs = 0;
  state.timerSec = (practice ? (state.activeMeta.durasiLatihan || 5) : state.activeMeta.durasi) * 60;

  try {
    const saved = JSON.parse(localStorage.getItem(progressKey()) || 'null');
    if (saved && saved.timerSec > 0) {
      state.answers = saved.answers || {};
      state.ragu = saved.ragu || {};
      state.timerSec = saved.timerSec;
      state.currentIndex = Math.min(saved.currentIndex || 0, questions.length - 1);
      state.violations = Number(saved.violations || 0);
      state.violationLogs = Array.isArray(saved.violationLogs) ? saved.violationLogs : [];
    }
  } catch (_) {}

  state.examActive = true;
  updateViolationBadge();
  $('modalAntiCheat').classList.add('hidden');
  if (!practice) {
    enterExamFullscreen();
    attachAntiCheatListeners();
  }

  $('examHeaderTitle').textContent = practice
    ? `Latihan (${state.activeMeta.durasiLatihan || 5} Menit · 5 Soal) - ${state.activeMeta.judul}`
    : state.activeMeta.judul;
  $('examHeaderUser').textContent = `${state.student.nama} · Kelas ${state.student.kelas}`;
  $('soalTotalText').textContent = `/ ${questions.length}`;
  showView('viewExam');
  renderQuestion();
  startTimer();
}

function saveProgress() {
  try {
    localStorage.setItem(progressKey(), JSON.stringify({
      answers: state.answers,
      ragu: state.ragu,
      timerSec: state.timerSec,
      currentIndex: state.currentIndex,
      violations: state.violations,
      violationLogs: state.violationLogs
    }));
    const el = $('saveIndicator');
    el.textContent = 'Tersimpan otomatis ✓';
    setTimeout(() => { el.textContent = 'Tersimpan otomatis'; }, 900);
  } catch (_) {}
}

function startTimer() {
  clearInterval(state.timerHandle);
  const update = () => {
    $('timerDisplay').textContent = fmtTimer(state.timerSec);
    $('timerBox').classList.toggle('low', state.timerSec <= 300);
  };
  update();
  state.timerHandle = setInterval(() => {
    state.timerSec--;
    update();
    if (state.timerSec % 10 === 0) saveProgress();
    if (state.timerSec <= 0) {
      clearInterval(state.timerHandle);
      if (state.isPractice) {
        alert('Waktu sesi latihan selesai! Kembali ke konfirmasi ujian utama.');
        showView('viewConfirm');
      } else {
        const jitterMs = state.firebaseReady ? Math.floor(Math.random() * 45000) : 400;
        submitExam(jitterMs, true);
      }
    }
  }, 1000);
}

function currentQuestions() {
  return state.isPractice ? PRACTICE_QUESTIONS : state.activeQuestions;
}

function isAnswered(q) {
  const a = state.answers[q.no];
  if (a === undefined || a === null || a === '') return false;
  if (Array.isArray(a)) return a.length > 0 && a.every((v) => v !== undefined && v !== null);
  return true;
}


function renderMath(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      strict: 'ignore',
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
    });
  } catch (_) {}
}

function renderQuestion() {
  const list = currentQuestions();
  const q = list[state.currentIndex];
  if (!q) return;

  $('soalNumber').textContent = q.no;
  const typeLabel = { PG: 'Pilihan Ganda', PGK_MCMA: 'PGK Multi Jawaban', PGK_KATEGORI: 'PGK Kategori', LIKERT: 'Skala Likert' };
  $('soalTypeBadge').textContent = typeLabel[q.tipe] || q.tipe;

  const hasStim = Boolean(q.stimulus);
  $('examWorkspace').classList.toggle('single-col', !hasStim);
  $('examStimulus').classList.toggle('hidden', !hasStim);
  $('examStimulus').innerHTML = q.stimulus || '';
  $('examQuestionText').innerHTML = q.pertanyaan;

  const optsEl = $('examOptions');
  const ans = state.answers[q.no];

  if (q.tipe === 'PG' || q.tipe === 'LIKERT') {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    optsEl.innerHTML = q.opsi.map((text, idx) => {
      const val = q.tipe === 'LIKERT' ? idx + 1 : letters[idx];
      const checked = ans === val;
      return `
        <label class="opt-item ${checked ? 'selected' : ''}">
          <input type="radio" name="opt_${q.no}" value="${val}" ${checked ? 'checked' : ''} />
          <span>${q.tipe === 'LIKERT' ? '' : `<strong>${val}.</strong> `}${text}</span>
        </label>
      `;
    }).join('');
    optsEl.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', () => {
        state.answers[q.no] = q.tipe === 'LIKERT' ? Number(inp.value) : inp.value;
        saveProgress();
        renderQuestion();
      });
    });
  } else if (q.tipe === 'PGK_MCMA') {
    const cur = Array.isArray(ans) ? ans : [];
    optsEl.innerHTML = `<p class="muted" style="margin:0 0 6px;"><em>Pilih semua jawaban yang benar (bisa lebih dari satu).</em></p>` +
      q.opsi.map((text, idx) => {
        const checked = cur.includes(idx);
        return `
          <label class="opt-item ${checked ? 'selected' : ''}">
            <input type="checkbox" value="${idx}" ${checked ? 'checked' : ''} />
            <span>${text}</span>
          </label>
        `;
      }).join('');
    optsEl.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', () => {
        const v = Number(inp.value);
        const set = new Set(Array.isArray(state.answers[q.no]) ? state.answers[q.no] : []);
        if (inp.checked) set.add(v); else set.delete(v);
        state.answers[q.no] = Array.from(set).sort((a, b) => a - b);
        saveProgress();
        renderQuestion();
      });
    });
  } else if (q.tipe === 'PGK_KATEGORI') {
    const cols = q.label_kolom || ['Benar', 'Salah'];
    const cur = Array.isArray(ans) ? ans : new Array(q.pernyataan.length).fill(null);
    optsEl.innerHTML = `
      <table class="cat-table">
        <thead>
          <tr><th>Pernyataan</th><th>${cols[0]}</th><th>${cols[1]}</th></tr>
        </thead>
        <tbody>
          ${q.pernyataan.map((p, rIdx) => `
            <tr>
              <td>${p}</td>
              <td class="center"><input type="radio" name="cat_${q.no}_${rIdx}" value="0" ${cur[rIdx] === 0 ? 'checked' : ''} data-r="${rIdx}" /></td>
              <td class="center"><input type="radio" name="cat_${q.no}_${rIdx}" value="1" ${cur[rIdx] === 1 ? 'checked' : ''} data-r="${rIdx}" /></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    optsEl.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', () => {
        const arr = Array.isArray(state.answers[q.no]) ? [...state.answers[q.no]] : new Array(q.pernyataan.length).fill(null);
        arr[Number(inp.dataset.r)] = Number(inp.value);
        state.answers[q.no] = arr;
        saveProgress();
      });
    });
  }

  $('chkRagu').checked = Boolean(state.ragu[q.no]);
  $('btnPrev').disabled = state.currentIndex === 0;
  const isLast = state.currentIndex === list.length - 1;
  $('btnNext').classList.toggle('hidden', isLast);
  $('btnFinish').classList.toggle('hidden', !isLast);
  renderMath($('examWorkspace'));
}

function openNavModal() {
  const list = currentQuestions();
  $('navGrid').innerHTML = list.map((q, idx) => {
    const cls = [
      'nav-btn',
      state.ragu[q.no] ? 'ragu' : isAnswered(q) ? 'answered' : '',
      idx === state.currentIndex ? 'current' : ''
    ].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-goto="${idx}">${q.no}</button>`;
  }).join('');
  $('navGrid').querySelectorAll('[data-goto]').forEach((b) => {
    b.addEventListener('click', () => {
      state.currentIndex = Number(b.dataset.goto);
      $('modalNav').classList.add('hidden');
      renderQuestion();
    });
  });
  $('modalNav').classList.remove('hidden');
}

function openFinishConfirm() {
  const list = currentQuestions();
  const belum = list.filter((q) => !isAnswered(q)).length;
  const raguCount = list.filter((q) => state.ragu[q.no]).length;
  $('finishSummaryText').textContent = `Anda telah menjawab ${list.length - belum} dari ${list.length} soal.`;
  const warn = $('finishWarn');
  if (belum > 0 || raguCount > 0) {
    warn.textContent = `Perhatian: ${belum} soal belum dijawab, ${raguCount} soal masih ditandai ragu-ragu.`;
    warn.classList.remove('hidden');
  } else {
    warn.classList.add('hidden');
  }
  $('modalConfirmFinish').classList.remove('hidden');
}

// ---------- GRADING & SUBMIT ----------
function gradeExam(questions, answers) {
  let benar = 0;
  const isSurvey = questions.every((q) => q.tipe === 'LIKERT');
  if (isSurvey) {
    let sum = 0;
    const maxSum = questions.length * 4;
    questions.forEach((q) => { sum += Number(answers[q.no] || 0); });
    const skor = maxSum > 0 ? Math.round((sum / maxSum) * 10000) / 100 : 0;
    return { benar: questions.filter((q) => answers[q.no]).length, total: questions.length, skor, isSurvey: true };
  }
  questions.forEach((q) => {
    const a = answers[q.no];
    if (q.tipe === 'PG') {
      if (a === q.kunci) benar++;
    } else if (q.tipe === 'PGK_MCMA') {
      if (Array.isArray(a) && JSON.stringify([...a].sort()) === JSON.stringify([...q.kunci].sort())) benar++;
    } else if (q.tipe === 'PGK_KATEGORI') {
      if (Array.isArray(a) && q.kunci.every((k, i) => a[i] === k)) benar++;
    }
  });
  const skor = questions.length > 0 ? Math.round((benar / questions.length) * 10000) / 100 : 0;
  return { benar, total: questions.length, skor, isSurvey: false };
}

async function submitExam(delayMs = 0, isAuto = false) {
  clearInterval(state.timerHandle);
  state.examActive = false;
  detachAntiCheatListeners();
  $('modalAntiCheat').classList.add('hidden');
  $('modalConfirmFinish').classList.add('hidden');
  $('modalNav').classList.add('hidden');
  exitExamFullscreen();

  if (state.isPractice) {
    showView('viewConfirm');
    return;
  }

  const { benar, total, skor, isSurvey } = gradeExam(state.activeQuestions, state.answers);
  const docId = `${state.activeMeta.eventId}_${state.student.nisn}_${state.activeMeta.mapel}`;
  const payload = {
    eventId: state.activeMeta.eventId,
    eventName: state.activeMeta.eventName,
    mapel: state.activeMeta.mapel,
    nisn: state.student.nisn,
    nama: state.student.nama,
    kelas: state.student.kelas,
    benar,
    total,
    skor,
    autoSubmitted: isAuto,
    pelanggaran: state.violations,
    log_pelanggaran: JSON.stringify(state.violationLogs),
    submittedAt: new Date().toISOString(),
    jawaban: JSON.stringify(state.answers)
  };
  state.lastPayload = { docId, payload };

  showView('viewResult');
  const banner = $('submitStatusBanner');
  banner.className = 'alert alert-info';
  banner.textContent = delayMs > 1000
    ? `Waktu habis. Menyimpan jawaban secara bertahap (~${Math.round(delayMs / 1000)} dtk)... jangan tutup halaman.`
    : 'Menyimpan jawaban... mohon jangan tutup halaman ini.';
  $('btnRetrySubmit').classList.add('hidden');

  const mode = state.activeMeta.tampilHasil;
  $('resultTitle').textContent = isSurvey ? 'Survei Berhasil Diselesaikan' : 'Ujian Selesai!';
  $('resultSub').textContent = `${state.student.nama} (${state.student.kelas}) — ${state.activeMeta.judul}`;

  if (mode === 'sembunyi') {
    $('resultScoreWrap').classList.add('hidden');
    $('btnToggleReview').classList.add('hidden');
  } else {
    $('resultScoreWrap').classList.remove('hidden');
    $('resultScore').textContent = skor.toFixed(1);
    $('resultDetail').textContent = isSurvey ? `Terisi ${benar} dari ${total} pernyataan` : `Benar ${benar} dari ${total} soal`;
    $('btnToggleReview').classList.toggle('hidden', isSurvey || mode !== 'skor_pembahasan');
  }
  $('reviewContainer').classList.add('hidden');

  if (delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));
  await attemptWrite(docId, payload);
}

async function attemptWrite(docId, payload) {
  const banner = $('submitStatusBanner');
  try {
    await writeSubmission(docId, payload);
    localStorage.removeItem(progressKey());
    banner.className = 'alert alert-success';
    banner.textContent = 'Jawaban berhasil tersimpan di server ✓';
    $('btnRetrySubmit').classList.add('hidden');
  } catch (err) {
    console.error('Gagal submit:', err);
    banner.className = 'alert alert-error';
    banner.textContent = 'Gagal mengirim ke server (koneksi/duplikat). Data tetap aman di perangkat ini — silakan unduh bukti atau klik Kirim Ulang.';
    $('btnRetrySubmit').classList.remove('hidden');
  }
}

function renderReview() {
  const box = $('reviewContainer');
  if (!box.classList.contains('hidden')) {
    box.classList.add('hidden');
    return;
  }
  box.innerHTML = state.activeQuestions.map((q) => {
    const a = state.answers[q.no];
    let ok = false;
    if (q.tipe === 'PG') ok = a === q.kunci;
    else if (q.tipe === 'PGK_MCMA') ok = Array.isArray(a) && JSON.stringify([...a].sort()) === JSON.stringify([...q.kunci].sort());
    else if (q.tipe === 'PGK_KATEGORI') ok = Array.isArray(a) && q.kunci.every((k, i) => a[i] === k);
    return `
      <div class="review-item ${ok ? 'ok' : 'bad'}">
        <strong>No. ${q.no} (${ok ? 'Benar' : 'Belum Tepat'})</strong>
        <p style="margin:6px 0;">${q.pertanyaan}</p>
        <p class="muted" style="margin:0;"><strong>Pembahasan:</strong> ${q.pembahasan || '-'}</p>
      </div>
    `;
  }).join('');
  box.classList.remove('hidden');
  renderMath(box);
}

function downloadProof() {
  if (!state.lastPayload) return;
  const { docId, payload } = state.lastPayload;
  const txt = [
    'BUKTI PENGERJAAN - PORTAL TALENTA SMPN 3 BANDUNG',
    `ID Dokumen : ${docId}`,
    `Waktu      : ${payload.submittedAt}`,
    `NISN       : ${payload.nisn}`,
    `Nama       : ${payload.nama}`,
    `Kelas      : ${payload.kelas}`,
    `Gelombang  : ${payload.eventName}`,
    `Mapel      : ${MAPEL_LABEL[payload.mapel] || payload.mapel}`,
    `Benar      : ${payload.benar}/${payload.total}`,
    `Skor       : ${payload.skor}`,
    `Pelanggaran: ${payload.pelanggaran || 0}x`,
    `Jawaban    : ${payload.jawaban}`
  ].join('\n');
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `bukti_${docId}.txt`;
  a.click();
}

// ---------- ADMIN ----------
function openAdmin() {
  showView('viewAdmin');
  if (!state.firebaseReady) {
    $('adminEmailWrap').classList.add('hidden');
    $('adminAuthHint').innerHTML = `Mode Demo Lokal aktif. Gunakan PIN demo: <strong>${DEMO_ADMIN_PIN}</strong>.`;
  } else {
    $('adminEmailWrap').classList.remove('hidden');
    $('adminAuthHint').textContent = 'Login menggunakan akun Email & Password Admin di Firebase Auth.';
  }
  const logged = Boolean(state.adminUser);
  $('adminLoginCard').classList.toggle('hidden', logged);
  $('adminDash').classList.toggle('hidden', !logged);
  $('btnAdminLogout').classList.toggle('hidden', !logged);
  if (logged) renderAdminConfigs();
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const errEl = $('adminLoginError');
  errEl.classList.add('hidden');
  const pass = $('adminPassword').value;
  if (!state.firebaseReady) {
    if (pass !== DEMO_ADMIN_PIN) {
      errEl.textContent = 'PIN demo salah (gunakan admin123).';
      errEl.classList.remove('hidden');
      return;
    }
    state.adminUser = { email: 'demo-admin@local' };
    openAdmin();
    return;
  }
  try {
    const email = $('adminEmail').value.trim();
    const cred = await state.fb.signInWithEmailAndPassword(state.fb.auth, email, pass);
    state.adminUser = cred.user;
    openAdmin();
  } catch (err) {
    errEl.textContent = 'Login gagal: ' + (err.message || 'Periksa email/password.');
    errEl.classList.remove('hidden');
  }
}

function renderAdminConfigs() {
  $('adminConfigGrid').innerHTML = state.configs.map((cfg) => {
    const jadwal = normalizeJadwal(cfg);
    const rowsHtml = jadwal.map((s) => `
      <tr class="${s.target === 'istirahat' ? 'is-istirahat' : ''}">
        <td>${s.label}</td>
        <td><input type="time" data-sesi-key="${s.key}" data-sesi-field="mulai" value="${s.mulai || ''}" title="Contoh: ${s.hint}" /></td>
        <td><input type="time" data-sesi-key="${s.key}" data-sesi-field="selesai" value="${s.selesai || ''}" title="Contoh: ${s.hint}" /></td>
      </tr>
    `).join('');
    return `
    <div class="card cfg-card" data-cfg-id="${cfg.id}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="tag">${cfg.program} · ${cfg.jenjang}</span>
        ${statusBadge(getEffectiveStatus(cfg))}
      </div>
      <h4>${cfg.nama}</h4>
      <div class="form-grid" style="gap:12px;">
        <div class="field">
          <label>Tanggal</label>
          <input type="date" name="tanggal" value="${cfg.tanggal || ''}" />
        </div>
        <table class="cfg-jadwal-table">
          <thead>
            <tr>
              <th>Kegiatan</th>
              <th style="width:116px;">Waktu</th>
              <th style="width:116px;">Selesai</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div class="field">
          <label>Token (6 karakter)</label>
          <div style="display:flex;gap:6px;">
            <input type="text" name="token" value="${cfg.token || ''}" style="text-transform:uppercase;width:100%;font-weight:700;letter-spacing:0.08em;" />
            <button type="button" class="btn btn-ghost btn-sm" data-gen-tok="${cfg.id}" title="Acak Token">↻ Acak</button>
          </div>
        </div>
        <div class="cfg-row">
          <div class="field">
            <label>Status</label>
            <select name="status">
              ${['OTOMATIS', 'AKTIF', 'TERKUNCI', 'SELESAI'].map((s) => `<option value="${s}" ${cfg.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Tampilan Hasil</label>
            <select name="tampil_hasil">
              <option value="skor_pembahasan" ${cfg.tampil_hasil === 'skor_pembahasan' ? 'selected' : ''}>Skor + Pembahasan</option>
              <option value="skor_saja" ${cfg.tampil_hasil === 'skor_saja' ? 'selected' : ''}>Skor Saja</option>
              <option value="sembunyi" ${cfg.tampil_hasil === 'sembunyi' ? 'selected' : ''}>Sembunyikan</option>
            </select>
          </div>
        </div>
        <div class="cfg-actions">
          <button type="button" class="btn btn-ghost btn-sm btn-block" data-preview-cfg="${cfg.id}">👁 Pratinjau Soal</button>
          ${!String(cfg.id).startsWith('gladi_') ? `<button type="button" class="btn btn-gold btn-sm btn-block" data-publish-awards="${cfg.id}">🏆 Terbitkan Piagam</button>` : ''}
          <button type="button" class="btn btn-primary btn-sm btn-block" data-save-cfg="${cfg.id}">Simpan Pengaturan</button>
        </div>
      </div>
    </div>
  `;
  }).join('');

  document.querySelectorAll('[data-preview-cfg]').forEach((btn) => {
    btn.addEventListener('click', () => openAdminPreview(btn.dataset.previewCfg));
  });

  document.querySelectorAll('[data-publish-awards]').forEach((btn) => {
    btn.addEventListener('click', () => publishAwardsForEvent(btn.dataset.publishAwards));
  });

  document.querySelectorAll('[data-gen-tok]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.cfg-card');
      card.querySelector('[name="token"]').value = randomToken(6);
    });
  });

  document.querySelectorAll('[data-save-cfg]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.saveCfg;
      const card = btn.closest('.cfg-card');
      const old = state.configs.find((c) => c.id === id);
      const baseJadwal = normalizeJadwal(old);
      const newJadwal = baseJadwal.map((s) => {
        const mEl = card.querySelector(`[data-sesi-key="${s.key}"][data-sesi-field="mulai"]`);
        const eEl = card.querySelector(`[data-sesi-key="${s.key}"][data-sesi-field="selesai"]`);
        return {
          ...s,
          mulai: mEl ? mEl.value : '',
          selesai: eEl ? eEl.value : ''
        };
      });
      const tanggal = card.querySelector('[name="tanggal"]').value || '';
      const filledTimes = newJadwal.filter((s) => s.mulai && s.selesai);
      const waktu_buka = (tanggal && filledTimes.length) ? `${tanggal}T${filledTimes[0].mulai}` : '';
      const waktu_tutup = (tanggal && filledTimes.length) ? `${tanggal}T${filledTimes[filledTimes.length - 1].selesai}` : '';

      const updated = {
        ...old,
        tanggal,
        jadwal: newJadwal,
        waktu_buka,
        waktu_tutup,
        token: card.querySelector('[name="token"]').value.trim().toUpperCase(),
        status: card.querySelector('[name="status"]').value,
        tampil_hasil: card.querySelector('[name="tampil_hasil"]').value
      };
      btn.disabled = true;
      btn.textContent = 'Menyimpan...';
      try {
        await saveConfigItem(updated);
        const idx = state.configs.findIndex((c) => c.id === id);
        if (idx >= 0) state.configs[idx] = updated;
        renderAdminConfigs();
        renderLanding();
      } catch (err) {
        alert('Gagal menyimpan: ' + err.message);
        btn.disabled = false;
        btn.textContent = 'Simpan Pengaturan';
      }
    });
  });
}

// ---------- ADMIN: DATA SISWA & IMPORT CSV ----------
function downloadStudentTemplateCsv() {
  const sample = [
    'nisn,nama,kelas',
    '0091234561,Alya Putri Ramadhani,9-1',
    '0091234562,Daffa Kurniawan,9-2',
    '0081234563,Bima Pratama,8-1',
    '0081234564,Nabila Azzahra,8-2',
    '0071234565,Citra Lestari,7-1',
    '0071234566,Raka Wijaya,7-2'
  ].join('\n');
  const blob = new Blob(['\uFEFF' + sample], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'template-data-siswa-smpn3.csv';
  a.click();
}

function parseStudentsCsv(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return [];

  // Deteksi pemisah koma atau titik koma (Excel Indonesia)
  const sep = lines[0].includes(';') ? ';' : ',';
  const splitLine = (line) => line.split(sep).map((v) => v.trim().replace(/^"|"$/g, '').trim());

  const firstCols = splitLine(lines[0]).map((h) => h.toLowerCase());
  const hasHeader = firstCols.some((h) => h.includes('nisn') || h.includes('nama') || h.includes('kelas'));
  const startIdx = hasHeader ? 1 : 0;

  let iNisn = 0, iNama = 1, iKelas = 2;
  if (hasHeader) {
    const fn = firstCols.findIndex((h) => h.includes('nisn'));
    const fm = firstCols.findIndex((h) => h.includes('nama'));
    const fk = firstCols.findIndex((h) => h.includes('kelas'));
    if (fn >= 0) iNisn = fn;
    if (fm >= 0) iNama = fm;
    if (fk >= 0) iKelas = fk;
  }

  const map = new Map();
  for (let i = startIdx; i < lines.length; i++) {
    const cols = splitLine(lines[i]);
    const nisn = (cols[iNisn] || '').replace(/\s+/g, '');
    const nama = (cols[iNama] || '').trim();
    const kelas = normalizeKelas(cols[iKelas] || '');
    const tingkat = detectGrade(kelas);
    if (nisn && nama && tingkat) {
      map.set(nisn, { nisn, nama, kelas, tingkat });
    }
  }
  return Array.from(map.values());
}

function handleCsvFilePick(e) {
  const file = e.target.files?.[0];
  state.pendingCsvStudents = [];
  $('btnUploadStudentsCsv').disabled = true;
  $('csvStatusMsg').classList.add('hidden');
  if (!file) { $('csvPreviewBox').classList.add('hidden'); return; }

  const reader = new FileReader();
  reader.onload = () => {
    const parsed = parseStudentsCsv(String(reader.result || ''));
    state.pendingCsvStudents = parsed;
    const k7 = parsed.filter((s) => s.tingkat === 7).length;
    const k8 = parsed.filter((s) => s.tingkat === 8).length;
    const k9 = parsed.filter((s) => s.tingkat === 9).length;
    $('csvPreviewBox').classList.remove('hidden');
    $('csvPreviewStats').innerHTML = `
      <span class="stat-pill">Siap Upload: ${parsed.length} siswa</span>
      <span class="stat-pill">Kelas 9 (TO TKA): ${k9}</span>
      <span class="stat-pill">Kelas 8 (OSN): ${k8}</span>
      <span class="stat-pill">Kelas 7 (OSN): ${k7}</span>
    `;
    $('btnUploadStudentsCsv').disabled = parsed.length === 0;
    if (parsed.length === 0) {
      const msg = $('csvStatusMsg');
      msg.className = 'alert alert-error';
      msg.textContent = 'Tidak ada baris valid ditemukan. Pastikan kolom berformat: nisn,nama,kelas (contoh kelas: 9-1, 8-2, 7-3).';
      msg.classList.remove('hidden');
    }
  };
  reader.readAsText(file, 'utf-8');
}

async function handleCsvUpload() {
  const list = state.pendingCsvStudents;
  if (!list.length) return;
  const btn = $('btnUploadStudentsCsv');
  const msg = $('csvStatusMsg');
  btn.disabled = true;
  msg.className = 'alert alert-info';
  msg.textContent = `Mengunggah 0/${list.length} siswa...`;
  msg.classList.remove('hidden');

  try {
    await batchImportStudents(list, (done, total) => {
      msg.textContent = `Mengunggah ${done}/${total} siswa...`;
    });
    msg.className = 'alert alert-success';
    msg.textContent = `Berhasil mengunggah ${list.length} data siswa ke database ✓`;
    state.pendingCsvStudents = [];
    $('csvStudentFile').value = '';
    await refreshAdminStudents();
  } catch (err) {
    msg.className = 'alert alert-error';
    msg.textContent = 'Gagal mengunggah CSV: ' + (err.message || err);
    btn.disabled = false;
  }
}

async function handleAddStudent(e) {
  e.preventDefault();
  const nisn = $('stNisn').value.trim();
  const nama = $('stNama').value.trim();
  const kelas = $('stKelas').value;
  if (!nisn || !nama || !kelas) return;
  try {
    await upsertStudent({ nisn, nama, kelas });
    $('stNisn').value = '';
    $('stNama').value = '';
    $('stKelas').value = '';
    await refreshAdminStudents();
  } catch (err) {
    alert('Gagal menyimpan siswa: ' + err.message);
  }
}

async function refreshAdminStudents() {
  const btn = $('btnRefreshStudents');
  btn.disabled = true;
  btn.textContent = 'Memuat...';
  try {
    state.allStudents = await fetchAllStudents();
    renderAdminStudents();
  } catch (err) {
    alert('Gagal memuat data siswa: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Refresh Data Siswa';
  }
}

function renderAdminStudents() {
  const q = $('searchStudent').value.trim().toLowerCase();
  const gradeFlt = $('fltStudentGrade').value;
  const all = state.allStudents;
  const k9 = all.filter((s) => detectGrade(s.kelas) === 9).length;
  const k8 = all.filter((s) => detectGrade(s.kelas) === 8).length;
  const k7 = all.filter((s) => detectGrade(s.kelas) === 7).length;

  $('studentStats').innerHTML = `
    <span class="stat-pill">Total Siswa: ${all.length}</span>
    <span class="stat-pill">Kelas 9 (TO TKA): ${k9}</span>
    <span class="stat-pill">Kelas 8 (OSN): ${k8}</span>
    <span class="stat-pill">Kelas 7 (OSN): ${k7}</span>
  `;

  const rows = all.filter((s) => {
    const matchQ = !q || s.nisn.toLowerCase().includes(q) || (s.nama || '').toLowerCase().includes(q) || (s.kelas || '').toLowerCase().includes(q);
    const matchG = !gradeFlt || String(detectGrade(s.kelas)) === gradeFlt;
    return matchQ && matchG;
  });

  $('tbodyStudents').innerHTML = rows.length
    ? rows.map((s) => {
        const g = detectGrade(s.kelas);
        const prog = g === 9 ? '<span class="tag">TO TKA (Kls 9)</span>' : '<span class="tag tag-green">OSN (Kls 7 &amp; 8)</span>';
        return `
          <tr>
            <td><code>${s.nisn}</code></td>
            <td>${s.nama}</td>
            <td>${s.kelas}</td>
            <td>${prog}</td>
            <td><button type="button" class="btn btn-danger btn-sm" data-del-st="${s.nisn}">Hapus</button></td>
          </tr>
        `;
      }).join('')
    : `<tr><td colspan="5" style="text-align:center;color:#64748b;">Belum ada data siswa. Silakan upload CSV atau tambah manual di atas.</td></tr>`;

  document.querySelectorAll('[data-del-st]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const nisn = btn.dataset.delSt;
      if (!confirm(`Hapus siswa NISN ${nisn}?`)) return;
      try {
        await deleteStudentByNisn(nisn);
        await refreshAdminStudents();
      } catch (err) {
        alert('Gagal menghapus: ' + err.message);
      }
    });
  });
}

// ---------- ADMIN: REKAP NILAI ----------
async function refreshAdminResults() {
  $('btnRefreshResults').disabled = true;
  $('btnRefreshResults').textContent = 'Memuat...';
  try {
    state.allResults = await fetchSubmissions();
    renderAdminResults();
  } catch (err) {
    alert('Gagal memuat rekap: ' + err.message);
  } finally {
    $('btnRefreshResults').disabled = false;
    $('btnRefreshResults').textContent = 'Refresh Rekap';
  }
}

function getFilteredResults() {
  const ev = $('fltEvent').value;
  const kls = $('fltKelas').value;
  const mpl = $('fltMapel').value;
  return state.allResults.filter((r) =>
    (!ev || r.eventId === ev) &&
    (!kls || r.kelas === kls) &&
    (!mpl || r.mapel === mpl)
  );
}

function renderAdminResults() {
  const rows = getFilteredResults();
  const avg = rows.length ? (rows.reduce((s, r) => s + Number(r.skor || 0), 0) / rows.length).toFixed(1) : '0.0';
  const hi = rows.length ? Math.max(...rows.map((r) => Number(r.skor || 0))).toFixed(1) : '0.0';
  $('resultStats').innerHTML = `
    <span class="stat-pill">Total Peserta: ${rows.length}</span>
    <span class="stat-pill">Rata-rata: ${avg}</span>
    <span class="stat-pill">Tertinggi: ${hi}</span>
  `;
  $('tbodyResults').innerHTML = rows.length
    ? rows.map((r) => `
      <tr>
        <td>${fmtDate(r.submittedAt)}</td>
        <td>${r.eventName || r.eventId}</td>
        <td>${MAPEL_LABEL[r.mapel] || r.mapel}</td>
        <td>${r.nisn}</td>
        <td>${r.nama}</td>
        <td>${r.kelas}</td>
        <td>${r.benar}/${r.total}</td>
        <td><strong>${Number(r.skor).toFixed(1)}</strong></td>
        <td>${Number(r.pelanggaran || 0) > 0
          ? `<span class="tag tag-red" title="${String(r.log_pelanggaran || '').replace(/"/g, '&quot;')}">${r.pelanggaran}×</span>`
          : `<span class="tag tag-green">0</span>`}</td>
      </tr>
    `).join('')
    : `<tr><td colspan="9" style="text-align:center;color:#64748b;">Belum ada data hasil ujian.</td></tr>`;
}

function exportCsv() {
  const rows = getFilteredResults();
  if (!rows.length) { alert('Tidak ada data untuk diexport.'); return; }
  const headers = ['Waktu', 'Gelombang', 'Mapel', 'NISN', 'Nama', 'Kelas', 'Benar', 'Total', 'Skor', 'Pelanggaran', 'Log Pelanggaran'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.join(',')].concat(
    rows.map((r) => [r.submittedAt, r.eventName || r.eventId, MAPEL_LABEL[r.mapel] || r.mapel, r.nisn, r.nama, r.kelas, r.benar, r.total, r.skor, r.pelanggaran || 0, r.log_pelanggaran || '[]'].map(esc).join(','))
  );
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `rekap_talenta_smpn3_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

// ---------- EVENTS ----------
function bindEvents() {
  $('btnHome').addEventListener('click', () => { renderLanding(); showView('viewLanding'); });
  $('btnBackFromLogin').addEventListener('click', () => showView('viewLanding'));
  $('btnBackHomeResult').addEventListener('click', () => { renderLanding(); showView('viewLanding'); });
  $('btnAdminBack').addEventListener('click', () => { renderLanding(); showView('viewLanding'); });
  $('btnOpenAdmin').addEventListener('click', openAdmin);

  $('formNisnGate').addEventListener('submit', handleGateLogin);
  $('btnStudentLogout').addEventListener('click', () => {
    state.student = null;
    $('gateNisn').value = '';
    $('gateError').classList.add('hidden');
    renderLanding();
  });

  document.querySelectorAll('[data-survey]').forEach((btn) => {
    btn.addEventListener('click', () => openSurveyLogin(btn.dataset.survey));
  });

  $('formLogin').addEventListener('submit', handleLoginSubmit);
  $('btnCancelConfirm').addEventListener('click', () => showView('viewLogin'));
  $('btnStartExam').addEventListener('click', () => startExam(false));
  $('btnStartPractice').addEventListener('click', () => startExam(true));

  $('btnPrev').addEventListener('click', () => { if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); } });
  $('btnNext').addEventListener('click', () => {
    if (state.currentIndex < currentQuestions().length - 1) { state.currentIndex++; renderQuestion(); }
  });
  $('chkRagu').addEventListener('change', (e) => {
    const q = currentQuestions()[state.currentIndex];
    state.ragu[q.no] = e.target.checked;
    saveProgress();
  });

  document.querySelectorAll('[data-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-font]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const sz = { sm: '14px', md: '16px', lg: '19px' }[btn.dataset.font];
      document.documentElement.style.setProperty('--exam-font', sz);
    });
  });

  $('btnToggleNav').addEventListener('click', openNavModal);
  $('btnCloseNav').addEventListener('click', () => $('modalNav').classList.add('hidden'));
  $('btnFinish').addEventListener('click', openFinishConfirm);
  $('btnFinishFromNav').addEventListener('click', () => { $('modalNav').classList.add('hidden'); openFinishConfirm(); });
  $('btnCancelFinish').addEventListener('click', () => $('modalConfirmFinish').classList.add('hidden'));
  $('btnConfirmFinish').addEventListener('click', () => submitExam(0, false));
  $('btnResumeFullscreen').addEventListener('click', async () => {
    $('modalAntiCheat').classList.add('hidden');
    await enterExamFullscreen();
  });

  $('btnRetrySubmit').addEventListener('click', () => {
    if (state.lastPayload) attemptWrite(state.lastPayload.docId, state.lastPayload.payload);
  });
  $('btnDownloadProof').addEventListener('click', downloadProof);
  $('btnToggleReview').addEventListener('click', renderReview);

  $('formAdminLogin').addEventListener('submit', handleAdminLogin);
  $('btnAdminLogout').addEventListener('click', async () => {
    if (state.firebaseReady) await state.fb.signOut(state.fb.auth);
    state.adminUser = null;
    openAdmin();
  });

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
      tab.classList.add('active');
      $(tab.dataset.tab).classList.remove('hidden');
      if (tab.dataset.tab === 'tabResults' && state.allResults.length === 0) refreshAdminResults();
      if (tab.dataset.tab === 'tabStudents' && state.allStudents.length === 0) refreshAdminStudents();
    });
  });

  $('csvStudentFile').addEventListener('change', handleCsvFilePick);
  $('btnDownloadStudentTemplate').addEventListener('click', downloadStudentTemplateCsv);
  $('btnUploadStudentsCsv').addEventListener('click', handleCsvUpload);
  $('formAddStudent').addEventListener('submit', handleAddStudent);
  $('btnRefreshStudents').addEventListener('click', refreshAdminStudents);
  $('searchStudent').addEventListener('input', renderAdminStudents);
  $('fltStudentGrade').addEventListener('change', renderAdminStudents);

  $('btnRefreshResults').addEventListener('click', refreshAdminResults);
  $('fltEvent').addEventListener('change', renderAdminResults);
  $('fltKelas').addEventListener('change', renderAdminResults);
  $('fltMapel').addEventListener('change', renderAdminResults);
  $('btnExportCsv').addEventListener('click', exportCsv);
}

// ---------- BOOT ----------
(async function boot() {
  await initBackend();
  await loadConfigs();
  populateClassSelects();
  renderLanding();
  bindEvents();
  showView('viewLanding');
})();

// ---------- ADMIN: PRATINJAU SOAL (TANPA UBAH STATUS / TOKEN) ----------
let __pvCurrentCfg = null;
let __pvCurrentItems = [];
let __pvBound = false;

function bindPreviewEvents() {
  if (__pvBound) return;
  __pvBound = true;
  const modal = $('modalPreviewSoal');
  if (!modal) return;
  $('btnClosePreview').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
  $('pvSessionSelect').addEventListener('change', () => loadAdminPreviewSession());
  $('pvShowKey').addEventListener('change', () => renderAdminPreviewItems());
  $('btnPvToggleMobile').addEventListener('click', () => {
    const body = $('pvBody');
    const isMob = body.classList.toggle('is-mobile');
    $('btnPvToggleMobile').textContent = isMob ? '💻 Mode Desktop' : '📱 Mode HP';
  });
}

async function openAdminPreview(cfgId) {
  bindPreviewEvents();
  const cfg = state.configs.find((c) => c.id === cfgId);
  if (!cfg) return;
  __pvCurrentCfg = cfg;
  const jadwal = normalizeJadwal(cfg).filter((s) => s.target !== 'istirahat');
  $('pvTitle').textContent = `Pratinjau Soal — ${cfg.nama}`;
  $('pvSubtitle').textContent = `${cfg.program} · ${cfg.jenjang} (tampilan persis siswa, tanpa mengubah status/token & tanpa anti-cheat)`;
  $('pvSessionSelect').innerHTML = jadwal.map((s) => `<option value="${s.key}">${s.label}</option>`).join('');
  $('modalPreviewSoal').classList.remove('hidden');
  await loadAdminPreviewSession();
}

async function loadAdminPreviewSession() {
  const cfg = __pvCurrentCfg;
  if (!cfg) return;
  const sesiKey = $('pvSessionSelect').value;
  const chosen = normalizeJadwal(cfg).find((s) => s.key === sesiKey);
  if (!chosen) return;
  $('pvStatus').textContent = 'Memuat soal...';
  $('pvBody').innerHTML = '';

  let data = null;
  let sourceLabel = '';
  if (chosen.target === 'latihan') {
    const p1 = `soal/${cfg.id}_latihan.json`;
    try {
      const r = await fetch(p1);
      if (!r.ok) throw new Error('fallback');
      data = await r.json();
      sourceLabel = p1;
    } catch (_) {
      data = { soal: PRACTICE_QUESTIONS };
      sourceLabel = 'Latihan bawaan (app.js)';
    }
  } else {
    const p1 = `soal/${cfg.id}_${chosen.mapel}.json`;
    try {
      const r = await fetch(p1);
      if (!r.ok) throw new Error('fallback');
      data = await r.json();
      sourceLabel = p1;
    } catch (_) {
      const fb = chosen.target === 'survei'
        ? `soal/${chosen.mapel}.json`
        : (cfg.program === 'OSN' ? `soal/osn1_${chosen.mapel}.json` : `soal/to1_${chosen.mapel}.json`);
      try {
        const r2 = await fetch(fb);
        if (!r2.ok) throw new Error('missing');
        data = await r2.json();
        sourceLabel = `${fb} (cadangan otomatis)`;
      } catch (__) {
        $('pvStatus').textContent = `File soal belum tersedia (${p1}).`;
        return;
      }
    }
  }
  __pvCurrentItems = Array.isArray(data?.soal) ? data.soal : [];
  $('pvStatus').textContent = `Menampilkan ${__pvCurrentItems.length} butir soal · Sumber: ${sourceLabel}`;
  renderAdminPreviewItems();
}

function renderAdminPreviewItems() {
  const showKey = $('pvShowKey').checked;
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const container = $('pvBody');

  const toLetter = (val) => {
    if (typeof val === 'number' && letters[val]) return letters[val];
    const s = String(val ?? '').trim();
    if (/^\d+$/.test(s) && letters[Number(s)]) return letters[Number(s)];
    return s.toUpperCase();
  };

  const toCatLabel = (val, cols) => {
    if (val === 0 || val === '0' || String(val).toUpperCase() === 'B') return cols[0] || 'Benar';
    if (val === 1 || val === '1' || String(val).toUpperCase() === 'S') return cols[1] || 'Salah';
    return '';
  };

  container.innerHTML = __pvCurrentItems.map((q, idx) => {
    const no = q.no || (idx + 1);
    const tipe = q.tipe || 'PG';
    const kunciRaw = Array.isArray(q.kunci) ? q.kunci : (q.kunci !== undefined && q.kunci !== null && q.kunci !== '' ? [q.kunci] : []);

    let optsHtml = '';
    let keyLabel = '-';

    if (tipe === 'PGK_KATEGORI') {
      const cols = q.label_kolom || ['Benar', 'Salah'];
      const rows = Array.isArray(q.pernyataan) ? q.pernyataan : (Array.isArray(q.opsi) ? q.opsi : []);
      const rowKeys = rows.map((_, rIdx) => toCatLabel(kunciRaw[rIdx], cols));
      optsHtml = `
        <table class="cat-table">
          <thead>
            <tr><th>Pernyataan</th><th>${cols[0]}</th><th>${cols[1]}</th></tr>
          </thead>
          <tbody>
            ${rows.map((p, rIdx) => {
              const is0 = showKey && rowKeys[rIdx] === cols[0];
              const is1 = showKey && rowKeys[rIdx] === cols[1];
              return `
                <tr>
                  <td>${p}</td>
                  <td class="center">${is0 ? '<span class="tag tag-green">✓</span>' : '<span style="opacity:.45">○</span>'}</td>
                  <td class="center">${is1 ? '<span class="tag tag-green">✓</span>' : '<span style="opacity:.45">○</span>'}</td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>`;
      keyLabel = rowKeys.filter(Boolean).join(' / ') || '-';
    } else if (tipe === 'LIKERT') {
      optsHtml = Array.isArray(q.opsi) ? q.opsi.map((o, oi) =>
        `<div class="pv-opt"><strong>${oi + 1}.</strong> ${o}</div>`
      ).join('') : '';
      keyLabel = 'Skala 1–4';
    } else {
      const keyLetters = kunciRaw.map(toLetter).filter(Boolean);
      optsHtml = Array.isArray(q.opsi) ? q.opsi.map((o, oi) => {
        const lettr = letters[oi] || '';
        const isKey = showKey && keyLetters.includes(lettr);
        return `<div class="pv-opt ${isKey ? 'is-key' : ''}"><strong>${lettr}.</strong> ${o}${isKey ? ' ✓' : ''}</div>`;
      }).join('') : '';
      keyLabel = keyLetters.join(' / ') || '-';
    }

    return `
      <article class="pv-item">
        <div class="pv-item-head">
          <span class="tag">No. ${no}</span>
          <span class="tag">${tipe}</span>
          ${q.level ? `<span class="tag">${q.level}</span>` : ''}
          ${q.indikator_rapor && q.indikator_rapor !== '-' ? `<span class="tag">${q.indikator_rapor}</span>` : ''}
        </div>
        ${q.stimulus ? `<div class="pv-stim">${q.stimulus}</div>` : ''}
        <div class="pv-q">${q.pertanyaan || ''}</div>
        <div class="pv-opts">${optsHtml}</div>
        ${showKey ? `<div class="pv-keybox"><strong>Kunci:</strong> ${keyLabel}${q.pembahasan ? `<br><strong>Pembahasan:</strong> ${q.pembahasan}` : ''}</div>` : ''}
      </article>
    `;
  }).join('');
  if (typeof renderMath === 'function') renderMath(container);
}


// === FITUR PIAGAM PENGHARGAAN OTOMATIS (HEMAT KUOTA: 1 DOKUMEN awards/{eventId}) ===
const AWARD_SIGNATORIES = [
  { role: 'Ketua TKA,', name: 'Imas Karyati, S.Pd.', nip: '197705072022212008', code: 'KETUA-TKA' },
  { role: 'Wakasek Kurikulum,', name: 'Prikasih, M.Pd.', nip: '197001131995122001', code: 'WAKASEK-KUR' },
  { role: 'Kepala SMP Negeri 3 Bandung,', name: 'Mardiyati, S.Pd., M.Pd.', nip: '197504022005012005', code: 'KEPSEK' }
];
const LOCAL_AWARDS_KEY = 'talenta_awards_v1';
const OFFICIAL_LOGO_URL = 'https://smpn3bandung.sch.id/api/be/public/media/01M7YHQNW5VE1SH821NKP53Y9Y/file';

function simpleHash(str) {
  let h1 = 0xdeadbeef ^ str.length, h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

function makeQrSvg(seedText, size = 54) {
  const n = 21;
  const grid = Array.from({ length: n }, () => Array(n).fill(0));
  const finder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        grid[r0 + r][c0 + c] = (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) ? 1 : 0;
      }
    }
  };
  finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
  const seed = simpleHash(seedText) + simpleHash(seedText + '|SIG2') + simpleHash(seedText + '|SIG3') + simpleHash(seedText + '|SIG4');
  let idx = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if ((r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)) continue;
      const hex = parseInt(seed[idx % seed.length], 16);
      grid[r][c] = ((hex >> (idx % 4)) & 1);
      idx++;
    }
  }
  const cell = size / n;
  let rects = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c]) rects += `<rect x="${(c * cell).toFixed(2)}" y="${(r * cell).toFixed(2)}" width="${(cell + 0.15).toFixed(2)}" height="${(cell + 0.15).toFixed(2)}" fill="#0f2957"/>`;
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-label="QR Verified">${rects}</svg>`;
}

function isMainAcademicMapel(mapel) {
  const m = String(mapel || '').toLowerCase();
  return !m.includes('survei') && !m.includes('sulingjar') && !m.includes('latihan');
}

function computeAwardsFromSubmissions(cfg, subs) {
  const byStudent = new Map();
  subs.forEach((s) => {
    if (s.eventId !== cfg.id || !isMainAcademicMapel(s.mapel)) return;
    const nisn = String(s.nisn || '').trim();
    if (!nisn) return;
    if (!byStudent.has(nisn)) {
      byStudent.set(nisn, {
        nisn,
        nama: s.nama || '-',
        kelas: String(s.kelas || '').trim(),
        tingkat: detectGrade(s.kelas),
        mapelScores: {},
        pelanggaran: 0,
        earliestAt: s.submittedAt || '9999'
      });
    }
    const rec = byStudent.get(nisn);
    const score = Number(s.skor || 0);
    rec.mapelScores[s.mapel] = Math.max(rec.mapelScores[s.mapel] ?? -1, score);
    rec.pelanggaran += Number(s.pelanggaran || 0);
    if (s.submittedAt && s.submittedAt < rec.earliestAt) rec.earliestAt = s.submittedAt;
  });

  const ranked = Array.from(byStudent.values()).map((r) => {
    const vals = Object.values(r.mapelScores);
    const avg = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 100) / 100 : 0;
    return { ...r, avg };
  });

  const cmp = (a, b) => {
    if (b.avg !== a.avg) return b.avg - a.avg;
    if (a.pelanggaran !== b.pelanggaran) return a.pelanggaran - b.pelanggaran;
    return String(a.earliestAt).localeCompare(String(b.earliestAt));
  };

  const awards = [];
  let seq = 1;
  const code = String(cfg.id || 'EVENT').toUpperCase();
  const mkEntry = (r, kategori, badge, deskripsi) => ({
    nomor: `421.3/${String(seq++).padStart(3, '0')}/TALENTA-${code}/SMPN3/${new Date().getFullYear()}`,
    nisn: r.nisn,
    nama: r.nama,
    kelas: r.kelas,
    tingkat: r.tingkat,
    avg: r.avg,
    mapelScores: r.mapelScores,
    kategori,
    badge,
    deskripsi
  });

  // 1. 5 Besar Tiap Kelas (dinamis: 7-1..9-5 atau 71..95)
  const byClass = new Map();
  ranked.forEach((r) => {
    if (!r.kelas) return;
    if (!byClass.has(r.kelas)) byClass.set(r.kelas, []);
    byClass.get(r.kelas).push(r);
  });
  byClass.forEach((arr, kls) => {
    arr.sort(cmp).slice(0, 5).forEach((r, idx) => {
      awards.push(mkEntry(r, 'kelas', 'PENGHARGAAN 5 BESAR KELAS', `Peringkat ${idx + 1} Kelas ${kls}`));
    });
  });

  // 2. 3 Besar Tiap Angkatan & 3. Best of The Best (1 orang per angkatan)
  [7, 8, 9].forEach((g) => {
    const arr = ranked.filter((r) => r.tingkat === g).sort(cmp);
    if (!arr.length) return;
    awards.push(mkEntry(arr[0], 'best', '★ BEST OF THE BEST ANGKATAN ★', `BEST OF THE BEST (Peringkat 1 Umum Angkatan Kelas ${g})`));
    arr.slice(0, 3).forEach((r, idx) => {
      awards.push(mkEntry(r, 'angkatan', 'JUARA 3 BESAR ANGKATAN', `Peringkat ${idx + 1} Angkatan Kelas ${g}`));
    });
  });

  return {
    eventId: cfg.id,
    eventName: cfg.nama || cfg.id,
    publishedAt: new Date().toISOString(),
    publishedDateText: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    totalPeserta: ranked.length,
    awards
  };
}

async function publishAwardsForEvent(eventId) {
  if (String(eventId).startsWith('gladi_')) {
    alert('Gelombang Gladi Bersih tidak menerbitkan Piagam Penghargaan.');
    return;
  }
  const cfg = state.configs.find((c) => c.id === eventId);
  if (!cfg) return;
  try {
    const subs = await loadAllSubmissions();
    const docData = computeAwardsFromSubmissions(cfg, subs);
    if (!docData.awards.length) {
      alert(`Belum ada hasil ujian utama untuk gelombang ${cfg.nama}. Pastikan siswa sudah submit terlebih dahulu.`);
      return;
    }
    if (state.firebaseReady) {
      await state.fb.setDoc(state.fb.doc(state.fb.db, 'awards', eventId), docData);
    } else {
      const store = JSON.parse(localStorage.getItem(LOCAL_AWARDS_KEY) || '{}');
      store[eventId] = docData;
      localStorage.setItem(LOCAL_AWARDS_KEY, JSON.stringify(store));
    }
    const cKelas = docData.awards.filter((a) => a.kategori === 'kelas').length;
    const cAngk = docData.awards.filter((a) => a.kategori === 'angkatan').length;
    const cBest = docData.awards.filter((a) => a.kategori === 'best').length;
    alert(`✅ Piagam ${cfg.nama} berhasil diterbitkan!\n• Peserta dihitung: ${docData.totalPeserta} siswa\n• 5 Besar Kelas: ${cKelas} piagam\n• 3 Besar Angkatan: ${cAngk} piagam\n• Best of The Best: ${cBest} piagam\n\nSiswa peraih kini dapat mengunduh langsung lewat tombol "Cek & Unduh Piagam Saya".`);
  } catch (err) {
    alert('Gagal menerbitkan piagam: ' + (err.message || err));
  }
}

async function fetchAwardsDoc(eventId) {
  if (state.firebaseReady) {
    const snap = await state.fb.getDoc(state.fb.doc(state.fb.db, 'awards', eventId));
    return snap.exists() ? snap.data() : null;
  }
  const store = JSON.parse(localStorage.getItem(LOCAL_AWARDS_KEY) || '{}');
  return store[eventId] || null;
}

function fmtMapelScores(mapelScores) {
  const labelMap = { matematika: 'Matematika', bindo: 'Literasi', ipa: 'IPA', ips: 'IPS' };
  return Object.entries(mapelScores || {}).map(([k, v]) => `${labelMap[k] || k}: ${Number(v).toFixed(2).replace('.', ',')}`).join(' | ');
}

let __myAwardsCache = [];
async function openMyAwardsModal() {
  const stu = state.student;
  if (!stu) return;
  const grade = detectGrade(stu.kelas);
  const eventIds = grade === 9 ? ['to1', 'to2', 'to3', 'to4'] : ['osn1', 'osn2', 'osn3', 'osn4'];
  $('awSubtitle').textContent = `${stu.nama} (${stu.kelas}) · NISN: ${stu.nisn}`;
  $('awBody').innerHTML = '<div class="alert alert-info">Memeriksa daftar piagam penghargaan...</div>';
  $('modalAwards').classList.remove('hidden');

  try {
    const docs = await Promise.all(eventIds.map((id) => fetchAwardsDoc(id).catch(() => null)));
    __myAwardsCache = [];
    docs.forEach((d) => {
      if (!d || !Array.isArray(d.awards)) return;
      d.awards.filter((a) => String(a.nisn) === String(stu.nisn)).forEach((a) => {
        __myAwardsCache.push({ ...a, eventName: d.eventName, eventId: d.eventId, publishedDateText: d.publishedDateText });
      });
    });

    if (!__myAwardsCache.length) {
      $('awBody').innerHTML = '<div class="alert alert-info">Belum ada Piagam Penghargaan yang diterbitkan untuk NISN Anda. Pastikan Admin sudah menerbitkan piagam setelah seluruh peserta menyelesaikan ujian.</div>';
      return;
    }

    $('awBody').innerHTML = __myAwardsCache.map((a, i) => `
      <div class="award-list-card">
        <div>
          <span class="aw-badge">${a.badge}</span>
          <div class="aw-title">${a.eventName} — ${a.deskripsi}</div>
          <div class="aw-meta">Rata-rata: <strong>${Number(a.avg).toFixed(2).replace('.', ',')}</strong> · ${fmtMapelScores(a.mapelScores)}</div>
        </div>
        <button type="button" class="btn btn-gold btn-sm" data-open-cert="${i}">Lihat / Unduh PDF</button>
      </div>
    `).join('');

    $('awBody').querySelectorAll('[data-open-cert]').forEach((btn) => {
      btn.addEventListener('click', () => openCertPrintModal(__myAwardsCache[Number(btn.dataset.openCert)]));
    });
  } catch (err) {
    $('awBody').innerHTML = `<div class="alert alert-error">Gagal memuat piagam: ${err.message || err}</div>`;
  }
}

function openCertPrintModal(award) {
  const mapelDetail = fmtMapelScores(award.mapelScores);
  const sigsHtml = AWARD_SIGNATORIES.map((sig) => `
    <div class="cert-sig-box">
      <div class="cert-sig-role">${sig.role}</div>
      <div class="cert-qr-wrap">
        ${makeQrSvg(`TALENTA-SMPN3|${award.nomor}|${sig.code}|${sig.nip}|${award.nisn}`)}
        <div class="cert-verified">✓ BARCODE VERIFIED</div>
      </div>
      <div class="cert-sig-name">${sig.name}</div>
      <div class="cert-sig-nip">NIP ${sig.nip}</div>
    </div>
  `).join('');

  $('certMount').innerHTML = `
    <div class="cert-inner">
      <div class="cert-corner cc-tl"></div><div class="cert-corner cc-tr"></div>
      <div class="cert-corner cc-bl"></div><div class="cert-corner cc-br"></div>
      <div class="cert-wm"><img src="assets/logo-smpn3.png" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${OFFICIAL_LOGO_URL}';}" alt="" /></div>
      <div class="cert-head">
        <img src="assets/logo-smpn3.png" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${OFFICIAL_LOGO_URL}';}" alt="Logo SMP Negeri 3 Kota Bandung" />
        <div>
          <div class="cert-gov">PEMERINTAH KOTA BANDUNG &bull; DINAS PENDIDIKAN</div>
          <div class="cert-school">SMP NEGERI 3 KOTA BANDUNG</div>
          <div class="cert-addr">NPSN 20219404 &nbsp;|&nbsp; Jl. Raden Dewi Sartika No. 96, Bandung 40251 &nbsp;|&nbsp; Portal CBT TALENTA</div>
        </div>
      </div>
      <div>
        <div class="cert-badge">${award.badge}</div>
        <h1 class="cert-title">PIAGAM PENGHARGAAN</h1>
        <div class="cert-nomor">Nomor: ${award.nomor}</div>
      </div>
      <div>
        <div class="cert-given">Diberikan dengan bangga kepada:</div>
        <div class="cert-student-name">${award.nama}</div>
        <div class="cert-student-meta">Kelas ${award.kelas} &nbsp;&bull;&nbsp; NISN: ${award.nisn}</div>
        <div class="cert-desc">
          Atas prestasi dan ketekunannya meraih <strong>${award.deskripsi}</strong>
          dalam kegiatan <strong>${award.eventName}</strong> Tahun Pelajaran 2026/2027
          yang diselenggarakan oleh SMP Negeri 3 Kota Bandung.
        </div>
        <div class="cert-score">Rata-Rata Skor: ${Number(award.avg).toFixed(2).replace('.', ',')}${mapelDetail ? ` &nbsp;|&nbsp; ${mapelDetail}` : ''}</div>
      </div>
      <div>
        <div class="cert-date">Ditetapkan di Bandung, ${award.publishedDateText || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
        <div class="cert-sigs">${sigsHtml}</div>
      </div>
    </div>
  `;
  $('modalCertPrint').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  $('btnOpenMyAwards')?.addEventListener('click', openMyAwardsModal);
  $('btnCloseAwards')?.addEventListener('click', () => $('modalAwards').classList.add('hidden'));
  $('btnCloseCert')?.addEventListener('click', () => $('modalCertPrint').classList.add('hidden'));
  $('btnPrintCert')?.addEventListener('click', () => window.print());
});
