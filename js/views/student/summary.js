// Post-submission summary: every question with its status and the student's own answer,
// plus attempted / not attempted / marked-for-review totals. Correctness appears only
// after the admin publishes results.
import { api } from '../../api/index.js';
import { h, mount, badge, fmtDate, emptyState } from '../../lib/dom.js';
import { STATUS, STATUS_LABEL, statusOf } from '../../lib/palette.js';
import { ALL_SUBJECTS as SUBJECTS, SUBJECT_LABEL, isAnswered } from '../../lib/scoring.js';
import { rich } from '../../lib/rich.js';
import { seriesOfExam } from '../../lib/series.js';

export default async function summary(root, { params, navigate }) {
  const s = await api.student.attemptSummary(params.id);
  const qs = s.questions.map((q, i) => ({ ...q, number: i + 1, status: statusOf(q, q) }));
  const tally = (list) => ({
    total: list.length,
    attempted: list.filter((q) => isAnswered(q, q)).length,
    marked: list.filter((q) => q.marked).length,
    markedOnly: list.filter((q) => q.status === STATUS.MARKED).length,
    answeredMarked: list.filter((q) => q.status === STATUS.ANSWERED_MARKED).length,
    notAnswered: list.filter((q) => q.status === STATUS.NOT_ANSWERED).length,
    notVisited: list.filter((q) => q.status === STATUS.NOT_VISITED).length,
  });
  const all = tally(qs);
  let filter = 'all';
  const list = h('div');

  const yourAnswer = (q) => (q.qtype === 'mcq'
    ? (q.selected_option === null || q.selected_option === undefined ? null : `(${'ABCD'[q.selected_option]})`)
    : (q.numeric_answer ?? null));

  function draw() {
    const shown = qs.filter((q) => filter === 'all' || (filter === 'attempted' ? isAnswered(q, q) : filter === 'unattempted' ? !isAnswered(q, q) : q.marked));
    mount(list, shown.length ? SUBJECTS.map((sub) => {
      const part = shown.filter((q) => q.subject === sub);
      if (!part.length) return null;
      return [h('h3', { class: `subject-${sub}`, style: { marginTop: '16px' } }, SUBJECT_LABEL[sub]),
        h('div', { class: 'summary-grid' }, part.map((q) => h('details', { class: 'sum-q' },
          h('summary', { style: { display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer', width: '100%' } },
            h('span', { class: `pq small ${q.status}` }, q.number),
            h('span', {}, `Q${q.number} · ${q.section === 'A' ? 'MCQ' : 'Numerical'}`, h('br'),
              h('small', { class: 'muted' }, STATUS_LABEL[q.status].replace(' (will be evaluated)', ''))),
            h('span', { style: { marginLeft: 'auto' } },
              yourAnswer(q) !== null ? h('span', { class: 'ans' }, yourAnswer(q)) : h('span', { class: 'muted' }, '—'),
              s.results_published ? h('div', {}, q.is_correct === true ? badge('Correct', 'ok') : q.is_correct === false ? badge('Wrong', 'bad') : null) : null)),
          h('div', { style: { marginTop: '8px' } }, rich(q.content),
            q.qtype === 'mcq' ? h('ol', { type: 'A' }, (q.options || []).map((o, i) => h('li', { style: { fontWeight: i === q.selected_option ? 700 : 400 } }, rich(o, 'span'), i === q.selected_option ? ' ← your answer' : ''))) : null))))];
    }) : emptyState('No questions in this view.'));
  }

  const stat = (label, value, sub) => h('div', { class: 'stat' }, h('div', { class: 'label' }, label), h('div', { class: 'value' }, value), sub ? h('div', { class: 'sub' }, sub) : null);
  const bySubject = SUBJECTS.filter((sub) => qs.some((q) => q.subject === sub)).map((sub) => [sub, tally(qs.filter((q) => q.subject === sub))]);

  mount(root,
    h('div', { class: 'page-head' },
      h('div', {}, h('a', { href: `#${seriesOfExam(s.exam).home}` }, '‹ Dashboard'), h('h1', {}, 'Examination summary'),
        h('p', {}, `${s.exam.name}${s.exam.paper_code ? ` (${s.exam.paper_code})` : ''} · submitted ${fmtDate(s.submitted_at)}${s.auto_submitted ? ' automatically when time ran out' : ''}`)),
      h('div', { class: 'toolbar' },
        s.results_published ? h('button', { class: 'btn btn-primary', onclick: () => navigate(`/student/result/${params.id}`) }, 'View result & solutions') : badge('Result not published yet', 'warn'),
        h('button', { class: 'btn', onclick: () => window.print() }, 'Print'))),
    h('div', { class: 'stats' },
      stat('Total questions', all.total),
      stat('Attempted', all.attempted, `${all.answeredMarked} of them marked for review`),
      stat('Not attempted', all.total - all.attempted, `${all.notVisited} never opened`),
      stat('Marked for review', all.marked, `${all.markedOnly} without an answer`)),
    h('div', { class: 'card' }, h('h2', {}, 'Subject-wise'),
      h('div', { class: 'table-wrap' }, h('table', { class: 'summary-table' },
        h('thead', {}, h('tr', {}, ['Subject', 'Questions', 'Attempted', 'Not attempted', 'Marked for review', 'Not visited'].map((t) => h('th', {}, t)))),
        h('tbody', {}, bySubject.map(([sub, t]) => h('tr', {}, h('td', {}, h('b', {}, SUBJECT_LABEL[sub])), h('td', {}, t.total), h('td', {}, t.attempted), h('td', {}, t.total - t.attempted), h('td', {}, t.marked), h('td', {}, t.notVisited))))))),
    h('div', { class: 'card' }, h('h2', {}, 'All questions and your answers'),
      h('p', { class: 'muted' }, s.results_published ? 'Click a question to see it with your answer.' : 'Correct answers and solutions appear here once the administrator publishes results.'),
      h('div', { class: 'tabs' }, [['all', 'All'], ['attempted', 'Attempted'], ['unattempted', 'Not attempted'], ['marked', 'Marked for review']].map(([k, l]) =>
        h('button', { class: filter === k ? 'active' : '', onclick: (e) => { filter = k; e.target.parentNode.querySelectorAll('button').forEach((b) => b.classList.remove('active')); e.target.classList.add('active'); draw(); } }, l))),
      list));
  draw();
}
