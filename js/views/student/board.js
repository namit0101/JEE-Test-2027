// Board Study pages: subjects, the chapter list of a subject, and a chapter with notes.
// #/board shows the student's own class and subjects. #/boards shows all of Class 10 and Class 12.
import { api } from '../../api/index.js';
import { h, mount } from '../../lib/dom.js';
import { rich } from '../../lib/rich.js';
import { t, getLang } from '../../lib/i18n.js';
import { videoLink } from '../../lib/videos.js';
import { loadTests, TEST_MINUTES } from '../../lib/practice.js';
import { CONTENT, boardStudyState, subjectsOf, loadCourse, loadNotes, chaptersOf, findChapter } from '../../lib/board-study.js';

export const subjectName = (s) => t(`subj.${s}`);
export const back = (href, label) => h('p', { class: 'crumb' }, h('a', { href: '#' + href }, `← ${label}`));
export const head = (title, sub) => h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null));
export const classLine = (p) => `${p.board_code} · ${t('sp.class_n', { n: p.class_level })}`;

/** Things the student must know: another year, English only. */
function notices(p) {
  const { session } = CONTENT[p.board_code];
  return [
    p.academic_year !== session ? h('p', { class: 'note-dark', 'data-test': 'year-note' }, t('bs.year_note', { session, year: p.academic_year })) : null,
    getLang() === 'hi' || p.study_medium === 'hi' ? h('p', { class: 'note-dark', 'data-test': 'english-note' }, t('bs.english_only')) : null,
  ];
}

const sourceLine = (course) => h('p', { class: 'muted small', 'data-test': 'source' },
  t('bs.source', { session: course.source.session, date: course.source.checked_on }), ' ',
  h('a', { href: course.source.url, target: '_blank', rel: 'noopener noreferrer' }, t('bs.source_link')));

/** Shows the reason and returns false when this student cannot use Board Study yet. */
function ready(root, profile) {
  const state = boardStudyState(profile);
  if (state === 'ok') return true;
  mount(root, back('/home', t('nav.home')), head(t('hub.board_title')),
    h('div', { class: 'card', 'data-test': `blocked-${state}` },
      h('p', {}, state === 'profile' ? t('hub.need_profile') : t('hub.later_note', { board: profile.board_code })),
      h('a', { class: 'btn btn-primary', href: '#/student/study' }, state === 'profile' ? t('hub.add_profile') : t('hub.edit'))));
  return false;
}

export function notFound(root, href, label) {
  mount(root, back(href, label), h('div', { class: 'card', 'data-test': 'not-found' }, h('p', {}, t('bs.not_found'))));
}

/** Classes in the Boards section, with their subjects. */
export const BOARD_CLASSES = { 10: ['science', 'mathematics'], 12: ['physics', 'chemistry', 'mathematics', 'biology'] };

/**
 * The course an address points to: { course, base, up, p }, or null after showing why it cannot open.
 * With params.cls (Boards section) any student may open it; without it, only their own subjects.
 */
export async function openCourse(root, profile, params) {
  const all = params.cls !== undefined;
  if (!all && !ready(root, profile)) return null;
  const up = all ? ['/boards', t('nav.boards')] : ['/board', t('hub.board_title')];
  const p = all ? { board_code: 'CBSE', class_level: Number(params.cls), academic_year: profile.academic_year || CONTENT.CBSE.session, study_medium: profile.study_medium } : profile;
  const allowed = all ? (Object.hasOwn(BOARD_CLASSES, params.cls) ? BOARD_CLASSES[params.cls] : []) : subjectsOf(profile, await api.lookups.academic());
  const course = allowed.includes(params.subject) ? await loadCourse(p.board_code, params.subject, p.class_level) : null;
  if (!course) { notFound(root, ...up); return null; }
  return { course, up, p, base: all ? `/boards/${params.cls}/${course.subject}` : `/board/${course.subject}` };
}

/** Boards section: Class 10 and Class 12, each with its subjects. */
export async function boards(root, { profile }) {
  const groups = await Promise.all(Object.entries(BOARD_CLASSES).map(async ([cls, subjects]) =>
    [cls, await Promise.all(subjects.map((s) => loadCourse('CBSE', s, Number(cls))))]));
  mount(root, head(t('nav.boards'), t('bs.boards_sub')),
    boardStudyState(profile) === 'ok' ? h('p', {}, h('a', { href: '#/board' }, t('bs.my_subjects'))) : null,
    groups.map(([cls, courses]) => h('section', { class: 'bs-class', 'data-class': cls }, h('h2', {}, `CBSE ${t('sp.class_n', { n: cls })}`),
      h('div', { class: 'grid grid-2' }, courses.map((c) => h('div', { class: 'card', 'data-subject': c.subject }, h('h3', {}, subjectName(c.subject)),
        h('p', { class: 'muted' }, t('bs.count', { n: chaptersOf(c).length, marks: c.total })),
        h('a', { class: 'btn btn-primary', href: `#/boards/${cls}/${c.subject}` }, t('bs.open_chapters'))))),
      h('p', {}, h('a', { href: `#/tests/class-${cls}` }, t('bs.class_tests'))))));
}

export default async function subjects(root, { profile }) {
  if (!ready(root, profile)) return;
  const list = subjectsOf(profile, await api.lookups.academic());
  const courses = await Promise.all(list.map((s) => loadCourse(profile.board_code, s, profile.class_level)));
  mount(root, back('/home', t('nav.home')), head(t('hub.board_title'), classLine(profile)), notices(profile),
    h('div', { class: 'grid grid-2' }, courses.filter(Boolean).map((c) => h('section', { class: 'card', 'data-subject': c.subject },
      h('h2', {}, subjectName(c.subject)),
      h('p', { class: 'muted' }, t('bs.count', { n: chaptersOf(c).length, marks: c.total })),
      h('a', { class: 'btn btn-primary', href: `#/board/${c.subject}` }, t('bs.open_chapters'))))));
}

export async function chapters(root, { profile, params }) {
  const place = await openCourse(root, profile, params);
  if (!place) return;
  const { course, base, up, p } = place;
  mount(root, back(...up), head(subjectName(course.subject), classLine(p)), notices(p),
    h('div', { class: 'card' }, h('h2', {}, t('bs.chapters')),
      course.units.map((u) => h('section', { class: 'bs-unit' }, u.name ? h('h3', {}, u.name) : null,
        h('ul', { class: 'bs-list' }, u.chapters.map((c) => h('li', {},
          h('a', { href: `#${base}/${c.no}`, 'data-chapter': c.no }, h('span', { class: 'bs-no' }, c.no), c.name))))))),
    h('div', { class: 'card' }, h('h2', {}, t('bs.marks')),
      h('dl', { class: 'kv bs-marks' }, course.marks.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)]),
        h('dt', {}, h('b', {}, t('bs.total'))), h('dd', {}, course.total)),
      sourceLine(course)),
    course.formative.length ? h('div', { class: 'card', 'data-test': 'formative' }, h('h2', {}, t('bs.formative')),
      h('p', { class: 'muted' }, t('bs.formative_note')),
      h('ul', {}, course.formative.map((x) => h('li', {}, x)))) : null);
}

export async function chapter(root, { profile, params }) {
  const place = await openCourse(root, profile, params);
  if (!place) return;
  const { course, base: list, p } = place;
  const found = findChapter(course, params.no);
  if (!found) return notFound(root, list, subjectName(course.subject));
  const { chapter: c, prev, next } = found;
  const video = videoLink(course.subject, course.class_level, c);
  const [tests, full] = await Promise.all([loadTests(course.subject, course.class_level), loadNotes(course.subject, course.class_level)]);
  const test = tests?.[c.no];
  const parts = full?.[c.no] || [];
  const box = (label, x, cls = '') => h('div', { class: `bs-box ${cls}` }, h('b', {}, label), rich(x));
  const step = (x, cls, label) => (x ? h('a', { class: `btn ${cls}`, href: `#${list}/${x.no}` }, label) : h('span'));
  mount(root, back(list, subjectName(course.subject)),
    head(`${c.no}. ${c.name}`, [classLine(p), subjectName(course.subject), c.unit].filter(Boolean).join(' · ')),
    notices(p),
    h('p', { class: 'note-dark', 'data-test': 'draft-note' }, t('bs.draft')),
    c.check ? h('p', { class: 'note-dark', 'data-test': 'check-note' }, c.check) : null,
    h('div', { class: 'card' }, h('h2', {}, t('bs.topics')), h('ul', {}, c.topics.map((x) => h('li', {}, x))),
      c.name_source === 'ncert' ? h('p', { class: 'muted small', 'data-test': 'name-note' }, t('bs.name_note')) : null,
      sourceLine(course)),
    parts.length ? h('div', { class: 'card', 'data-test': 'full-notes' }, h('h2', {}, t('bs.explain')),
      parts.map((x) => h('section', { class: 'bs-part' }, rich(x.title, 'h3'),
        x.text.map((y) => rich(y)),
        x.examples.map((y) => box(t('bs.example'), y)),
        x.pictures.map((y) => box(t('bs.picture'), y, 'bs-picture'))))) : null,
    h('div', { class: 'card' }, h('h2', {}, t('bs.notes')), h('ul', { class: 'bs-notes' }, c.notes.map((x) => h('li', {}, x)))),
    c.formulas.length ? h('div', { class: 'card' }, h('h2', {}, t('bs.formulas')),
      h('div', { class: 'bs-formulas' }, c.formulas.map((f) => h('div', { class: 'bs-formula' }, rich(f.label, 'div', 'bs-label'), rich(f.tex, 'div', 'bs-tex'))))) : null,
    h('div', { class: 'grid grid-2 bs-extras' },
      h('div', { class: 'card', 'data-test': 'video' }, h('h2', {}, t('bs.video')),
        h('p', { class: 'muted' }, t(video ? 'bs.video_note' : 'bs.video_none')),
        video ? h('a', { class: 'btn btn-primary', href: video, target: '_blank', rel: 'noopener noreferrer' }, t('bs.video_open')) : null),
      h('div', { class: 'card', 'data-test': 'chapter-test' }, h('h2', {}, t('ts.chapter_test')),
        h('p', { class: 'muted' }, test ? t('ts.rule_count', { n: test.length, min: TEST_MINUTES }) : t('ts.not_added')),
        test ? h('a', { class: 'btn btn-accent', href: `#${list}/${c.no}/test` }, t('ts.take')) : null)),
    h('div', { class: 'bs-steps' }, step(prev, '', `← ${t('bs.prev')}`), step(next, 'btn-primary', `${t('bs.next')} →`)));
}
