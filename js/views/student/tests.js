// Tests section: upcoming exams, exam categories, and one page of test cards per exam.
import { api } from '../../api/index.js';
import { h, mount, emptyState } from '../../lib/dom.js';
import { t } from '../../lib/i18n.js';
import { loadCourse, chaptersOf } from '../../lib/board-study.js';
import { loadTests, myPractice, isNew, TEST_KEYS, TEST_MINUTES, TESTS_ADDED } from '../../lib/practice.js';
import { SERIES, seriesOf, seriesOfExam, numberIn, cuetSubject } from '../../lib/series.js';
import { SUBJECT_LABEL } from '../../lib/scoring.js';
import { examState, startPaper } from './home.js';
import { back, head, subjectName } from './board.js';

// No exam dates are typed here: each exam links to the official page that has them.
const CBSE_DATES = 'https://www.cbse.gov.in/cbsenew/examination_circular.html';
const EXAMS = {
  'jee-main': { name: () => 'JEE Main 2027', category: 'engineering', series: SERIES.jee, official: 'https://jeemain.nta.nic.in/' },
  neet: { name: () => SERIES.neet.title, category: 'medical', series: SERIES.neet, official: 'https://neet.nta.nic.in/' },
  'nda-maths': { name: () => `${SERIES.ndam.title}: ${SUBJECT_LABEL.mathematics}`, category: 'defence', series: SERIES.ndam, official: 'https://www.upsc.gov.in/' },
  'nda-gat': { name: () => `${SERIES.ndag.title}: General Ability Test`, category: 'defence', series: SERIES.ndag, official: 'https://www.upsc.gov.in/' },
  cuet: { name: () => SERIES.cuet.title, category: 'university', series: SERIES.cuet, official: 'https://cuet.nta.nic.in/' },
  'class-10': { name: () => `CBSE ${t('sp.class_n', { n: 10 })}`, category: 'boards', classLevel: 10, official: CBSE_DATES },
  'class-12': { name: () => `CBSE ${t('sp.class_n', { n: 12 })}`, category: 'boards', classLevel: 12, official: CBSE_DATES },
};
const PAGE = 12;

/** One test card. facts = [[label, value]]. */
function testCard({ exam, name, fresh, attempts, facts, tags, action }) {
  return h('article', { class: 'exam-card test-card' },
    h('div', { class: 'toolbar' }, fresh ? h('span', { class: 'tag-new' }, t('ts.new')) : null, tags),
    h('small', { class: 'muted' }, exam), h('h3', {}, name),
    h('p', { class: 'muted small' }, t('ts.your_attempts', { n: attempts })),
    h('dl', { class: 'test-facts' }, facts.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
    h('div', { class: 'actions' }, action));
}

/** A grid that shows 12 cards and a "Show more" button. */
function cardGrid(cards) {
  if (!cards.length) return emptyState(t('ts.none'));
  const grid = h('div', { class: 'exam-list' });
  const more = h('button', { class: 'btn', onclick: () => add() }, t('ts.more'));
  let shown = 0;
  const add = () => {
    grid.append(...cards.slice(shown, shown + PAGE).map((make) => make()));
    shown += PAGE;
    more.hidden = shown >= cards.length;
  };
  add();
  return h('div', {}, grid, h('p', { class: 'test-more' }, more));
}

export default async function tests(root) {
  const link = (id) => `#/tests/${id}`;
  mount(root, head(t('nav.tests'), t('ts.sub')),
    h('section', { 'data-test': 'upcoming' }, h('h2', {}, t('ts.upcoming')),
      h('div', { class: 'exam-strip' }, Object.entries(EXAMS).map(([id, e]) => h('div', { class: 'card' },
        h('a', { class: 'strip-name', href: link(id) }, e.name()),
        h('a', { class: 'small', href: e.official, target: '_blank', rel: 'noopener noreferrer' }, t('ts.official_dates')))))),
    ['engineering', 'medical', 'defence', 'university', 'boards'].map((cat) => h('section', { 'data-category': cat }, h('h2', {}, t(`ts.cat_${cat}`)),
      h('div', { class: 'exam-list' }, Object.entries(EXAMS).filter(([, e]) => e.category === cat).map(([id, e]) =>
        h('div', { class: 'exam-card' }, h('h3', {}, e.name()),
          h('p', { class: 'muted' }, t(`ts.${cat === 'boards' ? 'boards' : e.series.id}_desc`)),
          h('div', { class: 'actions' }, h('a', { class: 'btn btn-primary', href: link(id) }, t('ts.see_tests')))))))));
}

async function paperCards(series, navigate) {
  const [exams, account] = await Promise.all([api.student.myExams(), api.student.account()]);
  return exams.filter((e) => seriesOfExam(e) === series).map((e) => () => {
    const st = examState(e);
    const go = (label, path, cls = '') => h('button', { class: `btn ${cls}`, onclick: () => navigate(path) }, label);
    const action = st === 'available' ? h('button', { class: 'btn btn-accent', onclick: () => startPaper(e, account, navigate) }, t('ts.attempt'))
      : st === 'in_progress' ? go(t('ts.resume'), `/attempt/${e.attempt.id}`, 'btn-accent')
      : st === 'completed' && e.attempt ? go(t('ts.result'), `/student/${e.results_published ? 'result' : 'summary'}/${e.attempt.id}`)
      : h('span', { class: 'muted' }, t(st === 'upcoming' ? 'ts.not_open' : 'ts.closed'));
    return testCard({
      exam: series.title, name: seriesOf(e.paper_code) ? `${t('ts.mock')} ${numberIn(series, e.paper_code)}${series.id === 'cuet' ? `: ${SUBJECT_LABEL[cuetSubject(numberIn(series, e.paper_code))]}` : ''}` : e.name,
      fresh: !e.attempt && isNew(e.start_at, Date.parse(e.server_now)), attempts: e.attempt ? 1 : 0,
      tags: h('span', { class: 'badge' }, t(!e.is_paid ? 'ts.free' : e.unlocked ? 'ts.unlocked' : 'ts.paid')),
      // Only the paper sets have fixed marks. An admin can change them in other exams.
      facts: [[t('ts.questions'), e.question_count], seriesOf(e.paper_code) ? [t('ts.max_marks'), series.marks] : null, [t('ts.time'), t('ts.minutes', { n: e.duration_minutes })]].filter(Boolean),
      action,
    });
  });
}

async function chapterCards(subject, classLevel, userId) {
  const [course, sets] = await Promise.all([loadCourse('CBSE', subject, classLevel), loadTests(subject, classLevel)]);
  const mine = myPractice(userId);
  return chaptersOf(course).filter((c) => sets[c.no]).map((c) => () => testCard({
    exam: `CBSE ${t('sp.class_n', { n: classLevel })} · ${subjectName(subject)}`, name: `${t('ts.test')} ${c.no}: ${c.name}`,
    fresh: isNew(TESTS_ADDED), attempts: mine[`${subject}-${classLevel}-${c.no}`]?.attempts || 0,
    tags: h('span', { class: 'badge' }, t('ts.free')),
    facts: [[t('ts.questions'), sets[c.no].length], [t('ts.max_marks'), sets[c.no].length], [t('ts.time'), t('ts.minutes', { n: TEST_MINUTES })]],
    action: h('a', { class: 'btn btn-accent', href: `#/boards/${classLevel}/${subject}/${c.no}/test` }, t('ts.attempt')),
  }));
}

export async function examTests(root, { profile, params, navigate }) {
  const exam = Object.hasOwn(EXAMS, params.exam) ? EXAMS[params.exam] : null;
  if (!exam) { mount(root, back('/tests', t('nav.tests')), emptyState(t('ts.none'))); return; }
  const top = [back('/tests', t('nav.tests')), head(exam.name(), t('ts.pick'))];
  if (!exam.classLevel) { mount(root, top, cardGrid(await paperCards(exam.series, navigate))); return; }

  const subjects = TEST_KEYS.filter((k) => k.endsWith(`-${exam.classLevel}`)).map((k) => k.split('-')[0]);
  const list = h('div');
  const tabs = subjects.map((s) => h('button', { 'data-tab': s, onclick: () => open(s) }, subjectName(s)));
  const open = async (s) => {
    tabs.forEach((b) => b.classList.toggle('active', b.dataset.tab === s));
    const cards = await chapterCards(s, exam.classLevel, profile.id);
    if (tabs.find((b) => b.dataset.tab === s).classList.contains('active')) mount(list, cardGrid(cards));
  };
  mount(root, top, h('div', { class: 'tabs' }, tabs), list);
  await open(subjects[0]);
}
