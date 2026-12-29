// Student home after sign-in: greeting, scores, and one card for each section,
// and the "Study details" page (board, class, subjects, medium, year, language).
import { api } from '../../api/index.js';
import { h, mount, field, toast, errorText, emptyState } from '../../lib/dom.js';
import { t, nameOf, getLang, setLang, LANGS } from '../../lib/i18n.js';
import { isStudyProfileComplete, validateStudyProfile } from '../../lib/study-profile.js';
import { boardStudyState, subjectsOf, loadCourse, chaptersOf } from '../../lib/board-study.js';
import { myPractice } from '../../lib/practice.js';
import { ALL_SUBJECTS } from '../../lib/scoring.js';
import { SECTIONS, seriesOf, seriesOfExam } from '../../lib/series.js';
import { lineChart, columns, ring, COLORS } from '../../lib/charts.js';
import { examState, performance, trendPoints, statCard } from './home.js';
import { studyFields } from '../study-form.js';

const find = (list, code) => (list || []).find((x) => x.code === code);

/** One line per study detail, in the student's language. */
export function studySummary(p, lookups, lang = getLang()) {
  const board = find(lookups.education_boards, p.board_code);
  return [
    [t('sp.board', {}, lang), nameOf(board, lang)],
    [t('sp.class', {}, lang), p.class_level ? t('sp.class_n', { n: p.class_level }, lang) : ''],
    [t('sp.subjects', {}, lang), nameOf(find(lookups.subject_combinations, p.subject_combo), lang)],
    [t('sp.medium', {}, lang), p.study_medium ? t(`sp.medium_${p.study_medium}`, {}, lang) : ''],
    [t('sp.year', {}, lang), find(lookups.academic_years, p.academic_year)?.label || ''],
    [t('sp.state', {}, lang), nameOf(find(lookups.states, p.state_code), lang)],
  ];
}

/** The same chapter all day, a new one tomorrow, taken from the student's own subjects. */
export function chapterOfTheDay(courses, day = Math.floor((Date.now() + 19800000) / 86400000)) {
  const all = courses.flatMap((c) => chaptersOf(c).map((x) => ({ subject: c.subject, no: x.no, name: x.name, topics: x.topics })));
  return all.length ? all[(day * 7) % all.length] : null; // 19800000 ms = India time; 7 = jump about between chapters
}

/** One big option on the home page. */
function tile({ id, color, icon, title, text, facts, body, action }) {
  return h('section', { class: `hub-tile hub-${color}`, 'data-section': id },
    h('div', { class: 'hub-top' }, h('span', { class: 'hub-ico', 'aria-hidden': 'true' }, icon), h('div', {}, h('h2', {}, title),
      facts ? h('div', { class: 'hub-facts' }, facts.filter(Boolean).map((f) => h('span', {}, f))) : null)),
    h('p', { class: 'muted' }, text), body || null, h('div', { class: 'actions' }, action));
}

export default async function hub(root, { profile, navigate }) {
  const p = profile || {};
  const [lookups, exams, account] = await Promise.all([api.lookups.academic(), api.student.myExams(), api.student.account()]);
  const done = isStudyProfileComplete(p);
  const board = find(lookups.education_boards, p.board_code);
  const canStudy = boardStudyState(p) === 'ok';
  const courses = canStudy ? (await Promise.all(subjectsOf(p, lookups).map((s) => loadCourse(p.board_code, s, p.class_level)))).filter(Boolean) : [];
  const today = chapterOfTheDay(courses);

  const completed = exams.filter((e) => examState(e) === 'completed');
  const running = exams.filter((e) => examState(e) === 'in_progress');
  const perf = await performance(completed, ALL_SUBJECTS);
  const inSection = (list, s) => list.filter((e) => s.series.includes(seriesOfExam(e))).length;
  const ent = account.entitlement;
  const attempted = perf.totals.c + perf.totals.i;

  const hour = new Date().getHours();
  const name = (p.full_name || p.email || '').split(' ')[0];
  const hero = h('section', { class: 'hero-panel hub-hero' },
    h('div', { class: 'hero-text' },
      h('span', { class: 'pill' }, t('hub.tagline')),
      h('h1', {}, t(`hub.${hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}`, { name })),
      h('p', {}, [t('hub.student_id', { id: p.student_code || '—' }), done ? `${nameOf(board)} · ${t('sp.class_n', { n: p.class_level })}` : null].filter(Boolean).join(' · ')),
      h('div', { class: 'toolbar' },
        running[0] ? h('button', { class: 'btn btn-accent btn-lg', onclick: () => navigate(`/attempt/${running[0].attempt.id}`) }, `▶ ${t('hub.resume', { code: running[0].paper_code || running[0].name })}`)
          : h('a', { class: 'btn btn-accent btn-lg', href: '#/tests' }, `▶ ${t('hub.start_test')}`),
        h('a', { class: 'btn btn-glass btn-lg', href: canStudy ? '#/board' : '#/boards' }, `📖 ${t('hub.read_notes')}`))),
    h('div', { class: 'hero-rings' },
      h('div', {}, ring(perf.avg, { label: t('hub.avg'), color: COLORS.orange }), h('small', {}, t('hub.avg'))),
      h('div', {}, ring(perf.best ? perf.best.percentage : 0, { label: t('hub.best'), color: '#47c27a' }), h('small', {}, t('hub.best')))));

  const stats = h('div', { class: 'stats' },
    statCard('📝', t('hub.papers_done'), completed.length, t('hub.in_progress', { n: running.length })),
    statCard('🏆', t('hub.best'), perf.best ? `${perf.best.score}/${perf.best.max_score}` : '—', perf.best ? perf.best.exam.name.replace(/^.* — (Paper Set )?/, '') : t('hub.no_result')),
    statCard('🎯', t('hub.accuracy'), attempted ? `${Math.round((perf.totals.c / attempted) * 100)}%` : '—', t('hub.accuracy_sub')),
    statCard('✅', t('hub.chapters_done'), Object.keys(myPractice(p.id)).length, t('hub.on_device')));

  const go = (href, label, cls = 'btn-primary', test) => h('a', { class: `btn ${cls}`, href, 'data-test': test }, label);
  const open = (title) => `${t('hub.open')}: ${title}`;
  const boardTile = tile({
    id: 'board', color: 'blue', icon: '📚', title: t('hub.board_title'), text: t('hub.board_desc'),
    facts: courses.length ? [t('hub.n_chapters', { n: courses.reduce((n, c) => n + chaptersOf(c).length, 0) }), t('hub.free')] : [t('hub.free')],
    body: done ? h('p', { class: 'note-dark', 'data-test': 'board-note' }, canStudy ? t('hub.ready_note') : t('hub.later_note', { board: nameOf(board) })) : h('p', {}, t('hub.need_profile')),
    action: !done ? go('#/student/study', t('hub.add_profile'), 'btn-primary', 'add-profile') : canStudy ? go('#/board', t('hub.open_board'), 'btn-primary', 'open-board') : go('#/student/study', t('hub.edit')),
  });
  const examTile = (s, color, icon, text, test) => tile({
    id: s.id, color, icon, title: s.title, text,
    facts: [t('hub.n_papers', { n: exams.filter((e) => s.series.includes(seriesOf(e.paper_code))).length }), t('hub.n_done', { n: inSection(completed, s) })],
    action: go(`#${s.series[0].home}`, open(s.label), 'btn-primary', test),
  });

  mount(root, hero, stats,
    h('h2', { class: 'hub-heading' }, t('hub.pick')),
    h('div', { class: 'hub-tiles' },
      boardTile,
      examTile(SECTIONS.jee, 'orange', '🚀', t('hub.jee_desc'), 'open-jee'),
      examTile(SECTIONS.neet, 'green', '🩺', t('hub.neet_desc'), 'open-neet'),
      examTile(SECTIONS.nda, 'olive', '🎖️', t('hub.nda_desc'), 'open-nda'),
      tile({ id: 'exams', color: 'teal', icon: '🎓', title: t('hub.exams_title'), text: t('hub.exams_desc'),
        facts: ['CUET', t('hub.n_papers', { n: exams.filter((e) => SECTIONS.cuet.series.includes(seriesOf(e.paper_code))).length }), t('hub.n_done', { n: inSection(completed, SECTIONS.cuet) })],
        action: go('#/exams', open(t('hub.exams_title')), 'btn-primary', 'open-exams') }),
      tile({ id: 'tests', color: 'purple', icon: '⏱️', title: t('hub.tests_title'), text: t('hub.tests_desc'), action: go('#/tests', open(t('hub.tests_title'))) }),
      tile({ id: 'classes', color: 'navy', icon: '🏫', title: t('hub.classes_title'), text: t('hub.classes_desc'), facts: [t('hub.free')], action: go('#/boards', open(t('hub.classes_title'))) }),
      tile({ id: 'results', color: 'gold', icon: '📈', title: t('hub.history_title'), text: t('hub.history_desc'),
        facts: [`${t('hub.credits')}: ${ent.unlimited ? '∞' : ent.credits}`], action: go('#/student/history', open(t('hub.history_title'))) })),
    today ? h('section', { class: 'hub-today', 'data-test': 'today' },
      h('span', { class: 'hub-ico', 'aria-hidden': 'true' }, '💡'),
      h('div', { class: 'grow' }, h('small', {}, t('hub.today')), h('h2', {}, `${t(`subj.${today.subject}`)}: ${today.name}`), h('p', {}, today.topics.slice(0, 3).join(' · '))),
      h('a', { class: 'btn btn-accent', href: `#/board/${today.subject}/${today.no}` }, t('hub.read_notes'))) : null,
    h('div', { class: 'grid grid-2' },
      h('div', { class: 'card' }, h('h2', {}, t('hub.trend')), h('p', { class: 'muted' }, t('hub.trend_desc')),
        perf.results.length ? lineChart(trendPoints(perf.results, true)) : emptyState(t('hub.trend_none'))),
      h('div', { class: 'card' }, h('h2', {}, t('hub.strength')), h('p', { class: 'muted' }, t('hub.strength_desc')),
        perf.results.length ? columns(perf.subjAvg.filter((x, i) => perf.results.some((r) => r.subject_scores?.[ALL_SUBJECTS[i]])), { max: 100 }) : emptyState(t('hub.no_result')))),
    done ? h('div', { class: 'card hub-details', 'data-test': 'details' }, h('h2', {}, t('hub.your_profile')),
      h('dl', { class: 'kv' }, studySummary(p, lookups).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v || '—')])),
      h('a', { class: 'btn', href: '#/student/study' }, t('hub.edit'))) : null);
}

/** "Study details" page: change board, class, subjects, medium, year and app language. */
export async function studyDetails(root, { profile, refreshProfile, navigate }) {
  const lookups = await api.lookups.academic();
  const err = h('div', { class: 'form-error', hidden: true, role: 'alert' });
  const langSel = h('select', { name: 'preferred_language' },
    LANGS.map((code) => h('option', { value: code, selected: code === getLang() }, code === 'hi' ? 'हिन्दी' : 'English')));
  const study = studyFields(lookups, profile || {});
  const btn = h('button', { class: 'btn btn-primary', type: 'submit' }, t('sp.save'));
  const form = h('form', { novalidate: true, class: 'card study-card' },
    err, field(t('lang.label'), langSel), study.el, btn);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = { preferred_language: langSel.value, ...study.values() };
    const v = validateStudyProfile(input, lookups);
    if (!v.ok) { err.textContent = t(`err.${v.code}`, {}, langSel.value); err.hidden = false; return; }
    err.hidden = true; btn.disabled = true;
    try {
      await api.student.updateStudyProfile(v.value);
      setLang(v.value.preferred_language);
      await refreshProfile();
      toast(t('sp.saved'), 'ok');
      navigate('/home');
    } catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
    finally { btn.disabled = false; }
  });

  mount(root, h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, t('sp.title')))), form);
}
