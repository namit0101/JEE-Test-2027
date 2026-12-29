// The study details fields (country, state, board, class, subjects, medium, year),
// shared by the registration page and the "Study details" page.
// Lists come from the database (api.lookups.academic), never from this file.
import { h, field } from '../lib/dom.js';
import { t, nameOf, getLang } from '../lib/i18n.js';
import { boardsForState, combosForClass, CLASS_LEVELS } from '../lib/study-profile.js';

const opt = (value, label, selected) => h('option', { value, selected: String(value) === String(selected ?? '') }, label);

/**
 * Returns { el, values() } for a fieldset with the study selects.
 * `initial` is an existing profile (or {}). Board and subject lists update when state or class changes.
 */
export function studyFields(lookups, initial = {}) {
  const lang = getLang();
  const currentYear = (lookups.academic_years || []).find((y) => y.is_current)?.code || '';
  const v = {
    state_code: initial.state_code || '', board_code: initial.board_code || '', class_level: initial.class_level || '',
    subject_combo: initial.subject_combo || '', study_medium: initial.study_medium || lang,
    academic_year: initial.academic_year || currentYear,
  };

  const state = h('select', { name: 'state_code', required: true },
    opt('', t('sp.choose')), (lookups.states || []).map((s) => opt(s.code, nameOf(s, lang), v.state_code)));
  const board = h('select', { name: 'board_code', required: true });
  const boardNote = h('small', { class: 'hint', hidden: true }, t('sp.board_later'));
  const cls = h('select', { name: 'class_level', required: true },
    opt('', t('sp.choose')), CLASS_LEVELS.map((n) => opt(n, t('sp.class_n', { n }), v.class_level)));
  const combo = h('select', { name: 'subject_combo', required: true });
  const medium = h('select', { name: 'study_medium', required: true },
    opt('en', t('sp.medium_en'), v.study_medium), opt('hi', t('sp.medium_hi'), v.study_medium));
  const year = h('select', { name: 'academic_year', required: true },
    opt('', t('sp.choose')), (lookups.academic_years || []).map((y) => opt(y.code, y.label, v.academic_year)));

  function fillBoards() {
    const keep = board.value || v.board_code;
    const list = boardsForState(lookups, state.value);
    board.replaceChildren(opt('', t('sp.choose')), ...list.map((b) => opt(b.code, nameOf(b, lang), keep)));
    if (!list.some((b) => b.code === keep)) board.value = '';
    noteBoard();
  }
  function noteBoard() {
    const b = (lookups.education_boards || []).find((x) => x.code === board.value);
    boardNote.hidden = !b || b.content_status !== 'later';
  }
  function fillCombos() {
    const keep = combo.value || v.subject_combo;
    const list = combosForClass(lookups, cls.value);
    combo.replaceChildren(opt('', t('sp.choose')), ...list.map((c) => opt(c.code, nameOf(c, lang), keep)));
    if (!list.some((c) => c.code === keep)) combo.value = '';
    // Class 10 has one group, so pick it for the student.
    if (list.length === 1) combo.value = list[0].code;
    combo.disabled = !cls.value;
  }
  state.addEventListener('change', fillBoards);
  board.addEventListener('change', noteBoard);
  cls.addEventListener('change', fillCombos);
  fillBoards(); fillCombos();

  const el = h('fieldset', { class: 'study-fields' },
    h('legend', {}, t('sp.heading')),
    h('p', { class: 'muted' }, t('sp.hint')),
    field(t('sp.country'), h('input', { value: t('sp.india'), readonly: true, 'aria-readonly': 'true' })),
    field(t('sp.state'), state),
    h('div', { class: 'board-field' }, field(t('sp.board'), board), boardNote),
    h('div', { class: 'grid grid-2 tight' }, field(t('sp.class'), cls), field(t('sp.subjects'), combo)),
    h('div', { class: 'grid grid-2 tight' }, field(t('sp.medium'), medium), field(t('sp.year'), year)));

  return {
    el,
    values: () => ({
      country_code: 'IN', state_code: state.value, board_code: board.value, class_level: cls.value ? Number(cls.value) : '',
      subject_combo: combo.value, study_medium: medium.value, academic_year: year.value,
    }),
  };
}
