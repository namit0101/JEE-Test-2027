// Small helpers that turn the short text used in the content files into objects.
// Content files hold study text only: nothing secret, and never answer keys of the paid papers.
export const r = String.raw;
const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

/**
 * One chapter.
 * topics: what the CBSE syllabus asks for, shortened, split by ';'
 * notes: one key point per line. formulas: one per line, "Label :: $formula$".
 * extra.name_source 'ncert' = CBSE lists only the topics, so the chapter name follows the NCERT book.
 * extra.check = a point the student should confirm (the CBSE document is not clear).
 */
export function ch(name, topics, notes, formulas = '', extra = {}) {
  return {
    name, topics: topics.split(';').map((x) => x.trim()).filter(Boolean), notes: lines(notes),
    formulas: lines(formulas).map((l) => { const [label, ...rest] = l.split(' :: '); return { label, tex: rest.join(' :: ') }; }),
    name_source: 'cbse', ...extra,
  };
}
export const unit = (name, ...chapters) => ({ name, chapters });

/** One course. Chapter numbers run through the whole course (1, 2, 3 …). */
export function course(c) {
  let no = 0;
  return { ...c, units: c.units.map((u) => ({ ...u, chapters: u.chapters.map((x) => ({ ...x, no: ++no })) })) };
}
const BASE = 'https://cbseacademic.nic.in/web_material/CurriculumMain27/';
export const source = (file) => ({ url: BASE + file, session: '2026-27', checked_on: '2026-12-29' });
