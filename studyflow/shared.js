/* ═══════════════════════════════
   StudyFlow – Shared State & Utils
   ═══════════════════════════════ */

const state = {
  get subjects() { return JSON.parse(localStorage.getItem('sf_subjects') || '[]'); },
  set subjects(v){ localStorage.setItem('sf_subjects', JSON.stringify(v)); },
  get tasks()    { return JSON.parse(localStorage.getItem('sf_tasks')    || '[]'); },
  set tasks(v)   { localStorage.setItem('sf_tasks',    JSON.stringify(v)); },
  get sessions() { return JSON.parse(localStorage.getItem('sf_sessions') || '[]'); },
  set sessions(v){ localStorage.setItem('sf_sessions', JSON.stringify(v)); },
};

function saveSubjects(arr) { localStorage.setItem('sf_subjects', JSON.stringify(arr)); }
function saveTasks(arr)    { localStorage.setItem('sf_tasks',    JSON.stringify(arr)); }
function saveSessions(arr) { localStorage.setItem('sf_sessions', JSON.stringify(arr)); }

/* ── Toast ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

/* ── Modal ── */
function openModal(type)  { document.getElementById('modal-' + type)?.classList.add('open'); }
function closeModal(type) { document.getElementById('modal-' + type)?.classList.remove('open'); }

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(m =>
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); })
  );
});

/* ── Date helpers ── */
function todayStr() { return new Date().toISOString().split('T')[0]; }

function formatDate(d) {
  const date = new Date(d + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function setupDate(elId) {
  const d = new Date();
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June','July',
                  'August','September','October','November','December'];
  const el = document.getElementById(elId);
  if (el) el.textContent = `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
}

/* ── Populate subject dropdowns ── */
function populateSubjectSelect(selId) {
  const sel = document.getElementById(selId);
  if (!sel) return;
  const subjects = state.subjects;
  sel.innerHTML = '<option value="">No subject</option>' +
    subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
}
