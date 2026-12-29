// Board Study pages: subjects, the chapter list of a subject, and a chapter with notes.
// A student sees only the subjects of their own class and subject group.
import { api } from '../../api/index.js';
import { h, mount } from '../../lib/dom.js';
import { rich } from '../../lib/rich.js';
import { t, getLang } from '../../lib/i18n.js';
import { CONTENT, boardStudyState, subjectsOf, loadCourse, chaptersOf, findChapter } from '../../lib/board-study.js';

const subjectName = (s) => t(`subj.${s}`);
const back = (href, label) => h('p', { class: 'crumb' }, h('a', { href: '#' + href }, `← ${label}`));
const head = (title, sub) => h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null));
const classLine = (p) => `${p.board_code} · ${t('sp.class_n', { n: p.class_level })}`;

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

function notFound(root, href, label) {
  mount(root, back(href, label), h('div', { class: 'card', 'data-test': 'not-found' }, h('p', {}, t('bs.not_found'))));
}

/** The course, only if the subject belongs to this student's group. */
async function myCourse(profile, subject) {
  const lookups = await api.lookups.academic();
  return subjectsOf(profile, lookups).includes(subject) ? loadCourse(profile.board_code, subject, profile.class_level) : null;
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
  if (!ready(root, profile)) return;
  const course = await myCourse(profile, params.subject);
  if (!course) return notFound(root, '/board', t('hub.board_title'));
  mount(root, back('/board', t('hub.board_title')), head(subjectName(course.subject), classLine(profile)), notices(profile),
    h('div', { class: 'card' }, h('h2', {}, t('bs.chapters')),
      course.units.map((u) => h('section', { class: 'bs-unit' }, u.name ? h('h3', {}, u.name) : null,
        h('ul', { class: 'bs-list' }, u.chapters.map((c) => h('li', {},
          h('a', { href: `#/board/${course.subject}/${c.no}`, 'data-chapter': c.no }, h('span', { class: 'bs-no' }, c.no), c.name))))))),
    h('div', { class: 'card' }, h('h2', {}, t('bs.marks')),
      h('dl', { class: 'kv bs-marks' }, course.marks.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)]),
        h('dt', {}, h('b', {}, t('bs.total'))), h('dd', {}, course.total)),
      sourceLine(course)),
    course.formative.length ? h('div', { class: 'card', 'data-test': 'formative' }, h('h2', {}, t('bs.formative')),
      h('p', { class: 'muted' }, t('bs.formative_note')),
      h('ul', {}, course.formative.map((x) => h('li', {}, x)))) : null);
}

export async function chapter(root, { profile, params }) {
  if (!ready(root, profile)) return;
  const course = await myCourse(profile, params.subject);
  if (!course) return notFound(root, '/board', t('hub.board_title'));
  const list = `/board/${course.subject}`;
  const found = findChapter(course, params.no);
  if (!found) return notFound(root, list, subjectName(course.subject));
  const { chapter: c, prev, next } = found;
  const step = (x, cls, label) => (x ? h('a', { class: `btn ${cls}`, href: `#${list}/${x.no}` }, label) : h('span'));
  mount(root, back(list, subjectName(course.subject)),
    head(`${c.no}. ${c.name}`, [classLine(profile), subjectName(course.subject), c.unit].filter(Boolean).join(' · ')),
    notices(profile),
    h('p', { class: 'note-dark', 'data-test': 'draft-note' }, t('bs.draft')),
    c.check ? h('p', { class: 'note-dark', 'data-test': 'check-note' }, c.check) : null,
    h('div', { class: 'card' }, h('h2', {}, t('bs.topics')), h('ul', {}, c.topics.map((x) => h('li', {}, x))),
      c.name_source === 'ncert' ? h('p', { class: 'muted small', 'data-test': 'name-note' }, t('bs.name_note')) : null,
      sourceLine(course)),
    h('div', { class: 'card' }, h('h2', {}, t('bs.notes')), h('ul', { class: 'bs-notes' }, c.notes.map((x) => h('li', {}, x)))),
    c.formulas.length ? h('div', { class: 'card' }, h('h2', {}, t('bs.formulas')),
      h('div', { class: 'bs-formulas' }, c.formulas.map((f) => h('div', { class: 'bs-formula' }, rich(f.label, 'div', 'bs-label'), rich(f.tex, 'div', 'bs-tex'))))) : null,
    h('div', { class: 'bs-steps' }, step(prev, '', `← ${t('bs.prev')}`), step(next, 'btn-primary', `${t('bs.next')} →`)));
}
