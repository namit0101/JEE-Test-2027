// Chapter tests: free self-practice, marked in the browser, answers shown right after submitting.
// This is NOT the exam engine. Paid and ranked papers are marked only on the server.
const FILES = {
  'science-10': () => import('../content/tests/science-10.js'),
  'mathematics-10': () => import('../content/tests/mathematics-10.js'),
  'physics-12': () => import('../content/tests/physics-12.js'),
  'chemistry-12': () => import('../content/tests/chemistry-12.js'),
  'mathematics-12': () => import('../content/tests/mathematics-12.js'),
  'biology-12': () => import('../content/tests/biology-12.js'),
};
export const TEST_KEYS = Object.keys(FILES);
export const TEST_MINUTES = 10;
export const TESTS_ADDED = '2026-12-29';
const STORE = 'jee2027-practice';
const DAY = 86400000;

/** Questions of one course by chapter number, or null when there are none. */
export async function loadTests(subject, classLevel) {
  const key = `${subject}-${classLevel}`;
  return Object.hasOwn(FILES, key) ? (await FILES[key]()).default : null;
}

/** A copy of the questions with the options in random order. */
export function makeSheet(questions, random = Math.random) {
  return questions.map(({ q, options, correct, why }) => {
    const order = options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return { q, why, options: order.map((i) => options[i]), correct: order.indexOf(correct) };
  });
}

/** 1 mark for a correct answer, 0 otherwise. answers[i] is an option number or null. */
export function markSheet(sheet, answers) {
  const skipped = sheet.filter((_, i) => answers[i] == null).length;
  const score = sheet.filter((x, i) => answers[i] === x.correct).length;
  return { score, max: sheet.length, skipped, wrong: sheet.length - score - skipped };
}

/** "New" for 14 days after the date a test was added or opened. */
export function isNew(date, now = Date.now()) {
  const age = now - Date.parse(date);
  return age >= 0 && age < 14 * DAY;
}

const readAll = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };

/** This student's chapter-test results on this device: { 'physics-12-3': { attempts, best, max } } */
export const myPractice = (userId) => readAll()[userId] || {};

export function savePractice(userId, key, { score, max }) {
  const all = readAll();
  const mine = all[userId] || (all[userId] = {});
  const old = mine[key] || { attempts: 0, best: 0 };
  mine[key] = { attempts: old.attempts + 1, best: Math.max(old.best, score), max };
  try { localStorage.setItem(STORE, JSON.stringify(all)); } catch { /* storage full or blocked: the result is still shown */ }
}
