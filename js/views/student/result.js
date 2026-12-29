// Published result: score, percentage, rank, subject-wise marks, answers and solutions.
import { api } from '../../api/index.js';
import { h, mount, badge, fmtDate, emptyState } from '../../lib/dom.js';
import { ALL_SUBJECTS as SUBJECTS, SUBJECT_LABEL } from '../../lib/scoring.js';
import { seriesOfExam } from '../../lib/series.js';
import { answerCard } from '../admin/results.js';

export default async function result(root, { params, navigate }) {
  const r = await api.student.myResult(params.id);
  const series = seriesOfExam(r.exam);
  let filter = 'all';
  const list = h('div');
  function draw() {
    const shown = r.questions.filter((x) => filter === 'all' || (filter === 'correct' ? x.is_correct === true : filter === 'incorrect' ? x.is_correct === false : x.is_correct === null));
    mount(list, shown.length ? shown.map((x) => answerCard(x)) : emptyState('Nothing here.'));
  }
  const stat = (label, value, sub) => h('div', { class: 'stat' }, h('div', { class: 'label' }, label), h('div', { class: 'value' }, value), sub ? h('div', { class: 'sub' }, sub) : null);
  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('a', { href: '#/student/history' }, '‹ History'), h('h1', {}, r.exam.name), h('p', {}, `Submitted ${fmtDate(r.submitted_at)}`)),
      h('div', { class: 'toolbar' }, h('button', { class: 'btn', onclick: () => navigate(`/student/summary/${params.id}`) }, 'Summary'), h('button', { class: 'btn', onclick: () => window.print() }, 'Print'))),
    h('div', { class: 'stats' },
      stat('Score', `${r.score} / ${r.max_score}`), stat('Percentage', `${r.percentage}%`),
      stat('Rank', r.rank ? `${r.rank}` : '—', `of ${r.candidates} candidate(s)`),
      stat('Correct', r.correct, `+${series.plus} each`), stat('Incorrect', r.incorrect, `−${-series.minus} each`), stat('Unanswered', r.unanswered, '0 marks')),
    h('div', { class: 'card' }, h('h2', {}, 'Subject-wise score'),
      h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Subject', 'Score', 'Max', 'Correct', 'Incorrect', 'Unanswered'].map((t) => h('th', {}, t)))),
        h('tbody', {}, SUBJECTS.filter((s) => r.subject_scores?.[s]).map((s) => {
          const x = r.subject_scores[s];
          return h('tr', {}, h('td', {}, h('b', { class: `subject-${s}` }, SUBJECT_LABEL[s])), h('td', { class: 'num' }, x.score), h('td', { class: 'num' }, x.max),
            h('td', { class: 'num' }, x.correct), h('td', { class: 'num' }, x.incorrect), h('td', { class: 'num' }, x.unanswered));
        }))))),
    h('div', { class: 'card' }, h('h2', {}, 'Answers and solutions'),
      h('div', { class: 'tabs' }, [['all', 'All'], ['correct', 'Correct'], ['incorrect', 'Incorrect'], ['unanswered', 'Unanswered']].map(([k, l]) =>
        h('button', { class: filter === k ? 'active' : '', onclick: (e) => { filter = k; e.target.parentNode.querySelectorAll('button').forEach((b) => b.classList.remove('active')); e.target.classList.add('active'); draw(); } }, l))),
      list),
    badge('Answer keys are shown only after results are published.', 'blue'));
  draw();
}
