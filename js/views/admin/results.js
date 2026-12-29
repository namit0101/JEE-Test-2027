// Results management: per-exam results, rankings, response review, CSV export, publish/hide.
import { api } from '../../api/index.js';
import { h, mount, modal, toast, errorText, badge, fmtDate, emptyState } from '../../lib/dom.js';
import { SUBJECTS as JEE_SUBJECTS, ALL_SUBJECTS, SUBJECT_LABEL } from '../../lib/scoring.js';
import { toCSV, downloadCSV } from '../../lib/csv.js';
import { rich } from '../../lib/rich.js';
import { examStatus } from './exams.js';

export default async function results(root, { navigate }) {
  const exams = (await api.admin.listExams()).filter((e) => e.attempt_count > 0 || !e.paper_code);
  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Results'), h('p', {}, 'Choose an examination to view marks, rankings and responses.')),
      h('button', { class: 'btn', onclick: async () => {
        try { const n = await api.admin.finalizeExpired(); toast(`${n} expired attempt(s) auto-submitted`, 'ok'); } catch (e) { toast(errorText(e), 'error'); }
      } }, 'Close expired attempts')),
    exams.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Examination', 'Status', 'Attempts', 'Results', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, exams.map((e) => h('tr', {},
        h('td', {}, h('b', {}, e.name), e.paper_code ? h('div', {}, badge(e.paper_code, 'blue')) : null),
        h('td', {}, examStatus(e)), h('td', { class: 'num' }, e.attempt_count),
        h('td', {}, e.results_published ? badge('Published', 'ok') : badge('Hidden')),
        h('td', {}, h('button', { class: 'btn btn-sm btn-primary', onclick: () => navigate(`/admin/results/${e.id}`) }, 'Open'))))))) : emptyState('No examinations yet.'));
}

export async function examResults(root, { params }) {
  const exam = (await api.admin.listExams()).find((e) => e.id === params.id);
  if (!exam) { mount(root, emptyState('Examination not found.')); return; }
  const rows = await api.admin.examResults(exam.id);
  const submitted = rows.filter((r) => r.status === 'submitted');
  const avg = submitted.length ? (submitted.reduce((s, r) => s + Number(r.score), 0) / submitted.length).toFixed(2) : '—';
  const pubBtn = h('button', { class: 'btn btn-accent', onclick: async () => {
    try {
      const saved = await api.admin.saveExam({ ...exam, results_published: !exam.results_published });
      exam.results_published = saved.results_published;
      pubBtn.textContent = exam.results_published ? 'Hide results' : 'Publish results';
      toast(exam.results_published ? 'Results published to students' : 'Results hidden from students', 'ok');
    } catch (e) { toast(errorText(e), 'error'); }
  } }, exam.results_published ? 'Hide results' : 'Publish results');

  // The subjects this paper really has (a paper nobody has finished shows the JEE three).
  const found = ALL_SUBJECTS.filter((s) => rows.some((r) => r.subject_scores?.[s]));
  const SUBJECTS = found.length ? found : JEE_SUBJECTS;

  const exportCSV = () => {
    const cols = [
      { key: 'rank', label: 'Rank' }, { key: 'name', label: 'Name' }, { key: 'code', label: 'Student ID' }, { key: 'email', label: 'Email' },
      { key: 'status', label: 'Status' }, { key: (r) => (r.auto_submitted ? 'yes' : 'no'), label: 'Auto-submitted' },
      { key: 'score', label: 'Score' }, { key: 'max_score', label: 'Max' }, { key: 'percentage', label: 'Percentage' },
      { key: 'correct', label: 'Correct' }, { key: 'incorrect', label: 'Incorrect' }, { key: 'unanswered', label: 'Unanswered' },
      ...SUBJECTS.map((s) => ({ key: (r) => r.subject_scores?.[s]?.score ?? '', label: SUBJECT_LABEL[s] })),
      { key: (r) => r.started_at ? new Date(r.started_at).toLocaleString('en-IN') : '', label: 'Started' },
      { key: (r) => r.submitted_at ? new Date(r.submitted_at).toLocaleString('en-IN') : '', label: 'Submitted' },
    ];
    downloadCSV(`results-${(exam.paper_code || exam.name).replace(/[^a-z0-9]+/gi, '-')}.csv`, toCSV(rows, cols));
  };

  mount(root,
    h('div', { class: 'page-head' },
      h('div', {}, h('a', { href: '#/admin/results' }, '‹ Results'), h('h1', {}, exam.name), h('p', {}, `${submitted.length} submitted · average score ${avg}`)),
      h('div', { class: 'toolbar' }, pubBtn, h('button', { class: 'btn btn-primary', onclick: exportCSV, disabled: !rows.length }, 'Export CSV (Excel)'))),
    rows.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Rank', 'Student', 'Status', 'Score', '%', 'Correct', 'Wrong', 'Blank', ...SUBJECTS.map((s) => SUBJECT_LABEL[s]), ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, rows.map((r) => h('tr', {},
        h('td', { class: 'num' }, r.rank ?? '—'),
        h('td', {}, h('b', {}, r.name), h('div', { class: 'muted' }, r.code || r.email)),
        h('td', {}, r.status === 'submitted' ? badge(r.auto_submitted ? 'Auto-submitted' : 'Submitted', 'ok') : badge('In progress', 'warn')),
        h('td', { class: 'num' }, r.score ?? '—'), h('td', { class: 'num' }, r.percentage ?? '—'),
        h('td', { class: 'num' }, r.correct ?? '—'), h('td', { class: 'num' }, r.incorrect ?? '—'), h('td', { class: 'num' }, r.unanswered ?? '—'),
        SUBJECTS.map((s) => h('td', { class: 'num' }, r.subject_scores?.[s]?.score ?? '—')),
        h('td', {}, r.status === 'submitted' ? h('button', { class: 'btn btn-sm', onclick: () => responses(r) }, 'Responses') : null)))))) : emptyState('No attempts yet.'));
}

async function responses(r) {
  const rows = await api.admin.attemptDetail(r.attempt_id);
  const filterSel = h('select', { onchange: () => draw() },
    [['all', 'All'], ['correct', 'Correct'], ['incorrect', 'Incorrect'], ['unanswered', 'Unanswered']].map(([v, l]) => h('option', { value: v }, l)));
  const list = h('div');
  function draw() {
    const f = filterSel.value;
    const shown = rows.filter((x) => f === 'all' || (f === 'correct' ? x.is_correct === true : f === 'incorrect' ? x.is_correct === false : x.is_correct === null));
    mount(list, shown.length ? shown.map((x) => answerCard(x)) : emptyState('Nothing here.'));
  }
  modal(`Responses — ${r.name} (${r.score}/${r.max_score})`, h('div', {}, h('div', { class: 'filters' }, filterSel), list), { wide: true });
  draw();
}

export function answerCard(x, { showKey = true } = {}) {
  const yours = x.qtype === 'mcq'
    ? (x.selected_option === null || x.selected_option === undefined ? 'Not answered' : `(${'ABCD'[x.selected_option]})`)
    : (x.numeric_answer ?? 'Not answered');
  const status = x.is_correct === true ? badge(`Correct +${x.marks_awarded}`, 'ok') : x.is_correct === false ? badge(`Incorrect ${x.marks_awarded}`, 'bad') : badge('Unanswered');
  return h('div', { class: 'answer-key-item' },
    h('div', { class: 'qhead' }, h('b', {}, `${SUBJECT_LABEL[x.subject]} · ${x.section}${x.position}`), status),
    rich(x.content),
    x.qtype === 'mcq' ? h('ol', { class: 'opts' }, (x.options || []).map((o, i) => h('li', {
      class: showKey && i === x.correct_option ? 'correct' : i === x.selected_option && x.is_correct === false ? 'chosen-wrong' : '',
    }, `(${'ABCD'[i]}) `, rich(o, 'span'), i === x.selected_option ? ' ← chosen' : ''))) : null,
    h('div', { class: 'answer-line' }, h('b', {}, 'Student answer: '), yours,
      showKey ? [' · ', h('b', {}, 'Correct: '), x.qtype === 'mcq' ? `(${'ABCD'[x.correct_option]})` : String(x.correct_numeric)] : null),
    x.solution ? h('div', { class: 'method' }, h('b', {}, 'Method: '), rich(x.solution, 'span')) : null);
}
