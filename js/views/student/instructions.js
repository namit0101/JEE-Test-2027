// Instructions page before the examination starts. Starting creates the attempt on the server.
import { api } from '../../api/index.js';
import { h, mount, toast, errorText, emptyState, badge } from '../../lib/dom.js';
import { STATUS, STATUS_LABEL } from '../../lib/palette.js';
import { seriesOfExam } from '../../lib/series.js';

export default async function instructions(root, { params, navigate, profile }) {
  const [exams, account] = await Promise.all([api.student.myExams(), api.student.account()]);
  const e = exams.find((x) => x.id === params.id);
  if (!e) { mount(root, emptyState('This examination is not available to you.')); return; }
  if (e.attempt?.status === 'in_progress') { navigate(`/attempt/${e.attempt.id}`); return; }
  if (e.attempt?.status === 'submitted') { navigate(`/student/summary/${e.attempt.id}`); return; }

  const willSpend = e.is_paid && !e.unlocked && !account.entitlement.unlimited;
  const agree = h('input', { type: 'checkbox', id: 'agree' });
  const btn = h('button', { class: 'btn btn-accent btn-lg', disabled: true }, willSpend ? 'I am ready — start (uses 1 paper credit)' : 'I am ready — start the examination');
  agree.addEventListener('change', () => { btn.disabled = !agree.checked; });
  btn.addEventListener('click', async () => {
    btn.disabled = true; btn.textContent = 'Starting…';
    try {
      const { attempt_id } = await api.student.startExam(e.id);
      navigate(`/attempt/${attempt_id}`);
    } catch (ex) {
      const msg = errorText(ex);
      if (/NO_CREDITS/.test(msg)) { toast('You have no paper credits left. Choose a plan.', 'error'); navigate('/student/plans'); return; }
      toast(msg.replace(/^NO_CREDITS:\s*/, ''), 'error');
      btn.disabled = false; btn.textContent = 'Start the examination';
    }
  });

  const legend = [STATUS.NOT_VISITED, STATUS.NOT_ANSWERED, STATUS.ANSWERED, STATUS.MARKED, STATUS.ANSWERED_MARKED]
    .map((s, i) => h('li', { style: { display: 'flex', gap: '10px', alignItems: 'center', margin: '6px 0' } }, h('span', { class: `pq small ${s}` }, i + 1), STATUS_LABEL[s]));

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('a', { href: `#${seriesOfExam(e).home}` }, '‹ Dashboard'), h('h1', {}, e.name),
      h('p', {}, `${e.question_count} questions · ${e.duration_minutes} minutes · Candidate: ${profile.full_name} (${profile.student_code || '—'})`)),
      e.paper_code ? badge(e.paper_code, 'blue') : null),
    h('div', { class: 'grid grid-2' },
      h('div', { class: 'card' }, h('h2', {}, 'General instructions'),
        h('ol', {}, (e.instructions || '').split(/\r?\n/).filter(Boolean).map((l) => h('li', {}, l))),
        h('h3', {}, 'Your timer'),
        h('p', {}, `You have ${e.duration_minutes} minutes from the moment you press Start. The clock is kept by the server: refreshing, closing the browser or losing internet does NOT stop it. When you come back you resume at the same question with all saved answers.`)),
      h('div', { class: 'card' }, h('h2', {}, 'Question palette'),
        h('p', {}, 'The palette on the right of the exam screen shows the status of every question:'),
        h('ul', { style: { listStyle: 'none', padding: 0 } }, legend),
        h('h3', {}, 'Buttons'),
        h('ul', {},
          h('li', {}, h('b', {}, 'Save & Next'), ' — saves your answer and goes to the next question.'),
          h('li', {}, h('b', {}, 'Mark for Review & Next'), ' — flags the question to revisit. If it has an answer, that answer is still evaluated.'),
          h('li', {}, h('b', {}, 'Clear Response'), ' — removes your answer to the current question.'),
          seriesOfExam(e).numerical ? h('li', {}, h('b', {}, 'Section B'), ' — type a numerical value (integers or decimals, negatives allowed).') : null))),
    h('div', { class: 'card' },
      h('label', { class: 'check', for: 'agree' }, agree, 'I have read and understood the instructions. I will not use unfair means.'),
      willSpend ? h('p', { class: 'muted' }, `Starting this paper uses 1 of your ${account.entitlement.credits} paper credit(s).`) : null,
      btn));
}
