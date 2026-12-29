// Board Study: which study content a student may open, from their study details.
// The content is free study text in js/content/. It holds no secrets and no answer keys,
// so it is served as plain files in demo mode and with Supabase alike.
import { isStudyProfileComplete } from './study-profile.js';

/** Boards, and the syllabus session, that have content today. */
export const CONTENT = { CBSE: { session: '2026-27' } };

const FILES = {
  'science-10': () => import('../content/cbse/science-10.js'),
  'mathematics-10': () => import('../content/cbse/mathematics-10.js'),
  'physics-11': () => import('../content/cbse/physics-11.js'),
  'chemistry-11': () => import('../content/cbse/chemistry-11.js'),
  'mathematics-11': () => import('../content/cbse/mathematics-11.js'),
  'biology-11': () => import('../content/cbse/biology-11.js'),
  'physics-12': () => import('../content/cbse/physics-12.js'),
  'chemistry-12': () => import('../content/cbse/chemistry-12.js'),
  'mathematics-12': () => import('../content/cbse/mathematics-12.js'),
  'biology-12': () => import('../content/cbse/biology-12.js'),
};
export const COURSE_KEYS = Object.keys(FILES);

// Full notes, one file per course, loaded only when a chapter is opened: { chapterNo: [{ title, text, examples, pictures }] }.
const NOTES = {
  'science-10': () => import('../content/notes/science-10.js'),
  'mathematics-10': () => import('../content/notes/mathematics-10.js'),
  'physics-11': () => import('../content/notes/physics-11.js'),
  'chemistry-11': () => import('../content/notes/chemistry-11.js'),
  'mathematics-11': () => import('../content/notes/mathematics-11.js'),
  'biology-11': () => import('../content/notes/biology-11.js'),
  'physics-12': () => import('../content/notes/physics-12.js'),
  'chemistry-12': () => import('../content/notes/chemistry-12.js'),
  'mathematics-12': () => import('../content/notes/mathematics-12.js'),
  'biology-12': () => import('../content/notes/biology-12.js'),
};

/** The full notes of a course, or null when there are none. */
export async function loadNotes(subject, classLevel) {
  const key = `${subject}-${classLevel}`;
  return Object.hasOwn(NOTES, key) ? (await NOTES[key]()).default : null;
}

export const hasContent = (boardCode) => Object.hasOwn(CONTENT, String(boardCode));

/** Loads one course, or null when there is none. */
export async function loadCourse(boardCode, subject, classLevel) {
  const key = `${subject}-${classLevel}`;
  if (!hasContent(boardCode) || !Object.hasOwn(FILES, key)) return null;
  return (await FILES[key]()).default;
}

/** Subjects of the student's group, in order. */
export function subjectsOf(profile, lookups) {
  return (lookups.subject_combinations || []).find((c) => c.code === profile?.subject_combo)?.subjects || [];
}

/** 'profile' = study details missing, 'board' = no content for this board yet, 'ok' = ready. */
export function boardStudyState(profile) {
  if (!isStudyProfileComplete(profile)) return 'profile';
  return hasContent(profile.board_code) ? 'ok' : 'board';
}

export const chaptersOf = (course) => course.units.flatMap((u) => u.chapters.map((c) => ({ ...c, unit: u.name })));

/** One chapter with its neighbours, or null for a number that does not exist. */
export function findChapter(course, no) {
  const all = chaptersOf(course);
  const i = /^\d+$/.test(String(no)) ? all.findIndex((c) => c.no === Number(no)) : -1;
  return i < 0 ? null : { chapter: all[i], prev: all[i - 1] || null, next: all[i + 1] || null };
}
