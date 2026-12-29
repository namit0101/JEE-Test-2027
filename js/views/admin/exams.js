// Examination management: create, configure, choose questions, assign students, publish.
import { api } from '../../api/index.js';
import { h, mount, modal, field, toast, errorText, confirmDialog, badge, fmtDate, toLocalInput, fromLocalInput, emptyState, select } from '../../lib/dom.js';
import { SUBJECTS, ALL_SUBJECTS, SUBJECT_LABEL, DEFAULT_PATTERN } from '../../lib/scoring.js';
import { seriesOf, subjectsOfCode } from '../../lib/series.js';
import { defaultInstructions } from '../../api/demo.js';

export function examStatus(e) {
  const now = Date.now();
  if (!e.is_published) return badge('Draft');
  if (now < Date.parse(e.start_at)) return badge('Upcoming', 'blue');
  if (now > Date.parse(e.end_at)) return badge('Completed', 'dark');
  return badge('Live', 'ok');
}

export default async function exams(root, { navigate }) {
  let rows = await api.admin.listExams();
  let showSets = false;
  const list = h('div');

  function draw() {
    const shown = rows.filter((e) => showSets || !e.paper_code);
    const hiddenSets = rows.length - rows.filter((e) => !e.paper_code).length;
    mount(list,
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: showSets, onchange: (e) => { showSets = e.target.checked; draw(); } }),
        `Show the ${hiddenSets} paid paper sets (JEE, NEET, NDA and CUET)`),
      shown.length ? h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Examination', 'Window', 'Duration', 'Questions', 'Attempts', 'Access', 'Status', 'Results', ''].map((t) => h('th', {}, t)))),
        h('tbody', {}, shown.map((e) => h('tr', {},
          h('td', {}, h('b', {}, e.name), e.paper_code ? h('div', {}, badge(e.paper_code, 'blue')) : null),
          h('td', {}, fmtDate(e.start_at), h('div', { class: 'muted' }, 'to ' + fmtDate(e.end_at))),
          h('td', {}, `${e.duration_minutes} min`, h('div', { class: 'muted' }, `${e.compensatory_minutes} min comp.`)),
          h('td', { class: 'num' }, e.question_count || (e.paper_code ? `${seriesOf(e.paper_code)?.questions ?? '?'}*` : 0)),
          h('td', { class: 'num' }, e.attempt_count),
          h('td', {}, e.is_paid ? badge('Paid paper', 'warn') : e.assign_all ? badge('All students') : badge('Assigned')),
          h('td', {}, examStatus(e)),
          h('td', {}, e.results_published ? badge('Published', 'ok') : badge('Hidden')),
          h('td', {}, h('div', { class: 'row-actions' },
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => navigate(`/admin/exams/${e.id}`) }, 'Manage'),
            h('button', { class: 'btn btn-sm', onclick: () => navigate(`/admin/results/${e.id}`) }, 'Results')))))))) : emptyState('No examinations yet.'),
      showSets ? h('p', { class: 'muted' }, '* Demo mode creates paper-set questions when a student first opens the set.') : null);
  }

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Examinations'), h('p', {}, 'Create papers, set the window and duration, pick questions, assign students and publish.')),
      h('div', { class: 'toolbar' }, h('button', { class: 'btn btn-primary', onclick: () => examEditor(null, async (saved) => navigate(`/admin/exams/${saved.id}`)) }, '+ New examination'))),
    list);
  draw();
}

export function examEditor(exam, onSaved) {
  const isNew = !exam;
  const start = new Date(); start.setMinutes(0, 0, 0); start.setHours(start.getHours() + 1);
  exam = exam || {
    name: 'JEE Main 2027 — Mock Test', description: '', instructions: defaultInstructions(),
    duration_minutes: DEFAULT_PATTERN.duration_minutes, compensatory_minutes: DEFAULT_PATTERN.compensatory_minutes,
    start_at: start.toISOString(), end_at: new Date(start.getTime() + 7 * 86400000).toISOString(),
    mcq_per_subject: DEFAULT_PATTERN.mcq_per_subject, numerical_per_subject: DEFAULT_PATTERN.numerical_per_subject,
    is_published: false, results_published: false, show_solutions: true, assign_all: true, is_paid: false,
  };
  const err = h('div', { class: 'form-error', hidden: true });
  const form = h('form', {}, err,
    field('Examination name', h('input', { name: 'name', value: exam.name, required: true, maxlength: 150 })),
    field('Description', h('input', { name: 'description', value: exam.description || '' })),
    h('div', { class: 'form-grid' },
      field('Start date & time', h('input', { name: 'start_at', type: 'datetime-local', value: toLocalInput(exam.start_at) })),
      field('End date & time', h('input', { name: 'end_at', type: 'datetime-local', value: toLocalInput(exam.end_at) }), 'Students can start any time inside this window.'),
      field('Duration (minutes)', h('input', { name: 'duration_minutes', type: 'number', min: 1, max: 600, value: exam.duration_minutes }), 'JEE Main Paper 1: 180'),
      field('Compensatory duration (minutes)', h('input', { name: 'compensatory_minutes', type: 'number', min: 1, max: 720, value: exam.compensatory_minutes }), 'For eligible candidates: 240'),
      field('MCQs per subject (Section A)', h('input', { name: 'mcq_per_subject', type: 'number', min: 0, max: 60, value: exam.mcq_per_subject })),
      field('Numericals per subject (Section B)', h('input', { name: 'numerical_per_subject', type: 'number', min: 0, max: 30, value: exam.numerical_per_subject }))),
    field('Instructions shown before the exam', h('textarea', { name: 'instructions', rows: 6, value: exam.instructions || '' })),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'assign_all', checked: !!exam.assign_all }), 'Available to all students free (otherwise only assigned students)'),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'is_paid', checked: !!exam.is_paid }), 'Paid paper — open to every student; needs a paper credit or Unlimited plan'),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'is_published', checked: !!exam.is_published }), 'Published (visible to students)'),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'results_published', checked: !!exam.results_published }), 'Results published (students see marks, answers and solutions)'),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'show_solutions', checked: exam.show_solutions !== false }), 'Show solutions with published results'),
    h('div', { class: 'form-actions' },
      h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Cancel'),
      h('button', { class: 'btn btn-primary', type: 'submit' }, isNew ? 'Create examination' : 'Save')));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries([...form.querySelectorAll('[name]')].map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value]));
    const data = {
      ...(isNew ? {} : { id: exam.id }), name: d.name.trim(), description: d.description.trim(), instructions: d.instructions,
      start_at: fromLocalInput(d.start_at), end_at: fromLocalInput(d.end_at),
      duration_minutes: parseInt(d.duration_minutes, 10), compensatory_minutes: parseInt(d.compensatory_minutes, 10),
      mcq_per_subject: parseInt(d.mcq_per_subject, 10), numerical_per_subject: parseInt(d.numerical_per_subject, 10),
      assign_all: d.assign_all, is_paid: d.is_paid, is_published: d.is_published, results_published: d.results_published, show_solutions: d.show_solutions,
    };
    const problem = !data.name ? 'Name is required.' : !data.start_at || !data.end_at ? 'Set the start and end.'
      : Date.parse(data.end_at) <= Date.parse(data.start_at) ? 'End must be after start.'
      : !(data.duration_minutes > 0) || !(data.compensatory_minutes > 0) ? 'Durations must be positive.' : null;
    if (problem) { err.textContent = problem; err.hidden = false; return; }
    try { const saved = await api.admin.saveExam(data); toast('Examination saved', 'ok'); m.close(); onSaved(saved); }
    catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
  });
  const m = modal(isNew ? 'New examination' : 'Edit examination', form, { wide: true });
}

export async function examDetail(root, { params, navigate }) {
  const [examsAll, bank, students] = await Promise.all([api.admin.listExams(), api.admin.listQuestions(), api.admin.listStudents()]);
  const exam = examsAll.find((e) => e.id === params.id);
  if (!exam) { mount(root, emptyState('Examination not found.')); return; }
  let selected = await api.admin.getExamQuestions(exam.id);
  let assigned = new Set(await api.admin.getAssignments(exam.id));
  const locked = exam.attempt_count > 0;
  const qById = new Map(bank.map((q) => [q.id, q]));
  const body = h('div');
  let tab = 'questions';

  const save = async (patch, msg) => {
    try { Object.assign(exam, await api.admin.saveExam({ ...exam, ...patch })); toast(msg, 'ok'); drawHead(); }
    catch (e) { toast(errorText(e), 'error'); }
  };

  const head = h('div');
  function drawHead() {
    mount(head,
      h('div', { class: 'page-head' },
        h('div', {}, h('a', { href: '#/admin/exams' }, '‹ Examinations'), h('h1', {}, exam.name),
          h('p', {}, `${fmtDate(exam.start_at)} → ${fmtDate(exam.end_at)} · ${exam.duration_minutes} min (${exam.compensatory_minutes} min compensatory)`)),
        h('div', { class: 'toolbar' }, examStatus(exam),
          h('button', { class: 'btn', onclick: () => examEditor(exam, () => examDetail(root, { params, navigate })) }, 'Edit settings'),
          h('button', { class: `btn ${exam.is_published ? '' : 'btn-primary'}`, onclick: () => save({ is_published: !exam.is_published }, exam.is_published ? 'Unpublished' : 'Published') }, exam.is_published ? 'Unpublish' : 'Publish'),
          h('button', { class: 'btn', onclick: () => save({ results_published: !exam.results_published }, exam.results_published ? 'Results hidden' : 'Results published') }, exam.results_published ? 'Hide results' : 'Publish results'),
          h('button', { class: 'btn btn-danger', onclick: async () => {
            if (await confirmDialog('Delete examination', `Delete “${exam.name}” with all its attempts and responses? This cannot be undone.`, { okText: 'Delete', danger: true })) {
              try { await api.admin.deleteExam(exam.id); toast('Examination deleted', 'ok'); navigate('/admin/exams'); } catch (e) { toast(errorText(e), 'error'); }
            }
          } }, 'Delete'))),
      h('div', { class: 'tabs' },
        ['questions', 'students'].map((t) => h('button', { class: tab === t ? 'active' : '', onclick: () => { tab = t; drawHead(); draw(); } },
          t === 'questions' ? `Questions (${selected.length})` : `Assigned students (${exam.assign_all || exam.is_paid ? 'all' : assigned.size})`))));
  }

  function draw() { if (tab === 'questions') drawQuestions(); else drawStudents(); }

  function drawQuestions() {
    const series = seriesOf(exam.paper_code);
    const target = series?.questions ?? (exam.mcq_per_subject + exam.numerical_per_subject) * 3;
    const counts = (series ? subjectsOfCode(series, exam.paper_code) : ALL_SUBJECTS.filter((s) => SUBJECTS.includes(s) || selected.some((x) => x.subject === s))).map((s) => {
      const mine = selected.filter((x) => x.subject === s);
      if ((series && series.id !== 'jee') || !SUBJECTS.includes(s)) return `${SUBJECT_LABEL[s]}: ${mine.length} questions`;
      return `${SUBJECT_LABEL[s]}: ${mine.filter((x) => x.section === 'A').length}/${exam.mcq_per_subject} MCQ, ${mine.filter((x) => x.section === 'B').length}/${exam.numerical_per_subject} numerical`;
    });
    const picker = h('div');
    const filt = { subject: 'physics', qtype: 'mcq', q: '' };
    const drawPicker = () => {
      const chosen = new Set(selected.map((x) => x.question_id));
      const avail = bank.filter((q) => q.is_active && !q.paper_code && q.subject === filt.subject && q.qtype === filt.qtype &&
        (!filt.q || `${q.content} ${q.chapter} ${q.topic}`.toLowerCase().includes(filt.q)));
      mount(picker, avail.length ? h('div', { class: 'table-wrap', style: { maxHeight: '420px', overflow: 'auto' } }, h('table', {},
        h('tbody', {}, avail.map((q) => h('tr', {},
          h('td', {}, h('input', { type: 'checkbox', checked: chosen.has(q.id), disabled: locked, onchange: (e) => {
            if (e.target.checked) {
              const sec = q.qtype === 'mcq' ? 'A' : 'B';
              const pos = selected.filter((x) => x.subject === q.subject && x.section === sec).length + 1;
              selected.push({ question_id: q.id, subject: q.subject, section: sec, position: pos });
            } else {
              selected = selected.filter((x) => x.question_id !== q.id);
              renumber();
            }
            dirty.hidden = false;
          } })),
          h('td', {}, h('div', { class: 'clip' }, q.content)), h('td', {}, q.chapter), h('td', {}, q.difficulty)))))) : emptyState('No visible questions of this kind in the bank.'));
    };
    const renumber = () => {
      for (const s of ALL_SUBJECTS) for (const sec of ['A', 'B']) selected.filter((x) => x.subject === s && x.section === sec).forEach((x, i) => { x.position = i + 1; });
    };
    const dirty = h('button', { class: 'btn btn-accent', hidden: true, onclick: async () => {
      try { await api.admin.setExamQuestions(exam.id, selected); toast('Question selection saved', 'ok'); dirty.hidden = true; drawHead(); }
      catch (e) { toast(errorText(e), 'error'); }
    } }, 'Save question selection');

    mount(body,
      locked ? h('p', { class: 'form-error' }, 'Students have already started this examination, so its questions are locked.') : null,
      exam.paper_code ? h('p', { class: 'muted' }, `This is paper set ${exam.paper_code}. Its questions come from the paper generator; see the JEE 2027 Answer tab for the key.`) : null,
      h('div', { class: 'card' },
        h('h3', {}, `Selected: ${selected.length} of ${target} (pattern)`),
        h('ul', {}, counts.map((c) => h('li', {}, c))),
        h('div', { class: 'toolbar' },
          // Auto-fill picks a JEE paper, so it is offered only for JEE sets and the admin's own exams.
          series && series.id !== 'jee' ? null : h('button', { class: 'btn btn-primary', disabled: locked, onclick: async () => {
            if (!(await confirmDialog('Auto-fill paper', `Replace the selection with random visible questions: ${exam.mcq_per_subject} MCQ + ${exam.numerical_per_subject} numerical per subject?`))) return;
            try { const n = await api.admin.autofillExam(exam.id); selected = await api.admin.getExamQuestions(exam.id); toast(`${n} questions selected`, 'ok'); drawHead(); draw(); }
            catch (e) { toast(errorText(e), 'error'); }
          } }, 'Auto-fill to JEE pattern'), dirty)),
      h('div', { class: 'card' }, h('h3', {}, 'Pick questions manually'),
        h('div', { class: 'filters' },
          select(ALL_SUBJECTS.map((s) => [s, SUBJECT_LABEL[s]]), filt.subject, { onchange: (e) => { filt.subject = e.target.value; drawPicker(); } }),
          select([['mcq', 'Section A — MCQ'], ['numerical', 'Section B — Numerical']], filt.qtype, { onchange: (e) => { filt.qtype = e.target.value; drawPicker(); } }),
          h('input', { type: 'search', placeholder: 'Search…', oninput: (e) => { filt.q = e.target.value.toLowerCase(); drawPicker(); } })),
        picker),
      h('div', { class: 'card' }, h('h3', {}, 'Paper order'),
        selected.length ? h('ol', {}, selected.map((x) => h('li', {}, `${SUBJECT_LABEL[x.subject]} ${x.section}${x.position}: `,
          h('span', { class: 'muted' }, (qById.get(x.question_id)?.content || '(paper-set question)').slice(0, 110))))) : emptyState('No questions selected.')));
    drawPicker();
  }

  function drawStudents() {
    if (exam.assign_all || exam.is_paid) {
      mount(body, h('div', { class: 'card' }, h('p', {}, exam.is_paid
        ? 'This is a paid paper: every student can see it and starts it with a paper credit or the Unlimited plan.'
        : 'This examination is available to all active students. Untick “Available to all students” in settings to assign specific students.')));
      return;
    }
    const dirty = h('button', { class: 'btn btn-accent', hidden: true, onclick: async () => {
      try { await api.admin.setAssignments(exam.id, [...assigned]); toast('Assignments saved', 'ok'); dirty.hidden = true; drawHead(); }
      catch (e) { toast(errorText(e), 'error'); }
    } }, 'Save assignments');
    mount(body, h('div', { class: 'card' },
      h('div', { class: 'toolbar' },
        h('button', { class: 'btn btn-sm', onclick: () => { students.filter((s) => !s.is_disabled).forEach((s) => assigned.add(s.id)); dirty.hidden = false; drawStudents(); } }, 'Select all active'),
        h('button', { class: 'btn btn-sm', onclick: () => { assigned.clear(); dirty.hidden = false; drawStudents(); } }, 'Clear'), dirty),
      students.length ? h('div', { class: 'table-wrap', style: { marginTop: '12px' } }, h('table', {},
        h('thead', {}, h('tr', {}, ['', 'Name', 'ID', 'Email', 'Status'].map((t) => h('th', {}, t)))),
        h('tbody', {}, students.map((s) => h('tr', {},
          h('td', {}, h('input', { type: 'checkbox', checked: assigned.has(s.id), onchange: (e) => { e.target.checked ? assigned.add(s.id) : assigned.delete(s.id); dirty.hidden = false; } })),
          h('td', {}, s.full_name), h('td', {}, s.student_code || '—'), h('td', {}, s.email),
          h('td', {}, s.is_disabled ? badge('Disabled', 'bad') : badge('Active', 'ok'))))))) : emptyState('No students yet.')));
  }

  mount(root, head, body);
  drawHead(); draw();
}
