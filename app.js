/* ===== Streaks — habit tracker app logic ===== */

const ICONS = ['ti-run', 'ti-book', 'ti-yoga', 'ti-droplet', 'ti-barbell', 'ti-walk',
  'ti-pencil', 'ti-music', 'ti-moon', 'ti-apple', 'ti-brain', 'ti-heart',
  'ti-coffee', 'ti-bike', 'ti-stretching', 'ti-language', 'ti-coin', 'ti-sun'];
const WD_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

let state = Store.load();
let selectedDate = todayKey();   // the date the Today view is showing
let editing = null;              // habit being edited in the sheet, or {new:true}
let prevAllDone = null;          // last-seen "all done today" state, for the day-complete moment

/* ---------- date helpers (all local time) ---------- */
function todayKey() { return dateKey(new Date()); }
function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return dateKey(d); }
function weekday(k) { return parseKey(k).getDay(); }

function isScheduled(habit, key) {
  if (!habit.schedule || habit.schedule === 'daily') return true;
  return habit.schedule.includes(weekday(key));
}
function isDone(habitId, key) {
  return Array.isArray(state.log[key]) && state.log[key].includes(habitId);
}

/* ---------- streak math ---------- */
function currentStreak(habit) {
  let streak = 0;
  let key = todayKey();
  // If today is scheduled but not yet done, don't break — start from yesterday.
  if (isScheduled(habit, key) && !isDone(habit.id, key)) key = addDays(key, -1);
  // Walk back; only scheduled days count, and each must be done.
  let guard = 0;
  while (guard++ < 3650) {
    if (isScheduled(habit, key)) {
      if (isDone(habit.id, key)) streak++;
      else break;
    }
    key = addDays(key, -1);
    if (parseKey(key) < parseKey(habit.createdAt || '2000-01-01')) break;
  }
  return streak;
}

function longestStreak(habit) {
  const keys = Object.keys(state.log).filter(k => state.log[k].includes(habit.id)).sort();
  if (!keys.length) return 0;
  let best = 0, run = 0, prevScheduled = null;
  let cursor = keys[0];
  const end = todayKey();
  let guard = 0;
  while (cursor <= end && guard++ < 3650) {
    if (isScheduled(habit, cursor)) {
      if (isDone(habit.id, cursor)) { run++; best = Math.max(best, run); }
      else run = 0;
    }
    cursor = addDays(cursor, 1);
  }
  return best;
}

function completionPct(habit) {
  const start = habit.createdAt || keysEarliest();
  let scheduled = 0, done = 0, cursor = start;
  const end = todayKey();
  let guard = 0;
  while (cursor <= end && guard++ < 3650) {
    if (isScheduled(habit, cursor)) { scheduled++; if (isDone(habit.id, cursor)) done++; }
    cursor = addDays(cursor, 1);
  }
  return scheduled ? Math.round((done / scheduled) * 100) : 0;
}
function keysEarliest() {
  const ks = Object.keys(state.log).sort();
  return ks.length ? ks[0] : todayKey();
}

/* ---------- persistence ---------- */
function persist() { Store.save(state); }

function toggle(habitId, key) {
  if (!Array.isArray(state.log[key])) state.log[key] = [];
  const arr = state.log[key];
  const i = arr.indexOf(habitId);
  if (i === -1) arr.push(habitId); else arr.splice(i, 1);
  if (arr.length === 0) delete state.log[key];
  persist();
}

/* ---------- rendering ---------- */
function scheduleLabel(habit) {
  if (!habit.schedule || habit.schedule === 'daily') return 'Every day';
  if (habit.schedule.length === 0) return 'No days';
  return habit.schedule.slice().sort().map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(' · ');
}

function renderToday() {
  const list = document.getElementById('today-list');
  const empty = document.getElementById('today-empty');
  const scheduled = state.habits.filter(h => isScheduled(h, selectedDate));

  document.getElementById('today-date').textContent = friendlyDate(selectedDate);
  document.getElementById('today-list').hidden = scheduled.length === 0 && state.habits.length === 0;
  empty.hidden = state.habits.length !== 0;

  const doneCount = scheduled.filter(h => isDone(h.id, selectedDate)).length;
  const allDone = scheduled.length > 0 && doneCount === scheduled.length;
  document.getElementById('progress-count').innerHTML = allDone
    ? '<i class="ti ti-circle-check" aria-hidden="true"></i>All done'
    : `${doneCount} / ${scheduled.length}`;
  const pct = scheduled.length ? doneCount / scheduled.length : 0;
  document.getElementById('progress-fill').style.transform = `scaleX(${pct})`;
  document.getElementById('progress-card').hidden = scheduled.length === 0;
  // Celebrate only on the transition into "all done" (not on initial load or re-renders).
  if (allDone && prevAllDone === false && selectedDate === todayKey()) celebrateDayComplete();
  prevAllDone = allDone;

  list.innerHTML = '';
  scheduled.forEach(h => {
    const done = isDone(h.id, selectedDate);
    const streak = currentStreak(h);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'habit-card' + (done ? ' done' : '');
    card.setAttribute('aria-pressed', done ? 'true' : 'false');
    card.setAttribute('aria-label',
      `${h.name}${streak ? ', ' + streak + ' day streak' : ''}. ${done ? 'Completed' : 'Not done'} today.`);
    card.innerHTML = `
      <span class="check">${done ? '<i class="ti ti-check"></i>' : ''}</span>
      <i class="habit-icon ti ${h.icon || 'ti-circle'}" aria-hidden="true"></i>
      <span class="habit-body"><span class="habit-name">${escapeHtml(h.name)}</span></span>
      ${streak ? `<span class="streak"><i class="ti ti-flame" aria-hidden="true"></i>${streak}</span>` : ''}`;
    card.addEventListener('click', () => {
      toggle(h.id, selectedDate);
      renderToday();
    });
    list.appendChild(card);
  });

  if (scheduled.length === 0 && state.habits.length > 0) {
    list.innerHTML = `<div class="empty-state"><i class="ti ti-coffee"></i><p>Nothing scheduled today. Enjoy the rest!</p></div>`;
  }
}

function celebrateDayComplete() {
  const card = document.getElementById('progress-card');
  card.classList.remove('celebrate');
  void card.offsetWidth; // force reflow so the animation restarts
  card.classList.add('celebrate');
}

function renderHabits() {
  const list = document.getElementById('habits-list');
  const empty = document.getElementById('habits-empty');
  empty.hidden = state.habits.length !== 0;
  list.innerHTML = '';
  state.habits.forEach(h => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'habit-card';
    card.setAttribute('aria-label', `Edit ${h.name}`);
    card.innerHTML = `
      <i class="habit-icon ti ${h.icon || 'ti-circle'}" aria-hidden="true"></i>
      <span class="habit-body">
        <span class="habit-name">${escapeHtml(h.name)}</span>
        <span class="habit-sub">${scheduleLabel(h)}</span>
      </span>
      <i class="edit-affordance ti ti-pencil" aria-hidden="true"></i>`;
    card.addEventListener('click', () => openSheet(h));
    list.appendChild(card);
  });
}

function renderStats() {
  const grid = document.getElementById('stat-grid');
  const wrap = document.getElementById('heatmaps');
  const empty = document.getElementById('stats-empty');
  empty.hidden = state.habits.length !== 0;
  grid.hidden = state.habits.length === 0;
  document.getElementById('heat-hint').hidden = state.habits.length === 0;

  const totalStreak = state.habits.reduce((m, h) => Math.max(m, currentStreak(h)), 0);
  const totalDays = Object.keys(state.log).length;
  const avgPct = state.habits.length
    ? Math.round(state.habits.reduce((s, h) => s + completionPct(h), 0) / state.habits.length) : 0;

  grid.innerHTML = `
    <div class="stat-card"><div class="stat-value amber">${totalStreak}</div><div class="stat-label">Best streak now</div></div>
    <div class="stat-card"><div class="stat-value teal">${avgPct}%</div><div class="stat-label">Completion</div></div>
    <div class="stat-card"><div class="stat-value">${totalDays}</div><div class="stat-label">Active days</div></div>`;

  wrap.innerHTML = '';
  state.habits.forEach(h => wrap.appendChild(heatBlock(h)));
}

function heatBlock(habit) {
  const WEEKS = 18;
  const block = document.createElement('div');
  block.className = 'heat-block';
  // align grid so the last column ends on today's week (Sun-start columns)
  const today = todayKey();
  const todayDow = weekday(today);
  let cells = '';
  for (let w = WEEKS - 1; w >= 0; w--) {
    let col = '<div class="heat-col">';
    for (let dow = 0; dow < 7; dow++) {
      const offset = -(w * 7) - (todayDow - dow);
      const key = addDays(today, offset);
      const future = parseKey(key) > parseKey(today);
      const scheduled = isScheduled(habit, key);
      if (scheduled && !future) {
        // editable: tap to fix this day's completion
        const done = isDone(habit.id, key);
        const lbl = parseKey(key).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
        col += `<button type="button" class="heat-cell${done ? ' l3' : ''}" data-key="${key}"` +
               ` aria-pressed="${done ? 'true' : 'false'}"` +
               ` aria-label="${escapeHtml(habit.name)}, ${lbl}: ${done ? 'completed' : 'not done'}"></button>`;
      } else {
        // unscheduled past day, or a future day: non-interactive
        col += `<span class="heat-cell${future ? ' future' : ''}" aria-hidden="true"></span>`;
      }
    }
    col += '</div>';
    cells += col;
  }
  block.innerHTML = `
    <div class="heat-head">
      <span class="heat-title"><i class="ti ${habit.icon || 'ti-circle'}" style="color:var(--muted);margin-right:6px" aria-hidden="true"></i>${escapeHtml(habit.name)}</span>
      ${currentStreak(habit) ? `<span class="streak"><i class="ti ti-flame" aria-hidden="true"></i>${currentStreak(habit)}</span>` : ''}
    </div>
    <div class="heat-grid">${cells}</div>
    <div class="heat-head" style="margin:10px 0 0">
      <span class="muted">Longest ${longestStreak(habit)} days</span>
      <span class="muted">${completionPct(habit)}% done</span>
    </div>`;
  block.querySelector('.heat-grid').addEventListener('click', e => {
    const cell = e.target.closest('button.heat-cell');
    if (!cell || !cell.dataset.key) return;
    toggle(habit.id, cell.dataset.key);
    renderStats();
  });
  return block;
}

/* ---------- editor sheet ---------- */
function openSheet(habit) {
  editing = habit || { new: true, icon: ICONS[0], schedule: 'daily' };
  document.getElementById('sheet-title').textContent = habit ? 'Edit habit' : 'New habit';
  document.getElementById('habit-name').value = habit ? habit.name : '';
  document.getElementById('delete-habit').hidden = !habit;

  // icons
  const ip = document.getElementById('icon-picker');
  ip.innerHTML = '';
  const curIcon = editing.icon || ICONS[0];
  ICONS.forEach(ic => {
    const b = document.createElement('button');
    b.className = 'icon-opt' + (ic === curIcon ? ' sel' : '');
    b.innerHTML = `<i class="ti ${ic}"></i>`;
    b.dataset.icon = ic;
    b.addEventListener('click', () => {
      editing.icon = ic;
      [...ip.children].forEach(c => c.classList.toggle('sel', c.dataset.icon === ic));
    });
    ip.appendChild(b);
  });

  // weekdays
  const sched = (editing.schedule === 'daily' || !editing.schedule) ? [0, 1, 2, 3, 4, 5, 6] : editing.schedule.slice();
  editing._days = new Set(sched);
  const wp = document.getElementById('weekday-picker');
  wp.innerHTML = '';
  WD_LABELS.forEach((lab, i) => {
    const b = document.createElement('button');
    b.className = 'wd' + (editing._days.has(i) ? ' on' : '');
    b.textContent = lab;
    b.addEventListener('click', () => {
      if (editing._days.has(i)) editing._days.delete(i); else editing._days.add(i);
      b.classList.toggle('on');
    });
    wp.appendChild(b);
  });

  document.getElementById('sheet').hidden = false;
}
function closeSheet() { document.getElementById('sheet').hidden = true; editing = null; }

function saveHabit() {
  const name = document.getElementById('habit-name').value.trim();
  if (!name) { document.getElementById('habit-name').focus(); return; }
  const days = [...editing._days].sort();
  const schedule = days.length === 7 ? 'daily' : days;
  if (editing.new) {
    state.habits.push({
      id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name, icon: editing.icon || ICONS[0], schedule, createdAt: todayKey()
    });
  } else {
    editing.name = name;
    editing.icon = editing.icon || ICONS[0];
    editing.schedule = schedule;
  }
  persist();
  closeSheet();
  renderAll();
}

/* In-app confirm dialog — returns a Promise<boolean>. */
function showConfirm(message) {
  return new Promise(resolve => {
    const back = document.getElementById('confirm');
    const ok = document.getElementById('confirm-ok');
    const cancel = document.getElementById('confirm-cancel');
    document.getElementById('confirm-msg').textContent = message;
    back.hidden = false;
    ok.focus();
    function cleanup(result) {
      back.hidden = true;
      ok.removeEventListener('click', onOk);
      cancel.removeEventListener('click', onCancel);
      back.removeEventListener('click', onBack);
      document.removeEventListener('keydown', onKey);
      resolve(result);
    }
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    const onBack = e => { if (e.target === back) cleanup(false); };
    const onKey = e => { if (e.key === 'Escape') cleanup(false); };
    ok.addEventListener('click', onOk);
    cancel.addEventListener('click', onCancel);
    back.addEventListener('click', onBack);
    document.addEventListener('keydown', onKey);
  });
}

async function deleteHabit() {
  if (editing.new) return;
  if (!await showConfirm(`Delete "${editing.name}"? Its history will be removed.`)) return;
  state.habits = state.habits.filter(h => h.id !== editing.id);
  Object.keys(state.log).forEach(k => {
    state.log[k] = state.log[k].filter(id => id !== editing.id);
    if (!state.log[k].length) delete state.log[k];
  });
  persist();
  closeSheet();
  renderAll();
}

/* ---------- navigation ---------- */
function goto(view) {
  document.querySelectorAll('.view').forEach(v => v.hidden = v.dataset.view !== view);
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.goto === view));
  if (view === 'today') renderToday();
  if (view === 'habits') renderHabits();
  if (view === 'stats') renderStats();
}
function renderAll() { renderToday(); renderHabits(); renderStats(); }

/* ---------- utils ---------- */
function friendlyDate(key) {
  const d = parseKey(key);
  const isToday = key === todayKey();
  const opts = { weekday: 'long', month: 'short', day: 'numeric' };
  return isToday ? 'Today · ' + d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                 : d.toLocaleDateString(undefined, opts);
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- wire up ---------- */
document.addEventListener('click', e => {
  const goEl = e.target.closest('[data-goto]');
  if (goEl) goto(goEl.dataset.goto);
});
document.getElementById('add-habit').addEventListener('click', () => openSheet(null));
document.getElementById('first-habit-btn').addEventListener('click', () => { goto('habits'); openSheet(null); });
document.getElementById('save-habit').addEventListener('click', saveHabit);
document.getElementById('cancel-habit').addEventListener('click', closeSheet);
document.getElementById('delete-habit').addEventListener('click', deleteHabit);
document.getElementById('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
document.getElementById('everyday-btn').addEventListener('click', () => {
  editing._days = new Set([0, 1, 2, 3, 4, 5, 6]);
  [...document.getElementById('weekday-picker').children].forEach(c => c.classList.add('on'));
});

renderToday();
