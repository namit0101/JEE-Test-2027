// Question bank: create / edit / delete / hide, MCQ + numerical, LaTeX, images, solutions.
import { api } from '../../api/index.js';
import { h, mount, modal, field, select, toast, errorText, confirmDialog, badge, emptyState } from '../../lib/dom.js';
import { rich, questionImage } from '../../lib/rich.js';
import { ALL_SUBJECTS as SUBJECTS, SUBJECT_LABEL } from '../../lib/scoring.js';

const PAGE = 50;

export default async function questions(root) {
  let all = await api.admin.listQuestions();
  const state = { subject: '', qtype: '', difficulty: '', paper: 'bank', q: '', page: 0 };
  const list = h('div');
  const count = h('span', { class: 'muted' });

  const filters = h('div', { class: 'filters' },
    h('input', { type: 'search', placeholder: 'Search text, chapter, topic…', oninput: (e) => { state.q = e.target.value.toLowerCase(); state.page = 0; draw(); } }),
    select([['', 'All subjects'], ...SUBJECTS.map((s) => [s, SUBJECT_LABEL[s]])], '', { onchange: (e) => { state.subject = e.target.value; state.page = 0; draw(); } }),
    select([['', 'All types'], ['mcq', 'MCQ (Section A)'], ['numerical', 'Numerical (Section B)']], '', { onchange: (e) => { state.qtype = e.target.value; state.page = 0; draw(); } }),
    select([['', 'All difficulty'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']], '', { onchange: (e) => { state.difficulty = e.target.value; state.page = 0; draw(); } }),
    select([['bank', 'Own questions'], ['sets', 'Paper-set questions'], ['all', 'All questions']], 'bank', { onchange: (e) => { state.paper = e.target.value; state.page = 0; draw(); } }),
    count);

  function filtered() {
    return all.filter((q) =>
      (!state.subject || q.subject === state.subject) && (!state.qtype || q.qtype === state.qtype) &&
      (!state.difficulty || q.difficulty === state.difficulty) &&
      (state.paper === 'all' || (state.paper === 'sets' ? !!q.paper_code : !q.paper_code)) &&
      (!state.q || `${q.content} ${q.chapter} ${q.topic} ${q.paper_code || ''}`.toLowerCase().includes(state.q)));
  }

  function draw() {
    const rows = filtered();
    count.textContent = `${rows.length} question(s)`;
    const pageRows = rows.slice(state.page * PAGE, (state.page + 1) * PAGE);
    if (!rows.length) { mount(list, emptyState('No questions match. Use “+ Add question” to create one.')); return; }
    mount(list, h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Subject', 'Chapter / Topic', 'Question', 'Type', 'Level', 'Marks', 'Visible', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, pageRows.map((q) => h('tr', {},
        h('td', {}, h('b', { class: `subject-${q.subject}` }, SUBJECT_LABEL[q.subject]), q.paper_code ? h('div', {}, badge(q.paper_code, 'blue')) : null),
        h('td', {}, q.chapter || '—', h('div', { class: 'muted' }, q.topic || '')),
        h('td', {}, h('div', { class: 'clip' }, q.content)),
        h('td', {}, q.qtype === 'mcq' ? 'MCQ' : 'Numerical'),
        h('td', {}, badge(q.difficulty, q.difficulty === 'hard' ? 'bad' : q.difficulty === 'medium' ? 'warn' : 'ok')),
        h('td', {}, `+${q.marks_correct} / ${q.marks_incorrect}`),
        h('td', {}, q.is_active ? badge('Visible', 'ok') : badge('Hidden')),
        h('td', {}, h('div', { class: 'row-actions' },
          h('button', { class: 'btn btn-sm', onclick: () => preview(q) }, 'View'),
          h('button', { class: 'btn btn-sm', onclick: () => edit(q) }, 'Edit'),
          h('button', { class: 'btn btn-sm', onclick: () => toggle(q) }, q.is_active ? 'Hide' : 'Show'),
          h('button', { class: 'btn btn-sm btn-danger', onclick: () => remove(q) }, 'Delete')))))))),
    rows.length > PAGE ? h('div', { class: 'form-actions' },
      h('button', { class: 'btn btn-sm', disabled: state.page === 0, onclick: () => { state.page--; draw(); } }, '‹ Previous'),
      h('span', { class: 'muted' }, `Page ${state.page + 1} of ${Math.ceil(rows.length / PAGE)}`),
      h('button', { class: 'btn btn-sm', disabled: (state.page + 1) * PAGE >= rows.length, onclick: () => { state.page++; draw(); } }, 'Next ›')) : null);
  }

  async function reload() { all = await api.admin.listQuestions(); draw(); }

  async function toggle(q) {
    try { await api.admin.saveQuestion({ ...q, is_active: !q.is_active }); toast(q.is_active ? 'Question hidden' : 'Question visible', 'ok'); reload(); }
    catch (e) { toast(errorText(e), 'error'); }
  }
  async function remove(q) {
    if (!(await confirmDialog('Delete question', 'Delete this question permanently? Questions used in an examination cannot be deleted — hide them instead.', { okText: 'Delete', danger: true }))) return;
    try { await api.admin.deleteQuestion(q.id); toast('Question deleted', 'ok'); reload(); }
    catch (e) { toast(/foreign key|violates/i.test(errorText(e)) ? 'This question is used in an examination. Hide it instead.' : errorText(e), 'error'); }
  }
  function preview(q) { modal('Question preview', questionPreview(q), { wide: true }); }
  function edit(q) { questionEditor(q, reload); }

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Question Bank'), h('p', {}, 'Organise questions by subject, chapter, topic and difficulty. Write equations in LaTeX between $…$.')),
      h('div', { class: 'toolbar' }, h('button', { class: 'btn btn-primary', onclick: () => edit(null) }, '+ Add question'))),
    filters, list);
  draw();
}

export function questionPreview(q) {
  return h('div', { class: 'answer-key-item' },
    h('div', { class: 'qhead' }, badge(SUBJECT_LABEL[q.subject], 'dark'), badge(q.qtype === 'mcq' ? 'MCQ' : 'Numerical', 'blue'), q.chapter ? badge(q.chapter) : null),
    rich(q.content), questionImage(q.image_url),
    q.qtype === 'mcq' ? h('ol', { class: 'opts' }, (q.options || []).map((o, i) =>
      h('li', { class: i === q.correct_option ? 'correct' : '' }, `(${'ABCD'[i]}) `, rich(o, 'span')))) : null,
    h('div', { class: 'answer-line' }, h('b', {}, 'Answer: '),
      q.qtype === 'mcq' ? `(${'ABCD'[q.correct_option]})` : `${q.correct_numeric}${Number(q.tolerance) ? ` (± ${q.tolerance})` : ''}`),
    q.solution ? h('div', { class: 'method' }, h('b', {}, 'Method: '), rich(q.solution, 'span')) : null,
    questionImage(q.solution_image_url, 'Solution figure'));
}

function questionEditor(q, onSaved) {
  const isNew = !q;
  q = q || { subject: 'physics', qtype: 'mcq', difficulty: 'medium', options: ['', '', '', ''], correct_option: 0, marks_correct: 4, marks_incorrect: -1, tolerance: 0, is_active: true, chapter: '', topic: '', content: '', solution: '' };
  const err = h('div', { class: 'form-error', hidden: true });
  let imageRef = q.image_url || null;
  let solImageRef = q.solution_image_url || null;
  const livePreview = h('div', { class: 'answer-key-item' });

  const content = h('textarea', { name: 'content', rows: 5, value: q.content, oninput: refresh });
  const optInputs = [0, 1, 2, 3].map((i) => h('input', { name: `opt${i}`, value: q.options?.[i] ?? '', placeholder: `Option ${'ABCD'[i]}`, oninput: refresh }));
  const correctSel = select([[0, 'A'], [1, 'B'], [2, 'C'], [3, 'D']], q.correct_option ?? 0, { name: 'correct_option' });
  const numAns = h('input', { name: 'correct_numeric', type: 'number', step: 'any', value: q.correct_numeric ?? '' });
  const tol = h('input', { name: 'tolerance', type: 'number', step: 'any', min: 0, value: q.tolerance ?? 0 });
  const mcqBox = h('div', {}, h('div', { class: 'form-grid' }, optInputs.map((inp, i) => field(`Option ${'ABCD'[i]}`, inp))), field('Correct option', correctSel));
  const numBox = h('div', { class: 'form-grid' }, field('Correct numerical answer', numAns), field('Accepted tolerance (±)', tol, '0 = exact match'));
  const typeSel = select([['mcq', 'MCQ — Section A'], ['numerical', 'Numerical — Section B']], q.qtype, { name: 'qtype', onchange: syncType });
  function syncType() { mcqBox.hidden = typeSel.value !== 'mcq'; numBox.hidden = typeSel.value !== 'numerical'; }

  const imgName = h('small', { class: 'hint' }, imageRef ? 'Image attached' : 'No image');
  const solImgName = h('small', { class: 'hint' }, solImageRef ? 'Image attached' : 'No image');
  const uploader = (setter, label) => h('input', { type: 'file', accept: 'image/png,image/jpeg,image/gif,image/webp', onchange: async (e) => {
    const f = e.target.files[0]; if (!f) return;
    label.textContent = 'Uploading…';
    try { setter(await api.admin.uploadImage(f)); label.textContent = 'Image attached'; refresh(); }
    catch (ex) { label.textContent = errorText(ex); }
  } });

  const form = h('form', { novalidate: true }, err,
    h('div', { class: 'form-grid' },
      field('Subject', select(SUBJECTS.map((s) => [s, SUBJECT_LABEL[s]]), q.subject, { name: 'subject' })),
      field('Question type', typeSel),
      field('Chapter', h('input', { name: 'chapter', value: q.chapter })),
      field('Topic', h('input', { name: 'topic', value: q.topic })),
      field('Difficulty', select([['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']], q.difficulty, { name: 'difficulty' })),
      h('div', { class: 'form-grid' },
        field('Marks if correct', h('input', { name: 'marks_correct', type: 'number', step: 'any', value: q.marks_correct })),
        field('Marks if wrong', h('input', { name: 'marks_incorrect', type: 'number', step: 'any', value: q.marks_incorrect })))),
    field('Question text', content, 'LaTeX: inline $x^2$, display $$\\int_0^1 x\\,dx$$'),
    field('Question image', h('div', {}, uploader((v) => { imageRef = v; }, imgName), imgName,
      h('button', { class: 'btn btn-sm', type: 'button', onclick: () => { imageRef = null; imgName.textContent = 'No image'; refresh(); } }, 'Remove'))),
    mcqBox, numBox,
    field('Detailed solution / method', h('textarea', { name: 'solution', rows: 4, value: q.solution || '', oninput: refresh })),
    field('Solution image', h('div', {}, uploader((v) => { solImageRef = v; }, solImgName), solImgName)),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'is_active', checked: q.is_active !== false }), 'Visible (can be used in examinations)'),
    h('h3', {}, 'Live preview'), livePreview,
    h('div', { class: 'form-actions' },
      h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Cancel'),
      h('button', { class: 'btn btn-primary', type: 'submit' }, isNew ? 'Create question' : 'Save changes')));

  function collect() {
    const d = Object.fromEntries([...form.querySelectorAll('[name]')].filter((el) => el.type !== 'file').map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value]));
    const out = {
      ...(isNew ? {} : { id: q.id }), subject: d.subject, qtype: d.qtype, chapter: d.chapter.trim(), topic: d.topic.trim(),
      difficulty: d.difficulty, content: d.content.trim(), solution: d.solution.trim(), image_url: imageRef, solution_image_url: solImageRef,
      marks_correct: Number(d.marks_correct), marks_incorrect: Number(d.marks_incorrect), is_active: d.is_active,
    };
    if (d.qtype === 'mcq') Object.assign(out, { options: [0, 1, 2, 3].map((i) => d[`opt${i}`].trim()), correct_option: Number(d.correct_option), correct_numeric: null, tolerance: 0 });
    else Object.assign(out, { options: null, correct_option: null, correct_numeric: d.correct_numeric === '' ? null : Number(d.correct_numeric), tolerance: Math.abs(Number(d.tolerance) || 0) });
    return out;
  }
  function refresh() { const p = collect(); mount(livePreview, ...questionPreview({ ...p, correct_option: p.correct_option ?? 0 }).childNodes); }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = collect();
    const problem = !data.content ? 'Question text is required.'
      : data.qtype === 'mcq' && data.options.some((o) => !o) ? 'Fill in all four options.'
      : data.qtype === 'numerical' && (data.correct_numeric === null || !Number.isFinite(data.correct_numeric)) ? 'Enter the numerical answer.'
      : !Number.isFinite(data.marks_correct) || !Number.isFinite(data.marks_incorrect) ? 'Marks must be numbers.' : null;
    if (problem) { err.textContent = problem; err.hidden = false; return; }
    try { await api.admin.saveQuestion(data); toast(isNew ? 'Question created' : 'Question saved', 'ok'); m.close(); onSaved(); }
    catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
  });

  const m = modal(isNew ? 'Add question' : 'Edit question', form, { wide: true });
  syncType(); refresh();
}
