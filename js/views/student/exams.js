// "Other Competitive Exams" page and the syllabus page of each exam.
import { h, mount, emptyState } from '../../lib/dom.js';
import { t } from '../../lib/i18n.js';
import { SECTIONS } from '../../lib/series.js';
import { back, head } from './board.js';

/** Exams on the "Other Competitive Exams" page. To add one: a section in series.js, a syllabus file here, and this list. */
export const OTHER_EXAMS = ['cuet'];
const SYLLABUS = { nda: () => import('../../content/exams/nda.js'), cuet: () => import('../../content/exams/cuet.js') };

const external = ([label, href]) => h('li', {}, h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, label));

export default async function exams(root) {
  mount(root, head(t('hub.exams_title'), t('ex.sub')),
    h('div', { class: 'exam-list' }, OTHER_EXAMS.map((id) => {
      const s = SECTIONS[id];
      return h('section', { class: 'exam-card', 'data-exam': id }, h('h2', {}, s.title), h('p', { class: 'muted' }, t(`ts.${id}_desc`)),
        h('div', { class: 'actions' },
          h('a', { class: 'btn btn-primary', href: `#${s.series[0].home}` }, t('ex.dashboard')),
          h('a', { class: 'btn', href: `#${s.syllabus}` }, t('ex.syllabus')),
          h('a', { class: 'btn', href: `#${s.series[0].papers}` }, t('ex.papers'))));
    })),
    h('p', { class: 'muted' }, t('ex.more')));
}

export async function syllabus(root, { params }) {
  if (!Object.hasOwn(SYLLABUS, params.exam)) { mount(root, back('/tests', t('nav.tests')), emptyState(t('ts.none'))); return; }
  const s = SECTIONS[params.exam], d = (await SYLLABUS[params.exam]()).default;
  mount(root, back(s.series[0].home, s.label), head(`${d.title}: ${t('ex.syllabus')}`, d.about),
    h('div', { class: 'card note-dark', 'data-test': 'syllabus-note' }, d.notes.map((n) => h('p', {}, n)), h('p', { class: 'small' }, `Last checked on ${d.checked}.`)),
    h('div', { class: 'card' }, h('h2', {}, 'Exam pattern'),
      h('div', { class: 'table-wrap' }, h('table', {}, h('thead', {}, h('tr', {}, d.pattern.head.map((x) => h('th', {}, x)))),
        h('tbody', {}, d.pattern.rows.map((r) => h('tr', {}, r.map((x) => h('td', {}, x)))))))),
    h('div', { class: 'card' }, h('h2', {}, 'The papers on this site'), h('ul', {}, d.papers.map((x) => h('li', {}, x))),
      h('p', {}, 'The questions were written with AI help. A teacher has not checked them yet.'),
      h('div', { class: 'toolbar' }, s.series.map((x) => h('a', { class: 'btn btn-primary', href: `#${x.papers}` }, `Open ${x.label} papers`)))),
    d.sections.map((x) => h('section', { class: 'card', 'data-syllabus': x.title }, h('h2', {}, x.title),
      h('dl', { class: 'syllabus-list' }, x.topics.flatMap(([name, text]) => [h('dt', {}, name), h('dd', {}, text)])))),
    h('div', { class: 'card' }, h('h2', {}, 'Official website'), h('ul', {}, d.official.map(external)),
      d.sources.length ? [h('h3', {}, 'Where this page comes from (not official)'), h('ul', {}, d.sources.map(external))] : null));
}
