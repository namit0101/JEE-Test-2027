// Computer-based test screen.
// - One combined, server-anchored timer (refresh / reconnect never resets it)
// - Free navigation across Physics, Chemistry, Mathematics
// - Every change is auto-saved; failed saves queue locally and retry (offline safe)
// - Resumes at the last question the student was on
// - Auto-submits at 00:00:00; duplicate submissions are ignored by the server
import { api } from '../../api/index.js';
import { h, mount, toast, errorText, confirmDialog, loading } from '../../lib/dom.js';
import { rich, questionImage } from '../../lib/rich.js';
import { createServerClock, remainingMs, formatHMS } from '../../lib/timer.js';
import { STATUS, STATUS_LABEL, statusOf, countStatuses } from '../../lib/palette.js';
import { ALL_SUBJECTS as SUBJECTS, SUBJECT_LABEL, parseNumeric, isAnswered } from '../../lib/scoring.js';

const pendingKey = (id) => `jee2027-pending-${id}`;

export default async function cbt(root, { params, navigate }) {
  mount(root, loading('Loading your examination…'));
  const attemptId = params.id;
  let paper = await api.student.getPaper(attemptId);
  if (paper.status === 'submitted') { navigate(`/student/summary/${attemptId}`); return; }

  const clock = createServerClock(paper.server_now);
  const questions = paper.questions;
  const qIndex = new Map(questions.map((q, i) => [q.id, i]));
  const responses = Object.fromEntries(paper.responses.map((r) => [r.question_id, { ...r }]));

  // Answers saved locally while offline (e.g. browser closed without internet) win over the server copy.
  let pending = {};
  try { pending = JSON.parse(localStorage.getItem(pendingKey(attemptId)) || '{}'); } catch { pending = {}; }
  for (const [qid, r] of Object.entries(pending)) if (qIndex.has(qid)) responses[qid] = { ...responses[qid], ...r };

  let current = paper.last_question_id && qIndex.has(paper.last_question_id) ? qIndex.get(paper.last_question_id) : 0;
  let submitting = false;
  let flushing = false;
  let online = navigator.onLine;
  const timers = [];

  // ---------- persistence ----------
  const persistPending = () => {
    if (Object.keys(pending).length) localStorage.setItem(pendingKey(attemptId), JSON.stringify(pending));
    else localStorage.removeItem(pendingKey(attemptId));
  };

  function queueSave(qid) {
    const r = responses[qid];
    pending[qid] = { selected_option: r.selected_option ?? null, numeric_answer: r.numeric_answer ?? null, marked: !!r.marked, visited: true };
    persistPending();
    setSaveState('Saving…');
    flush();
  }

  async function flush() {
    if (flushing) return;
    flushing = true;
    try {
      // Send the current question last so the server's resume point is where the student is now.
      const curId = questions[current]?.id;
      const ids = Object.keys(pending).sort((a, b) => (a === curId) - (b === curId));
      for (const qid of ids) {
        const snapshot = pending[qid];
        const res = await api.student.saveResponse(attemptId, qid, snapshot);
        if (res?.server_now) clock.resync(res.server_now);
        if (pending[qid] === snapshot) delete pending[qid]; // unchanged while saving
        persistPending();
      }
      setOnline(true);
      setSaveState(Object.keys(pending).length ? 'Saving…' : 'All answers saved');
    } catch (e) {
      const msg = errorText(e);
      if (/Time is over|already submitted/i.test(msg)) { pending = {}; localStorage.removeItem(pendingKey(attemptId)); finish(true, true); return; }
      if (/not allowed|not found/i.test(msg)) { toast(msg, 'error'); }
      setOnline(false);
      setSaveState('Offline — answers kept on this device, retrying…');
    } finally { flushing = false; }
  }

  // ---------- UI elements ----------
  const timerVal = h('span', {}, '--:--:--');
  const totalMs = Math.max(1, Date.parse(paper.expires_at) - Date.parse(paper.started_at));
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ring = document.createElementNS(SVGNS, 'svg');
  ring.setAttribute('viewBox', '0 0 44 44'); ring.setAttribute('class', 'timer-ring'); ring.setAttribute('aria-hidden', 'true');
  const track = document.createElementNS(SVGNS, 'circle');
  const arc = document.createElementNS(SVGNS, 'circle');
  for (const c of [track, arc]) { c.setAttribute('cx', '22'); c.setAttribute('cy', '22'); c.setAttribute('r', '19'); }
  track.setAttribute('class', 'track'); arc.setAttribute('class', 'arc');
  const CIRC = 2 * Math.PI * 19;
  arc.style.strokeDasharray = String(CIRC);
  ring.append(track, arc);
  const timerBox = h('div', { class: 'cbt-timer', role: 'timer', 'aria-live': 'off' }, ring, h('div', {}, h('small', {}, 'Time left'), timerVal));
  const progressFill = h('span');
  const progressText = h('small');
  const progressBar = h('div', { class: 'cbt-progress', 'aria-hidden': 'true' }, h('div', { class: 'track' }, progressFill), progressText);
  const netBadge = h('span', { class: 'net-state' }, 'Online');
  const saveState = h('span', { class: 'save-state', 'aria-live': 'polite' }, 'All answers saved');
  const subjBar = h('div', { class: 'cbt-subjects', role: 'tablist' });
  const qPane = h('section', { class: 'cbt-question', 'aria-label': 'Question' });
  const side = h('aside', { class: 'cbt-side', 'aria-label': 'Question palette' });

  function setSaveState(t) { saveState.textContent = t; }
  function setOnline(v) { online = v; netBadge.textContent = v ? 'Online' : 'Offline'; netBadge.classList.toggle('off', !v); }

  const header = h('header', { class: 'cbt-head' },
    h('img', { src: 'assets/dtc-logo.png', alt: '' }),
    h('div', { class: 'cbt-title' }, h('b', {}, paper.exam.name), h('small', {}, paper.exam.paper_code ? `Question paper code ${paper.exam.paper_code} · ` : '', `${questions.length} questions`)),
    netBadge,
    h('button', { class: 'btn btn-sm btn-glass', title: 'Full screen (F)', onclick: toggleFullscreen }, '⛶ Full screen'),
    h('div', { class: 'cbt-candidate' },
      h('span', { class: 'avatar', 'aria-hidden': 'true' }, (paper.student.name || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()),
      h('div', {}, h('b', {}, paper.student.name || '—'), h('br'), h('small', {}, paper.student.code || '—'))),
    timerBox);
  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => {});
  }

  const actions = h('footer', { class: 'cbt-actions' },
    h('button', { class: 'btn btn-save', onclick: () => saveAndNext(false) }, 'Save & Next'),
    h('button', { class: 'btn btn-review', onclick: () => saveAndNext(true) }, 'Mark for Review & Next'),
    h('button', { class: 'btn', onclick: clearResponse }, 'Clear Response'),
    h('button', { class: 'btn', onclick: () => go(current - 1) }, '‹ Previous'),
    h('button', { class: 'btn', onclick: () => go(current + 1) }, 'Next ›'),
    saveState,
    h('span', { class: 'spacer' }),
    h('button', { class: 'btn btn-danger', onclick: () => confirmSubmit() }, 'Submit Examination'));

  document.body.classList.add('cbt-mode');
  mount(root, h('div', { class: 'cbt' }, header, h('div', { class: 'cbt-subrow' }, subjBar, progressBar), h('div', { class: 'cbt-body' }, qPane, side), actions));

  // ---------- rendering ----------
  function drawSubjects() {
    const sub = questions[current].subject;
    const answeredAll = questions.filter((q) => isAnswered(q, responses[q.id])).length;
    progressFill.style.width = `${(answeredAll / questions.length) * 100}%`;
    progressText.textContent = `${answeredAll}/${questions.length} answered`;
    mount(subjBar, SUBJECTS.filter((s) => questions.some((q) => q.subject === s)).map((s) => {
      const qs = questions.filter((q) => q.subject === s);
      const done = qs.filter((q) => isAnswered(q, responses[q.id])).length;
      return h('button', { role: 'tab', 'aria-selected': String(s === sub), class: s === sub ? 'active' : '',
        onclick: () => go(questions.findIndex((q) => q.subject === s)) }, SUBJECT_LABEL[s], h('span', { class: 'cnt' }, `${done}/${qs.length}`));
    }));
  }

  function drawQuestion() {
    const q = questions[current];
    const r = responses[q.id] || {};
    const number = current + 1;
    let body;
    if (q.qtype === 'mcq') {
      body = h('div', { class: 'q-options', role: 'radiogroup', 'aria-label': 'Options' }, (q.options || []).map((opt, i) =>
        h('label', { class: `q-option ${r.selected_option === i ? 'selected' : ''}` },
          h('input', { type: 'radio', name: `q-${q.id}`, checked: r.selected_option === i, onchange: () => setAnswer({ selected_option: i }) }),
          h('span', { class: 'opt-letter' }, `(${'ABCD'[i]})`), rich(opt, 'span'))));
    } else {
      const input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', maxlength: 16, value: r.numeric_answer ?? '', 'aria-label': 'Numerical answer', placeholder: 'Enter your answer' });
      let t;
      const commit = () => {
        const v = input.value.trim();
        if (v !== '' && parseNumeric(v) === null) { hint.textContent = 'Enter a valid number, e.g. 12, -3 or 2.5'; hint.style.color = 'var(--bad)'; return; }
        hint.textContent = 'Saved automatically. Integers or decimals; negative values allowed.'; hint.style.color = '';
        setAnswer({ numeric_answer: v === '' ? null : v }, false);
      };
      input.addEventListener('input', () => {
        input.value = input.value.replace(/[^0-9.\-+eE]/g, '');
        clearTimeout(t); t = setTimeout(commit, 600);
      });
      input.addEventListener('blur', () => { clearTimeout(t); commit(); });
      const key = (label, fn) => h('button', { type: 'button', onclick: () => { fn(); input.dispatchEvent(new Event('input')); input.focus(); } }, label);
      const hint = h('small', { class: 'hint' }, 'Saved automatically. Integers or decimals; negative values allowed.');
      body = h('div', { class: 'q-numeric' }, input,
        h('div', { class: 'keypad', 'aria-label': 'Number keypad' },
          ...'789456123'.split('').map((d) => key(d, () => { input.value += d; })),
          key('0', () => { input.value += '0'; }), key('.', () => { if (!input.value.includes('.')) input.value += '.'; }),
          key('−', () => { input.value = input.value.startsWith('-') ? input.value.slice(1) : '-' + input.value; }),
          key('⌫', () => { input.value = input.value.slice(0, -1); }), key('Clear', () => { input.value = ''; })),
        hint);
    }
    qPane.classList.remove('q-enter'); void qPane.offsetWidth; qPane.classList.add('q-enter');
    mount(qPane,
      h('div', { class: 'q-top' },
        h('h2', {}, `Question ${number}`, h('span', { class: 'muted', style: { fontWeight: 500, fontSize: '.85rem' } },
          ` · ${SUBJECT_LABEL[q.subject]} · Section ${q.section} (${q.qtype === 'mcq' ? 'Multiple choice' : 'Numerical value'})`)),
        h('span', { class: 'q-marks' }, 'Marks: ', h('b', { class: 'pos' }, `+${q.marks_correct}`), ' / ', h('b', { class: 'neg' }, String(q.marks_incorrect)))),
      h('div', { class: 'q-content' }, rich(q.content), questionImage(q.image_url)),
      body,
      h('p', { class: 'kbd-hint' }, 'Shortcuts: ', h('kbd', {}, 'A'), '–', h('kbd', {}, 'D'), ' choose · ', h('kbd', {}, '→'), ' save & next · ',
        h('kbd', {}, '←'), ' previous · ', h('kbd', {}, 'M'), ' mark for review · ', h('kbd', {}, 'X'), ' clear · ', h('kbd', {}, 'F'), ' full screen'));
    qPane.scrollTop = 0;
  }

  function drawPalette() {
    const sub = questions[current].subject;
    const counts = countStatuses(questions.filter((q) => q.subject === sub), responses);
    const legendItem = (s, extra = '') => h('div', { class: extra }, h('span', { class: `pq small ${s}` }, counts[s]), STATUS_LABEL[s]);
    const button = (q) => {
      const i = qIndex.get(q.id);
      const s = statusOf(q, responses[q.id]);
      return h('button', { class: `pq ${s} ${i === current ? 'current' : ''}`, title: `Question ${i + 1}: ${STATUS_LABEL[s]}`,
        'aria-label': `Question ${i + 1}, ${STATUS_LABEL[s]}`, 'aria-current': i === current ? 'true' : null, onclick: () => go(i) }, i + 1);
    };
    const inSub = questions.filter((q) => q.subject === sub);
    mount(side,
      h('div', { class: 'legend' },
        legendItem(STATUS.NOT_VISITED), legendItem(STATUS.NOT_ANSWERED), legendItem(STATUS.ANSWERED), legendItem(STATUS.MARKED),
        legendItem(STATUS.ANSWERED_MARKED, 'full')),
      h('div', { class: 'palette-head' }, `${SUBJECT_LABEL[sub]} — choose a question`),
      h('div', { style: { overflowY: 'auto' } },
        ['A', 'B'].filter((sec) => inSub.some((q) => q.section === sec)).map((sec) => [
          h('div', { class: 'palette-section' }, sec === 'A' ? 'Section A · MCQ' : 'Section B · Numerical'),
          h('div', { class: 'palette' }, inSub.filter((q) => q.section === sec).map(button))])));
  }

  function drawAll() { drawSubjects(); drawQuestion(); drawPalette(); }

  // ---------- actions ----------
  function visit(i) {
    const q = questions[i];
    const r = responses[q.id];
    if (!r || !r.visited) { responses[q.id] = { ...(r || {}), visited: true }; queueSave(q.id); }
    else if (!pending[q.id]) { queueSave(q.id); } // records the resume point on the server
  }
  function go(i) {
    if (i < 0 || i >= questions.length) return;
    current = i; visit(i); drawAll();
  }
  function setAnswer(patch, redraw = true) {
    const q = questions[current];
    responses[q.id] = { ...(responses[q.id] || {}), ...patch, visited: true };
    queueSave(q.id);
    if (redraw) drawQuestion();
    drawPalette(); drawSubjects();
  }
  function saveAndNext(mark) {
    const q = questions[current];
    const active = document.activeElement;
    if (active?.tagName === 'INPUT' && active.type === 'text') active.blur(); // commit numeric input
    responses[q.id] = { ...(responses[q.id] || {}), marked: !!mark, visited: true };
    queueSave(q.id);
    if (current < questions.length - 1) go(current + 1); else { drawAll(); toast('This is the last question. Review your answers or submit.', 'info'); }
  }
  function clearResponse() {
    setAnswer({ selected_option: null, numeric_answer: null });
  }

  function summaryTable() {
    const rows = SUBJECTS.filter((s) => questions.some((q) => q.subject === s)).map((s) => [SUBJECT_LABEL[s], countStatuses(questions.filter((q) => q.subject === s), responses)]);
    rows.push(['Total', countStatuses(questions, responses)]);
    const order = [STATUS.ANSWERED, STATUS.ANSWERED_MARKED, STATUS.NOT_ANSWERED, STATUS.MARKED, STATUS.NOT_VISITED];
    return h('div', { class: 'table-wrap' }, h('table', { class: 'summary-table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Subject'), order.map((s) => h('th', {}, STATUS_LABEL[s].replace(' (will be evaluated)', ''))))),
      h('tbody', {}, rows.map(([name, c]) => h('tr', {}, h('td', {}, h('b', {}, name)), order.map((s) => h('td', {}, c[s])))))));
  }

  async function confirmSubmit() {
    const counts = countStatuses(questions, responses);
    const attempted = counts[STATUS.ANSWERED] + counts[STATUS.ANSWERED_MARKED];
    const ok = await confirmDialog('Submit examination?',
      `You have attempted ${attempted} of ${questions.length} questions. After submission you cannot change any answer.`,
      { okText: 'Yes, submit', danger: true, extra: summaryTable() });
    if (ok) finish(false);
  }

  async function finish(auto, alreadyClosed = false) {
    if (submitting) return;
    submitting = true;
    stopTimers();
    mount(qPane, loading(auto ? 'Time is up — submitting your examination…' : 'Submitting your examination…'));
    try {
      // Push any queued answers first (the server accepts them for 30 s after time-up).
      if (!alreadyClosed) {
        for (let i = 0; i < 3 && Object.keys(pending).length; i++) {
          while (flushing) await new Promise((r) => setTimeout(r, 150));
          await flush();
        }
      }
      if (!alreadyClosed) await api.student.submit(attemptId, auto);
      localStorage.removeItem(pendingKey(attemptId));
      window.removeEventListener('beforeunload', beforeUnload);
      toast(auto ? 'Time over. Your examination was submitted automatically.' : 'Examination submitted successfully.', 'ok', 5000);
      navigate(`/student/summary/${attemptId}`);
    } catch (e) {
      submitting = false;
      toast(`Could not submit: ${errorText(e)}. Retrying…`, 'error', 6000);
      setTimeout(() => finish(auto), 4000);
    }
  }

  // ---------- timer ----------
  function tick() {
    const ms = remainingMs(paper.expires_at, clock);
    timerVal.textContent = formatHMS(ms);
    arc.style.strokeDashoffset = String(CIRC * (1 - Math.min(1, ms / totalMs)));
    timerBox.classList.toggle('warn', ms <= 30 * 60 * 1000 && ms > 5 * 60 * 1000);
    timerBox.classList.toggle('low', ms <= 5 * 60 * 1000);
    if (ms <= 0 && !submitting) finish(true);
  }
  timers.push(setInterval(tick, 1000));
  timers.push(setInterval(async () => { try { clock.resync(await api.serverTime()); } catch { /* offline */ } }, 60000));
  timers.push(setInterval(() => { if (Object.keys(pending).length) flush(); }, 5000));
  function stopTimers() { timers.forEach(clearInterval); }

  const onKey = (e) => {
    if (submitting || e.ctrlKey || e.altKey || e.metaKey || document.querySelector('.modal-backdrop')) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const q = questions[current];
    const k = e.key.toLowerCase();
    const choice = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 }[k];
    if (q.qtype === 'mcq' && choice !== undefined) setAnswer({ selected_option: choice });
    else if (k === 'arrowright' || k === 'n') saveAndNext(false);
    else if (k === 'arrowleft' || k === 'p') go(current - 1);
    else if (k === 'm') saveAndNext(true);
    else if (k === 'x') clearResponse();
    else if (k === 'f') toggleFullscreen();
    else return;
    e.preventDefault();
  };
  document.addEventListener('keydown', onKey);
  const onOnline = () => { setOnline(true); flush(); };
  const onOffline = () => setOnline(false);
  const beforeUnload = (e) => { if (Object.keys(pending).length) { e.preventDefault(); e.returnValue = ''; } };
  window.addEventListener('online', onOnline);
  window.addEventListener('offline', onOffline);
  window.addEventListener('beforeunload', beforeUnload);
  setOnline(online);

  tick();
  if (!submitting) { go(current); if (Object.keys(pending).length) flush(); }

  return () => {
    stopTimers();
    document.body.classList.remove('cbt-mode');
    document.removeEventListener('keydown', onKey);
    if (document.fullscreenElement) document.exitFullscreen?.();
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
    window.removeEventListener('beforeunload', beforeUnload);
  };
}
