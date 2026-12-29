// Rules for a student's study details (Phase 1). The same rules run in three
// places: the registration form, the demo backend (demo.js) and the database
// function public._clean_study_profile (migration 000003). Change all three together.

export const CLASS_LEVELS = [10, 11, 12];
export const MEDIUMS = ['en', 'hi'];

/** The study fields kept on a profile. */
export const STUDY_FIELDS = ['country_code', 'state_code', 'board_code', 'class_level', 'subject_combo', 'study_medium', 'academic_year'];

/** English error text for each rule (the database uses the same words). The UI shows err.<code> from i18n.js. */
export const STUDY_ERRORS = {
  lang: 'Choose English or Hindi.',
  country: 'Only India is supported for now.',
  state: 'Choose your state or union territory.',
  board: 'Choose your education board.',
  board_state: 'This state board belongs to another state. Check your state or board.',
  class: 'Choose Class 10, 11 or 12.',
  combo: 'Choose a subject group that fits your class.',
  medium: 'Choose your medium of study.',
  year: 'Choose your academic year.',
};

/** True when any study field has a value (an old JEE-only sign-up has none). */
export function hasStudyInput(input = {}) {
  return STUDY_FIELDS.filter((f) => f !== 'country_code').some((f) => input[f] !== undefined && input[f] !== null && String(input[f]).trim() !== '');
}

/** True when the profile has every study field (Board Study can be used). */
export function isStudyProfileComplete(p) {
  return !!p && STUDY_FIELDS.every((f) => p[f] !== undefined && p[f] !== null && p[f] !== '');
}

/** Subject groups allowed for a class. */
export function combosForClass(lookups, classLevel) {
  const c = Number(classLevel);
  return (lookups.subject_combinations || []).filter((x) => x.is_active !== false && (x.class_levels || []).includes(c));
}

/** State boards of other states are left out; national boards and "other state board" stay. */
export function boardsForState(lookups, stateCode) {
  return (lookups.education_boards || []).filter((b) => b.is_active !== false &&
    !(b.board_type === 'state' && b.state_code && stateCode && b.state_code !== stateCode));
}

/**
 * Checks study details against the lookup tables.
 * Returns { ok: true, value } with clean values, or { ok: false, code } with the first problem.
 */
export function validateStudyProfile(input = {}, lookups = {}) {
  const s = (v) => (v === undefined || v === null ? '' : String(v).trim());
  const active = (list, code) => (lookups[list] || []).find((x) => x.code === code && x.is_active !== false);
  const bad = (code) => ({ ok: false, code, message: STUDY_ERRORS[code] });

  const lang = s(input.preferred_language) || 'en';
  if (!['en', 'hi'].includes(lang)) return bad('lang');
  const country = s(input.country_code) || 'IN';
  if (country !== 'IN') return bad('country');
  const state = s(input.state_code);
  if (!active('states', state)) return bad('state');
  const board = active('education_boards', s(input.board_code));
  if (!board) return bad('board');
  if (board.board_type === 'state' && board.state_code && board.state_code !== state) return bad('board_state');
  const cls = Number(s(input.class_level));
  if (!CLASS_LEVELS.includes(cls)) return bad('class');
  const combo = active('subject_combinations', s(input.subject_combo));
  if (!combo || !(combo.class_levels || []).includes(cls)) return bad('combo');
  const medium = s(input.study_medium);
  if (!MEDIUMS.includes(medium)) return bad('medium');
  const year = s(input.academic_year);
  if (!active('academic_years', year)) return bad('year');

  return { ok: true, value: {
    preferred_language: lang, country_code: country, state_code: state, board_code: board.code,
    class_level: cls, subject_combo: combo.code, study_medium: medium, academic_year: year,
  } };
}
