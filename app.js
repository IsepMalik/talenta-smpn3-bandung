import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

const DEMO_ADMIN_PIN = 'admin123';
const LS_CONFIGS = 'talenta_demo_configs_v1';
const LS_SUBMISSIONS = 'talenta_demo_submissions_v1';

const CLASSES = [];
for (let g = 7; g <= 9; g++) {
  for (let c = 1; c <= 9; c++) CLASSES.push(`${g}-${c}`);
}

const DEFAULT_CONFIGS = [
  { id: 'to1', program: 'TKA', nama: 'TO TKA 1', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], waktu_buka: '2027-01-11T07:00', waktu_tutup: '2027-01-12T16:00', durasi_menit: 75, sesi_latihan: true, token: 'TKA101', tampil_hasil: 'skor_pembahasan', status: 'AKTIF' },
  { id: 'to2', program: 'TKA', nama: 'TO TKA 2', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], waktu_buka: '2027-01-25T07:00', waktu_tutup: '2027-01-26T16:00', durasi_menit: 75, sesi_latihan: false, token: 'TKA202', tampil_hasil: 'skor_saja', status: 'TERKUNCI' },
  { id: 'to3', program: 'TKA', nama: 'TO TKA 3', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], waktu_buka: '2027-02-08T07:00', waktu_tutup: '2027-02-09T16:00', durasi_menit: 75, sesi_latihan: false, token: 'TKA303', tampil_hasil: 'skor_saja', status: 'TERKUNCI' },
  { id: 'to4', program: 'TKA', nama: 'TO TKA 4', jenjang: 'Kelas 9', mapel: ['matematika', 'bindo'], waktu_buka: '2027-03-01T07:00', waktu_tutup: '2027-03-02T16:00', durasi_menit: 75, sesi_latihan: false, token: 'TKA404', tampil_hasil: 'sembunyi', status: 'OTOMATIS' },
  { id: 'osn1', program: 'OSN', nama: 'Penjaringan OSN 1', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], waktu_buka: '2027-01-11T07:00', waktu_tutup: '2027-01-12T16:00', durasi_menit: 60, sesi_latihan: false, token: 'OSN101', tampil_hasil: 'skor_pembahasan', status: 'AKTIF' },
  { id: 'osn2', program: 'OSN', nama: 'Penjaringan OSN 2', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], waktu_buka: '2027-01-25T07:00', waktu_tutup: '2027-01-26T16:00', durasi_menit: 60, sesi_latihan: false, token: 'OSN202', tampil_hasil: 'skor_saja', status: 'TERKUNCI' },
  { id: 'osn3', program: 'OSN', nama: 'Penjaringan OSN 3', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], waktu_buka: '2027-02-08T07:00', waktu_tutup: '2027-02-09T16:00', durasi_menit: 60, sesi_latihan: false, token: 'OSN303', tampil_hasil: 'skor_saja', status: 'TERKUNCI' },
  { id: 'osn4', program: 'OSN', nama: 'Penjaringan OSN 4', jenjang: 'Kelas 7 & 8', mapel: ['ipa', 'ips', 'matematika'], waktu_buka: '2027-03-01T07:00', waktu_tutup: '2027-03-02T16:00', durasi_menit: 60, sesi_latihan: false, token: 'OSN404', tampil_hasil: 'sembunyi', status: 'OTOMATIS' }
];

const MAPEL_LABEL = {
  matematika: 'Matematika',
  bindo: 'Bahasa Indonesia',
  ipa: 'IPA',
  ips: 'IPS',
  survei_karakter: 'Survei Karakter',
  survei_sulingjar: 'Survei Lingkungan Belajar'
};

const PRACTICE_QUESTIONS = [
  {
    no: 1,
    tipe: 'PG',
    stimulus: '<div class="stimulus-title">Soal Latihan 1 (Tidak Dinilai)</div><p>Bacalah petunjuk di atas layar. Sesi latihan ini hanya untuk membiasakan Anda memilih jawaban dan menekan tombol <strong>Ragu-ragu</strong>.</p>',
    pertanyaan: 'Jika 3 + 4 = ..., angka yang tepat adalah?',
    opsi: ['5', '6', '7', '8'],
    kunci: 'C',
    pembahasan: '3 + 4 = 7.'
  },
  {
    no: 2,
    tipe: 'PGK_MCMA',
    stimulus: '<div class="stimulus-title">Soal Latihan 2 — Pilihan Ganda Kompleks</div><p>Pada soal PGK MCMA, Anda dapat memilih <strong>lebih dari satu</strong> jawaban yang benar.</p>',
    pertanyaan: 'Manakah yang merupakan bilangan genap?',
    opsi: ['2', '3', '4', '5'],
    kunci: [0, 2],
    pembahasan: 'Bilangan genap adalah 2 dan 4.'
  },
  {
    no: 3,
    tipe: 'PGK_KATEGORI',
    stimulus: '<div class="stimulus-title">Soal Latihan 3 — Kategori Benar/Salah</div><p>Klik pilihan Benar atau Salah pada setiap baris pernyataan.</p>',
    pertanyaan: 'Tentukan Benar atau Salah!',
    label_kolom: ['Benar', 'Salah'],
    pernyataan: ['Jakarta berada di Pulau Jawa.', 'Bandung berada di Provinsi Bali.'],
    kunci: [0, 1],
    pembahasan: 'Jakarta di Pulau Jawa (Benar); Bandung di Jawa Barat (Salah).'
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
  allResults: []
};

const $ = (id) => document.getElementById(id);

function showView(viewId) {
  ['viewLanding', 'viewLogin', 'viewConfirm', 'viewExam', 'viewResult', 'viewAdmin'].forEach((id) => {
    $(id).classList.toggle('hidden', id !== viewId);
  });
  $('appHeader').classList.toggle('hidden', viewId === 'viewExam');
  document.querySelector('.site-footer').classList.toggle('hidden', viewId === 'viewExam');
}

function getEffectiveStatus(cfg) {
  if (cfg.status === 'AKTIF') return 'AKTIF';
  if (cfg.status === 'TERKUNCI') return 'TERKUNCI';
  if (cfg.status === 'SELESAI') return 'SELESAI';
  const now = Date.now();
  const buka = cfg.waktu_buka ? new Date(cfg.waktu_buka).getTime() : 0;
  const tutup = cfg.waktu_tutup ? new Date(cfg.waktu_tutup).getTime() : Infinity;
  if (now < buka) return 'BELUM_BUKA';
  if (now > tutup) return 'SELESAI';
  return 'AKTIF';
}

function statusBadge(st) {
  const map = {
    AKTIF: ['Aktif - Siap Ujian', 'tag-green'],
    BELUM_BUKA: ['Belum Dibuka', 'tag-yellow'],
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
  if (state.firebaseReady) {
    try {
      const snap = await state.fb.getDocs(state.fb.collection(state.fb.db, 'configs'));
      if (!snap.empty) {
        const byId = {};
        snap.forEach((docSnap) => { byId[docSnap.id] = { id: docSnap.id, ...docSnap.data() }; });
        state.configs = DEFAULT_CONFIGS.map((d) => ({ ...d, ...(byId[d.id] || {}) }));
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
      state.configs = DEFAULT_CONFIGS.map((d) => ({ ...d, ...(byId[d.id] || {}) }));
      return;
    }
  } catch (_) {}
  state.configs = DEFAULT_CONFIGS.map((c) => ({ ...c }));
}

async function saveConfigItem(cfg) {
  if (state.firebaseReady) {
    await state.fb.setDoc(state.fb.doc(state.fb.db, 'configs', cfg.id), cfg, { merge: true });
  } else {
    const idx = state.configs.findIndex((c) => c.id === cfg.id);
    if (idx >= 0) state.configs[idx] = cfg;
    localStorage.setItem(LS_CONFIGS, JSON.stringify(state.configs));
  }
}

async function lookupStudentByNisn(nisn) {
  if (!state.firebaseReady || !nisn || nisn.length < 8) return null;
  try {
    const snap = await state.fb.getDoc(state.fb.doc(state.fb.db, 'students', nisn));
    return snap.exists() ? snap.data() : null;
  } catch (_) {
    return null;
  }
}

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
  const mkCard = (cfg) => {
    const st = getEffectiveStatus(cfg);
    const active = st === 'AKTIF';
    const mapelTxt = cfg.mapel.map((m) => MAPEL_LABEL[m] || m).join(', ');
    return `
      <article class="card event-card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="tag">${cfg.jenjang}</span>
            ${statusBadge(st)}
          </div>
          <h3>${cfg.nama}</h3>
          <div class="event-meta">
            <span>Mapel: ${mapelTxt}</span>
            <span>Durasi: <strong>${cfg.durasi_menit} menit</strong></span>
            <span>Buka: ${fmtDate(cfg.waktu_buka)}</span>
            <span>Tutup: ${fmtDate(cfg.waktu_tutup)}</span>
          </div>
        </div>
        <button class="btn ${active ? 'btn-primary' : 'btn-ghost'} btn-sm btn-block" data-open-event="${cfg.id}" ${active ? '' : 'disabled'}>
          ${active ? 'Masuk Ujian' : 'Belum / Tidak Tersedia'}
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
  $('inputKelas').innerHTML = `<option value="">-- Pilih Kelas --</option>${opts}`;
  $('fltKelas').innerHTML = `<option value="">Semua Kelas</option>${opts}`;
  $('fltEvent').innerHTML = `<option value="">Semua Gelombang</option>` +
    state.configs.map((c) => `<option value="${c.id}">${c.nama}</option>`).join('') +
    `<option value="survei">Survei Rapor Pendidikan</option>`;
}

// ---------- LOGIN & CONFIRM ----------
function openEventLogin(eventId) {
  const cfg = state.configs.find((c) => c.id === eventId);
  if (!cfg) return;
  state.selectedEvent = cfg;
  state.selectedSurvey = null;
  $('loginEventTag').textContent = cfg.program === 'TKA' ? 'TO TKA · Kelas 9' : 'OSN · Kelas 7 & 8';
  $('loginEventTitle').textContent = cfg.nama;
  $('loginEventMeta').textContent = `Alokasi Waktu: ${cfg.durasi_menit} menit`;
  $('fieldMapel').classList.remove('hidden');
  $('fieldToken').classList.remove('hidden');
  $('inputToken').required = true;
  $('inputMapel').innerHTML = cfg.mapel.map((m) => `<option value="${m}">${MAPEL_LABEL[m] || m}</option>`).join('');
  $('loginError').classList.add('hidden');
  showView('viewLogin');
}

function openSurveyLogin(surveyId) {
  state.selectedEvent = null;
  state.selectedSurvey = surveyId;
  $('loginEventTag').textContent = 'Survei Rapor Pendidikan 2026';
  $('loginEventTitle').textContent = MAPEL_LABEL[surveyId];
  $('loginEventMeta').textContent = 'Alokasi Waktu: 20 menit · Tanpa Token';
  $('fieldMapel').classList.add('hidden');
  $('fieldToken').classList.add('hidden');
  $('inputToken').required = false;
  $('loginError').classList.add('hidden');
  showView('viewLogin');
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const nisn = $('inputNisn').value.trim();
  const nama = $('inputNama').value.trim();
  const kelas = $('inputKelas').value;
  const errEl = $('loginError');
  errEl.classList.add('hidden');

  if (!nisn || !nama || !kelas) {
    errEl.textContent = 'Mohon lengkapi NISN, Nama, dan Kelas.';
    errEl.classList.remove('hidden');
    return;
  }

  let mapel, eventId, eventName, durasi, tampilHasil, sesiLatihan;
  if (state.selectedSurvey) {
    eventId = 'survei';
    eventName = 'Survei Rapor Pendidikan 2026';
    mapel = state.selectedSurvey;
    durasi = 20;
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
    eventId = cfg.id;
    eventName = cfg.nama;
    mapel = $('inputMapel').value;
    durasi = Number(cfg.durasi_menit) || 75;
    tampilHasil = cfg.tampil_hasil || 'skor_saja';
    sesiLatihan = Boolean(cfg.sesi_latihan);
  }

  // Muat file JSON soal
  const jsonPath = state.selectedSurvey ? `soal/${mapel}.json` : `soal/${eventId}_${mapel}.json`;
  let data;
  try {
    const res = await fetch(jsonPath);
    if (!res.ok) throw new Error('File soal gelombang ini belum tersedia.');
    data = await res.json();
  } catch (err) {
    // Fallback ke paket contoh TO1/OSN1 agar demo tetap lancar
    try {
      const fbPath = state.selectedEvent?.program === 'OSN' ? `soal/osn1_${mapel}.json` : `soal/to1_${mapel}.json`;
      const res2 = await fetch(fbPath);
      if (!res2.ok) throw new Error(err.message);
      data = await res2.json();
    } catch (_) {
      errEl.textContent = `Bank soal (${jsonPath}) belum diunggah. Silakan hubungi Admin.`;
      errEl.classList.remove('hidden');
      return;
    }
  }

  state.student = { nisn, nama, kelas };
  state.activeMeta = { eventId, eventName, mapel, durasi, tampilHasil, sesiLatihan, judul: data.judul || `${eventName} - ${MAPEL_LABEL[mapel]}` };
  state.activeQuestions = data.soal || [];

  $('cfNisn').textContent = nisn;
  $('cfNama').textContent = nama;
  $('cfKelas').textContent = kelas;
  $('cfEvent').textContent = eventName;
  $('cfMapel').textContent = MAPEL_LABEL[mapel] || mapel;
  $('cfJumlah').textContent = `${state.activeQuestions.length} butir`;
  $('cfDurasi').textContent = `${durasi} menit`;
  $('btnStartPractice').classList.toggle('hidden', !sesiLatihan);
  showView('viewConfirm');
}

// ---------- EXAM ENGINE ----------
function progressKey() {
  return `talenta_prog_${state.activeMeta.eventId}_${state.student.nisn}_${state.activeMeta.mapel}${state.isPractice ? '_prac' : ''}`;
}

function startExam(practice = false) {
  state.isPractice = practice;
  const questions = practice ? PRACTICE_QUESTIONS : state.activeQuestions;
  state.currentIndex = 0;
  state.answers = {};
  state.ragu = {};
  state.timerSec = (practice ? 10 : state.activeMeta.durasi) * 60;

  // Pulihkan auto-save jika ada
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey()) || 'null');
    if (saved && saved.timerSec > 0) {
      state.answers = saved.answers || {};
      state.ragu = saved.ragu || {};
      state.timerSec = saved.timerSec;
      state.currentIndex = Math.min(saved.currentIndex || 0, questions.length - 1);
    }
  } catch (_) {}

  $('examHeaderTitle').textContent = practice ? `Latihan (10 Menit) - ${state.activeMeta.judul}` : state.activeMeta.judul;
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
      currentIndex: state.currentIndex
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
        // Jitter acak 0-45 detik agar 900 siswa tidak menembak server di detik yang sama persis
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
  let isSurvey = questions.every((q) => q.tipe === 'LIKERT');
  if (isSurvey) {
    let sum = 0;
    let maxSum = questions.length * 4;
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
  $('modalConfirmFinish').classList.add('hidden');
  $('modalNav').classList.add('hidden');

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
  $('adminConfigGrid').innerHTML = state.configs.map((cfg) => `
    <div class="card cfg-card" data-cfg-id="${cfg.id}">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="tag">${cfg.program} · ${cfg.jenjang}</span>
        ${statusBadge(getEffectiveStatus(cfg))}
      </div>
      <h4>${cfg.nama}</h4>
      <div class="form-grid" style="gap:10px;">
        <div class="cfg-row">
          <div class="field"><label>Waktu Buka</label><input type="datetime-local" name="waktu_buka" value="${cfg.waktu_buka || ''}" /></div>
          <div class="field"><label>Waktu Tutup</label><input type="datetime-local" name="waktu_tutup" value="${cfg.waktu_tutup || ''}" /></div>
        </div>
        <div class="cfg-row">
          <div class="field"><label>Durasi (menit)</label><input type="number" name="durasi_menit" min="5" max="240" value="${cfg.durasi_menit}" /></div>
          <div class="field">
            <label>Token (6 karakter)</label>
            <div style="display:flex;gap:4px;">
              <input type="text" name="token" value="${cfg.token || ''}" style="text-transform:uppercase;width:100%;" />
              <button type="button" class="btn btn-ghost btn-sm" data-gen-tok="${cfg.id}" title="Acak Token">↻</button>
            </div>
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
        <label class="cfg-check">
          <input type="checkbox" name="sesi_latihan" ${cfg.sesi_latihan ? 'checked' : ''} />
          Aktifkan Sesi Latihan 10 Menit
        </label>
        <button type="button" class="btn btn-primary btn-sm btn-block" data-save-cfg="${cfg.id}">Simpan Pengaturan</button>
      </div>
    </div>
  `).join('');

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
      const updated = {
        ...old,
        waktu_buka: card.querySelector('[name="waktu_buka"]').value,
        waktu_tutup: card.querySelector('[name="waktu_tutup"]').value,
        durasi_menit: Number(card.querySelector('[name="durasi_menit"]').value) || old.durasi_menit,
        token: card.querySelector('[name="token"]').value.trim().toUpperCase(),
        status: card.querySelector('[name="status"]').value,
        tampil_hasil: card.querySelector('[name="tampil_hasil"]').value,
        sesi_latihan: card.querySelector('[name="sesi_latihan"]').checked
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
      </tr>
    `).join('')
    : `<tr><td colspan="8" style="text-align:center;color:#64748b;">Belum ada data hasil ujian.</td></tr>`;
}

function exportCsv() {
  const rows = getFilteredResults();
  if (!rows.length) { alert('Tidak ada data untuk diexport.'); return; }
  const headers = ['Waktu', 'Gelombang', 'Mapel', 'NISN', 'Nama', 'Kelas', 'Benar', 'Total', 'Skor'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.join(',')].concat(
    rows.map((r) => [r.submittedAt, r.eventName || r.eventId, MAPEL_LABEL[r.mapel] || r.mapel, r.nisn, r.nama, r.kelas, r.benar, r.total, r.skor].map(esc).join(','))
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

  document.querySelectorAll('[data-survey]').forEach((btn) => {
    btn.addEventListener('click', () => openSurveyLogin(btn.dataset.survey));
  });

  $('inputNisn').addEventListener('blur', async () => {
    const found = await lookupStudentByNisn($('inputNisn').value.trim());
    if (found) {
      $('inputNama').value = found.nama || '';
      if (found.kelas) $('inputKelas').value = found.kelas;
      $('nisnHint').textContent = 'Data peserta ditemukan ✓';
    }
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
    });
  });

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
