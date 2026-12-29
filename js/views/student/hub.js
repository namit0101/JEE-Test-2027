// Student home after sign-in: pick Board Study or Competitive Exams,
// and the "Study details" page (board, class, subjects, medium, year, language).
import { api } from '../../api/index.js';
import { h, mount, field, toast, errorText } from '../../lib/dom.js';
import { t, nameOf, getLang, setLang, LANGS } from '../../lib/i18n.js';
import { isStudyProfileComplete, validateStudyProfile } from '../../lib/study-profile.js';
import { hasContent } from '../../lib/board-study.js';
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

export default async function hub(root, { profile, navigate }) {
  const lookups = await api.lookups.academic();
  const p = profile || {};
  const done = isStudyProfileComplete(p);
  const board = find(lookups.education_boards, p.board_code);

  const boardBody = done
    ? [
        h('dl', { class: 'kv' }, studySummary(p, lookups).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v || '—')])),
        h('p', { class: 'note-dark', 'data-test': 'board-note' },
          hasContent(p.board_code) ? t('hub.ready_note') : t('hub.later_note', { board: nameOf(board) })),
        h('div', { class: 'form-actions' },
          h('a', { class: 'btn', href: '#/student/study' }, t('hub.edit')),
          hasContent(p.board_code) ? h('a', { class: 'btn btn-accent', href: '#/board', 'data-test': 'open-board' }, t('hub.open_board')) : null),
      ]
    : [
        h('p', {}, t('hub.need_profile')),
        h('a', { class: 'btn btn-primary', href: '#/student/study', 'data-test': 'add-profile' }, t('hub.add_profile')),
      ];

  mount(root,
    h('div', { class: 'page-head' }, h('div', {},
      h('h1', {}, t('hub.hello', { name: p.full_name || p.email || '' })),
      h('p', { class: 'muted' }, t('hub.pick')))),
    h('div', { class: 'grid grid-2 hub-grid' },
      h('section', { class: 'card hub-card', 'data-section': 'board' },
        h('h2', {}, t('hub.board_title')),
        h('p', { class: 'muted' }, t('hub.board_desc')),
        boardBody),
      h('section', { class: 'card hub-card', 'data-section': 'competitive' },
        h('h2', {}, t('hub.comp_title')),
        h('p', { class: 'muted' }, t('hub.comp_desc')),
        h('a', { class: 'btn btn-accent', href: '#/student', 'data-test': 'open-jee' }, `${t('hub.open')}: JEE Main`))));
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
