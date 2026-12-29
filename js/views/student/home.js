// Student dashboard of each exam (JEE Main, NEET, NDA, CUET), its paid question papers, and history.
import { api } from '../../api/index.js';
import { h, mount, select, badge, fmtDate, emptyState, toast, errorText, confirmDialog } from '../../lib/dom.js';
import { SUBJECT_LABEL, SUBJECT_SHORT } from '../../lib/scoring.js';
import { SERIES, SECTIONS, seriesOf, seriesOfExam, sectionOf, sectionSubjects, subjectsOfCode, compensatoryMinutes, CUET_PLAN } from '../../lib/series.js';
import { donut, legend, lineChart, columns, ring, COLORS, SUBJECT_COLOR } from '../../lib/charts.js';

export function examState(e) {
  const now = Date.parse(e.server_now) || Date.now();
  if (e.attempt?.status === 'submitted') return 'completed';
  if (e.attempt?.status === 'in_progress') return now >= Date.parse(e.attempt.expires_at) ? 'completed' : 'in_progress';
  if (now < Date.parse(e.start_at)) return 'upcoming';
  if (now > Date.parse(e.end_at)) return 'closed';
  return 'available';
}

/** Start (or resume) a paper, confirming when it spends a credit. */
export async function startPaper(e, account, navigate) {
  if (e.attempt?.status === 'in_progress') { navigate(`/attempt/${e.attempt.id}`); return; }
  if (e.is_paid && !e.unlocked) {
    const ent = account?.entitlement || { credits: 0, unlimited: false };
    if (!ent.unlimited && !(ent.credits > 0)) {
      if (await confirmDialog('Buy a plan first', 'You have no paper credits left. Buy 5 papers for ₹100 or Unlimited papers for ₹500 to start this question paper.', { okText: 'See plans' })) navigate('/student/plans');
      return;
    }
  }
  navigate(`/student/exam/${e.id}`);
}

function examCard(e, account, navigate) {
  const st = examState(e);
  const label = { available: badge('Available', 'ok'), upcoming: badge('Upcoming', 'blue'), in_progress: badge('In progress — resume', 'warn'), completed: badge('Completed', 'dark'), closed: badge('Closed') }[st];
  return h('div', { class: 'exam-card' },
    h('div', { class: 'toolbar' }, label, e.paper_code ? badge(e.paper_code, 'blue') : null, e.is_paid ? (e.unlocked ? badge('Unlocked', 'ok') : badge('Paid paper', 'warn')) : badge('Free')),
    h('h3', {}, e.name),
    e.description ? h('p', { class: 'muted', style: { margin: 0 } }, e.description) : null,
    h('div', { class: 'meta' }, h('span', {}, `⏱ ${e.duration_minutes} min`), h('span', {}, `📝 ${e.question_count} questions`),
      h('span', {}, `Opens ${fmtDate(e.start_at)}`), h('span', {}, `Closes ${fmtDate(e.end_at)}`)),
    h('div', { class: 'actions' },
      st === 'available' ? h('button', { class: 'btn btn-primary', onclick: () => startPaper(e, account, navigate) }, e.is_paid && !e.unlocked ? 'Start (uses 1 paper)' : 'View instructions & start') : null,
      st === 'in_progress' ? h('button', { class: 'btn btn-accent', onclick: () => navigate(`/attempt/${e.attempt.id}`) }, 'Resume where you left') : null,
      st === 'completed' && e.attempt ? h('button', { class: 'btn', onclick: () => navigate(`/student/summary/${e.attempt.id}`) }, 'Summary') : null,
      st === 'completed' && e.attempt && e.results_published ? h('button', { class: 'btn btn-primary', onclick: () => navigate(`/student/result/${e.attempt.id}`) }, 'View result') : null,
      st === 'completed' && !e.results_published ? h('small', { class: 'muted' }, 'Result not published yet') : null));
}

function creditBox(account, navigate) {
  const ent = account.entitlement;
  return h('div', { class: 'credit-box' },
    h('div', { class: 'grow' }, h('div', { class: 'big' }, ent.unlimited ? 'Unlimited plan' : `${ent.credits} paper credit${ent.credits === 1 ? '' : 's'}`),
      h('small', { style: { color: '#c9d6e8' } }, ent.unlimited ? 'Start any paper set of any exam.' : 'Each paid question paper uses one credit the first time you start it.')),
    ent.unlimited ? null : h('button', { class: 'btn btn-accent', onclick: () => navigate('/student/plans') }, 'Buy papers'));
}

/** Scores of the latest published results: averages, best paper and totals. Also used by the home page. */
export async function performance(exams, subjects, latest = 10) {
  const published = exams.filter((e) => examState(e) === 'completed' && e.results_published && e.attempt)
    .sort((a, b) => String(a.attempt.submitted_at).localeCompare(String(b.attempt.submitted_at))).slice(-latest);
  const results = (await Promise.all(published.map((e) => api.student.myResult(e.attempt.id).catch(() => null)))).filter(Boolean);
  const pcts = results.map((r) => Number(r.percentage));
  const avg = pcts.length ? Math.round((pcts.reduce((a, b) => a + b, 0) / pcts.length) * 10) / 10 : 0;
  const best = results.reduce((b, r) => (Number(r.percentage) > Number(b?.percentage ?? -Infinity) ? r : b), null);
  const subjAvg = subjects.map((s) => {
    const vals = results.map((r) => r.subject_scores?.[s]).filter(Boolean).map((x) => (x.max ? (x.score / x.max) * 100 : 0));
    return { label: SUBJECT_SHORT[s], value: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0, color: SUBJECT_COLOR[s] };
  });
  const totals = results.reduce((t, r) => ({ c: t.c + r.correct, i: t.i + r.incorrect, u: t.u + r.unanswered }), { c: 0, i: 0, u: 0 });
  return { results, avg, best, subjAvg, totals };
}

/** Points for the trend chart. `named` adds the exam to the set number, for a chart that mixes exams. */
export const trendPoints = (results, named = false) => results.map((r, i) => {
  const m = /(JEE|NEET|NDA|CUET)27-([MG]?)(\d+)/.exec(r.exam.name);
  return { label: m ? `${named ? `${m[1]} ` : '#'}${m[2]}${Number(m[3])}` : `T${i + 1}`, value: Number(r.percentage) };
});

export const statCard = (icon, label, value, sub) => h('div', { class: 'stat stat-icon' }, h('span', { class: 'ico', 'aria-hidden': 'true' }, icon),
  h('div', {}, h('div', { class: 'label' }, label), h('div', { class: 'value' }, value), sub ? h('div', { class: 'sub' }, sub) : null));

export const neet = (root, ctx) => home(root, ctx, SECTIONS.neet);
export const nda = (root, ctx) => home(root, ctx, SECTIONS.nda);
export const cuet = (root, ctx) => home(root, ctx, SECTIONS.cuet);

export default async function home(root, { profile, navigate }, section = SECTIONS.jee) {
  const [all, account] = await Promise.all([api.student.myExams(), api.student.account()]);
  const exams = all.filter((e) => section.series.includes(seriesOfExam(e)));
  const inProgress = exams.filter((e) => examState(e) === 'in_progress');
  const free = exams.filter((e) => !e.is_paid);
  const available = free.filter((e) => examState(e) === 'available');
  const upcoming = free.filter((e) => examState(e) === 'upcoming');
  const completed = exams.filter((e) => examState(e) === 'completed');

  const { results, avg, best, subjAvg, totals } = await performance(completed, sectionSubjects(section));
  const minutes = [...new Set(section.series.map((s) => (profile.compensatory_time ? compensatoryMinutes(s) : s.minutes)))].join(' / ');
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const hero = h('section', { class: 'hero-panel' },
    h('div', { class: 'hero-text' },
      h('span', { class: 'pill' }, section.pill),
      h('h1', {}, `${greet}, ${(profile.full_name || 'Student').split(' ')[0]}!`),
      h('p', {}, `Student ID ${profile.student_code || '—'} · ${`${minutes}-minute ${profile.compensatory_time ? '(compensatory) ' : ''}timing`} · `,
        account.entitlement.unlimited ? 'Unlimited plan' : `${account.entitlement.credits} paper credit(s)`),
      h('div', { class: 'toolbar' },
        inProgress[0] ? h('button', { class: 'btn btn-accent btn-lg', onclick: () => navigate(`/attempt/${inProgress[0].attempt.id}`) }, `▶ Resume ${inProgress[0].paper_code || 'paper'}`)
          : section.series.map((s) => h('a', { class: 'btn btn-accent btn-lg', href: `#${s.papers}` }, section.series.length > 1 ? `▶ ${s.label} papers` : '▶ Start a question paper')),
        section.syllabus ? h('a', { class: 'btn btn-glass btn-lg', href: `#${section.syllabus}`, 'data-test': 'syllabus' }, '📖 Syllabus') : null,
        account.entitlement.unlimited ? null : h('a', { class: 'btn btn-glass btn-lg', href: '#/student/plans' }, 'Buy papers'))),
    h('div', { class: 'hero-rings' },
      h('div', {}, ring(avg, { label: 'Average', color: COLORS.orange }), h('small', {}, 'Average score')),
      h('div', {}, ring(best ? best.percentage : 0, { label: 'Best', color: '#47c27a' }), h('small', {}, 'Best score'))));

  const stat = statCard;
  mount(root,
    hero,
    h('div', { class: 'stats' },
      stat('📝', 'Papers completed', completed.length, `${inProgress.length} in progress`),
      stat('🏆', 'Best score', best ? `${best.score}/${best.max_score}` : '—', best ? best.exam.name.replace(`${section.title} — `, '') : 'no results yet'),
      stat('🎯', 'Accuracy', totals.c + totals.i ? `${Math.round((totals.c / (totals.c + totals.i)) * 100)}%` : '—', 'correct ÷ attempted'),
      stat('🎟️', 'Paper credits', account.entitlement.unlimited ? '∞' : account.entitlement.credits, account.entitlement.unlimited ? 'Unlimited plan' : 'buy more any time')),
    h('div', { class: 'grid grid-2' },
      h('div', { class: 'card' }, h('h2', {}, 'Score trend'), h('p', { class: 'muted' }, 'Percentage in your last published papers'),
        results.length ? lineChart(trendPoints(results))
          : emptyState('Complete a paper to see your trend.')),
      h('div', { class: 'card' }, h('h2', {}, 'Subject strength'), h('p', { class: 'muted' }, 'Average % per subject'),
        results.length ? columns(subjAvg.filter((x, i) => section.series.length === 1 && section.id !== 'cuet' || results.some((r) => r.subject_scores?.[sectionSubjects(section)[i]])), { max: 100 }) : emptyState('No results yet.'))),
    results.length ? h('div', { class: 'card' }, h('h2', {}, 'Answer breakdown'),
      h('div', { class: 'donut-row' },
        donut([{ label: 'Correct', value: totals.c, color: COLORS.green }, { label: 'Incorrect', value: totals.i, color: COLORS.red }, { label: 'Unanswered', value: totals.u, color: COLORS.grey }],
          { center: String(totals.c + totals.i + totals.u), sub: 'questions' }),
        legend([{ label: 'Correct', value: totals.c, color: COLORS.green }, { label: 'Incorrect', value: totals.i, color: COLORS.red }, { label: 'Unanswered', value: totals.u, color: COLORS.grey }]))) : null,
    inProgress.length ? [h('h2', {}, 'Continue where you left off'), h('div', { class: 'exam-list' }, inProgress.map((e) => examCard(e, account, navigate)))] : null,
    h('h2', { style: { marginTop: '22px' } }, 'Available examinations'),
    available.length ? h('div', { class: 'exam-list' }, available.map((e) => examCard(e, account, navigate))) : emptyState('No assigned examinations are open right now. Try a question paper set.'),
    upcoming.length ? [h('h2', { style: { marginTop: '22px' } }, 'Upcoming examinations'), h('div', { class: 'exam-list' }, upcoming.map((e) => examCard(e, account, navigate)))] : null,
    h('h2', { style: { marginTop: '22px' } }, 'Completed'),
    completed.length ? h('div', { class: 'exam-list' }, completed.slice(0, 6).map((e) => examCard(e, account, navigate))) : emptyState('You have not completed any examination yet.'));
}

export async function papers(root, { navigate, params = {} }) {
  const [exams, account] = await Promise.all([api.student.myExams(), api.student.account()]);
  const series = Object.hasOwn(SERIES, params.series || '') ? SERIES[params.series] : SERIES.jee;
  const isCuet = series === SERIES.cuet;
  let subject = 'all';
  const sets = exams.filter((e) => e.is_paid && seriesOfExam(e) === series);
  let filter = 'all';
  const grid = h('div');
  function draw() {
    const shown = sets.filter((e) => subject === 'all' || subjectsOfCode(series, e.paper_code)[0] === subject).filter((e) => filter === 'all' || (filter === 'new' ? !e.attempt : filter === 'progress' ? examState(e) === 'in_progress' : examState(e) === 'completed'));
    mount(grid, shown.length ? h('div', { class: 'paper-grid' }, shown.map((e) => {
      const st = examState(e);
      return h('div', { class: 'paper-tile' },
        h('b', {}, e.paper_code || e.name),
        isCuet && e.paper_code ? h('span', { class: `small subject-${subjectsOfCode(series, e.paper_code)[0]}` }, SUBJECT_LABEL[subjectsOfCode(series, e.paper_code)[0]]) : null,
        h('small', { class: 'muted' }, `${seriesOf(e.paper_code) ? `${series.questions} Q · ${series.marks} marks` : `${e.question_count} Q`} · ${e.duration_minutes} min`),
        st === 'completed' ? badge('Completed', 'dark') : st === 'in_progress' ? badge('In progress', 'warn') : e.unlocked ? badge('Unlocked', 'ok') : badge('Locked', 'neutral'),
        st === 'in_progress' ? h('button', { class: 'btn btn-sm btn-accent', onclick: () => navigate(`/attempt/${e.attempt.id}`) }, 'Resume')
          : st === 'completed' ? h('button', { class: 'btn btn-sm', onclick: () => navigate(e.results_published ? `/student/result/${e.attempt.id}` : `/student/summary/${e.attempt.id}`) }, e.results_published ? 'Result' : 'Summary')
          : h('button', { class: 'btn btn-sm btn-primary', onclick: () => startPaper(e, account, navigate) }, 'Start'));
    })) : emptyState('Nothing here yet.'));
  }
  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Question Papers'), h('p', {}, `${sets.length} full-length ${series.title} practice sets. Each has ${series.about}.`),
      sectionOf(series).note ? h('p', { class: 'muted small' }, sectionOf(series).note) : null,
      sectionOf(series).syllabus ? h('p', {}, h('a', { href: `#${sectionOf(series).syllabus}` }, `📖 ${sectionOf(series).label} syllabus and pattern`)) : null)),
    h('div', { class: 'tabs' }, Object.values(SERIES).map((s) =>
      h('button', { class: s === series ? 'active' : '', 'data-series': s.id, onclick: () => navigate(s.papers) }, s.label))),
    creditBox(account, navigate),
    isCuet ? h('div', { class: 'filters' }, select([['all', 'All subjects'], ...CUET_PLAN.map(([s, n]) => [s, `${SUBJECT_LABEL[s]} (${n})`])], subject, { 'aria-label': 'Subject', onchange: (e) => { subject = e.target.value; draw(); } })) : null,
    h('div', { class: 'tabs' }, [['all', 'All'], ['new', 'Not started'], ['progress', 'In progress'], ['done', 'Completed']].map(([k, l]) =>
      h('button', { class: filter === k ? 'active' : '', onclick: (ev) => { filter = k; ev.target.parentNode.querySelectorAll('button').forEach((b) => b.classList.remove('active')); ev.target.classList.add('active'); draw(); } }, l))),
    grid);
  draw();
}

export async function history(root, { navigate }) {
  const exams = (await api.student.myExams()).filter((e) => e.attempt);
  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Examination history'), h('p', {}, 'Every paper you have started.'))),
    exams.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Paper', 'Status', 'Submitted', 'Result', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, exams.map((e) => {
        const st = examState(e);
        return h('tr', {},
          h('td', {}, h('b', {}, e.name)), h('td', {}, st === 'in_progress' ? badge('In progress', 'warn') : badge('Submitted', 'ok')),
          h('td', {}, fmtDate(e.attempt.submitted_at)), h('td', {}, e.results_published ? badge('Published', 'ok') : badge('Not published')),
          h('td', {}, h('div', { class: 'row-actions' },
            st === 'in_progress' ? h('button', { class: 'btn btn-sm btn-accent', onclick: () => navigate(`/attempt/${e.attempt.id}`) }, 'Resume') : null,
            st === 'completed' ? h('button', { class: 'btn btn-sm', onclick: () => navigate(`/student/summary/${e.attempt.id}`) }, 'Summary') : null,
            st === 'completed' && e.results_published ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => navigate(`/student/result/${e.attempt.id}`) }, 'Result') : null)));
      })))) : emptyState('No attempts yet.'));
}

export { toast, errorText };
