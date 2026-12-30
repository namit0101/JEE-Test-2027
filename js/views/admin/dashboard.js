import { api } from '../../api/index.js';
import { h, mount, emptyState } from '../../lib/dom.js';
import { ALL_SUBJECTS as SUBJECTS, SUBJECT_LABEL, SUBJECT_SHORT, percentage } from '../../lib/scoring.js';
import { donut, legend, columns, COLORS, SUBJECT_COLOR } from '../../lib/charts.js';
import { BRAND } from '../../lib/site-info.js';

const stat = (icon, label, value, sub) => h('div', { class: 'stat stat-icon' }, h('span', { class: 'ico', 'aria-hidden': 'true' }, icon),
  h('div', {}, h('div', { class: 'label' }, label), h('div', { class: 'value' }, value ?? '—'), sub ? h('div', { class: 'sub' }, sub) : null));

export default async function dashboard(root) {
  const [d, exams, pays] = await Promise.all([api.admin.dashboard(), api.admin.listExams(), api.admin.listPayments()]);
  const now = Date.now();
  const statusCounts = { Live: 0, Upcoming: 0, Completed: 0, Draft: 0 };
  for (const e of exams) {
    if (!e.is_published) statusCounts.Draft++;
    else if (now < Date.parse(e.start_at)) statusCounts.Upcoming++;
    else if (now > Date.parse(e.end_at)) statusCounts.Completed++;
    else statusCounts.Live++;
  }
  const statusSeg = [
    { label: 'Live', value: statusCounts.Live, color: COLORS.green }, { label: 'Upcoming', value: statusCounts.Upcoming, color: COLORS.blue },
    { label: 'Completed', value: statusCounts.Completed, color: COLORS.ink }, { label: 'Draft', value: statusCounts.Draft, color: COLORS.grey }];
  const paid = pays.filter((p) => p.status === 'paid');
  const revenue = paid.reduce((s, p) => s + p.amount_paise, 0) / 100;
  const planSeg = [
    { label: '5 papers (₹100)', value: paid.filter((p) => p.plan_code === 'PACK5').length, color: COLORS.blue },
    { label: 'Unlimited (₹500)', value: paid.filter((p) => p.plan_code === 'UNLIMITED').length, color: COLORS.orange }];

  // Score distribution across all submitted attempts (10 % buckets).
  const buckets = Array.from({ length: 10 }, (_, i) => ({ label: `${i * 10}`, value: 0, color: i < 3 ? COLORS.red : i < 6 ? COLORS.orange : COLORS.green }));
  const resultsLists = await Promise.all(exams.filter((e) => e.attempt_count > 0).slice(0, 30).map((e) => api.admin.examResults(e.id).catch(() => [])));
  for (const r of resultsLists.flat()) {
    if (r.status !== 'submitted') continue;
    const p = Math.max(0, Math.min(99.999, percentage(r.score, r.max_score)));
    buckets[Math.floor(p / 10)].value++;
  }

  mount(root,
    h('section', { class: 'hero-panel hero-admin' },
      h('div', { class: 'hero-text' }, h('span', { class: 'pill' }, 'ADMIN CONTROL CENTRE'),
        h('h1', {}, `${BRAND.name} — Examination Management`),
        h('p', {}, `${d.students} students · ${d.exams} examinations · ${d.questions} questions in the bank`),
        h('div', { class: 'toolbar' },
          h('a', { class: 'btn btn-accent btn-lg', href: '#/admin/exams' }, '+ New examination'),
          h('a', { class: 'btn btn-glass btn-lg', href: '#/admin/answers' }, 'JEE 2027 Answer'),
          h('a', { class: 'btn btn-glass btn-lg', href: '#/admin/results' }, 'Results'))),
      h('div', { class: 'hero-kpi' }, h('small', {}, 'Revenue'), h('b', {}, `₹${revenue.toLocaleString('en-IN')}`), h('small', {}, `${paid.length} paid orders`))),
    h('div', { class: 'stats' },
      stat('👩‍🎓', 'Registered students', d.students, `${d.active_students} active`),
      stat('🗂️', 'Total examinations', d.exams, `${statusCounts.Live} live now`),
      stat('🟢', 'Active examinations', d.active_exams, 'published & open'),
      stat('🏁', 'Completed examinations', d.completed_exams, 'window closed'),
      stat('📨', 'Submitted attempts', d.attempts),
      stat('📊', 'Average marks', d.average_score, d.average_percent !== null && d.average_percent !== undefined ? `${d.average_percent}% average` : 'no attempts yet')),
    h('div', { class: 'grid grid-3' },
      h('div', { class: 'card' }, h('h2', {}, 'Examinations by status'),
        h('div', { class: 'donut-row' }, donut(statusSeg, { center: String(exams.length), sub: 'exams', size: 150, thickness: 22 }), legend(statusSeg))),
      h('div', { class: 'card' }, h('h2', {}, 'Plans sold'),
        h('div', { class: 'donut-row' }, donut(planSeg, { center: String(paid.length), sub: 'orders', size: 150, thickness: 22 }), legend(planSeg))),
      h('div', { class: 'card' }, h('h2', {}, 'Average by subject'), h('p', { class: 'muted' }, 'Average marks per subject, all exams together (subjects have different total marks)'),
        Object.keys(d.subject_average || {}).length
          ? columns(SUBJECTS.filter((s) => d.subject_average?.[s] !== undefined && d.subject_average[s] !== null).map((s) => ({ label: SUBJECT_SHORT[s], value: Number(d.subject_average?.[s] ?? 0), color: SUBJECT_COLOR[s] })), { width: 360, height: 200, max: 100 })
          : emptyState('No submitted attempts yet.'))),
    h('div', { class: 'grid grid-2', style: { marginTop: '16px' } },
      h('div', { class: 'card' }, h('h2', {}, 'Score distribution'), h('p', { class: 'muted' }, 'Number of attempts by percentage band'),
        buckets.some((b) => b.value) ? columns(buckets) : emptyState('No submitted attempts yet.')),
      h('div', { class: 'card' }, h('h2', {}, 'Student performance (top 10)'),
        d.top_students?.length
          ? h('div', { class: 'table-wrap' }, h('table', {},
            h('thead', {}, h('tr', {}, h('th', {}, '#'), h('th', {}, 'Student'), h('th', {}, 'ID'), h('th', { class: 'num' }, 'Exams'), h('th', { class: 'num' }, 'Avg %'))),
            h('tbody', {}, d.top_students.map((t, i) => h('tr', {}, h('td', {}, i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1), h('td', {}, h('b', {}, t.name)), h('td', {}, t.code || '—'), h('td', { class: 'num' }, t.exams),
              h('td', { class: 'num' }, h('span', { class: 'pct-pill' }, h('span', { style: { width: `${Math.min(100, t.avg_percent || 0)}%` } }), String(t.avg_percent))))))))
          : emptyState('No results yet.'))));
}
