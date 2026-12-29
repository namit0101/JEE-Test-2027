// NEET (UG) question-paper sets: 100 sets, NEET27-001 … NEET27-100.
//
// Pattern: 180 questions, all MCQ: Physics 45, Chemistry 45, Biology 90
// (45 Botany, then 45 Zoology). 720 marks, 180 minutes, +4 / −1.
// This follows the last published NTA pattern. NTA has not published the 2027 one yet.
//
// Physics and Chemistry answers are computed from the numbers in the question.
// Biology answers come from fact tables. The same key always gives the same paper.
import { withHelpers, buildMcq, TEMPLATES, DEMO_SALT } from '../papers.js';
import { fromTable } from './table.js';
import { PHYSICS_EXTRA, PHYSICS_TABLES } from './physics.js';
import { CHEMISTRY_EXTRA, CHEMISTRY_TABLES } from './chemistry.js';
import { BOTANY } from './botany.js';
import { ZOOLOGY } from './zoology.js';

export const NEET_COUNT = 100;
export const PER_PART = 45;
export const neetCode = (n) => `NEET27-${String(n).padStart(3, '0')}`;
export const neetNoFromCode = (code) => {
  const m = /^NEET27-(\d{3})$/.exec(String(code).trim().toUpperCase());
  const n = m ? Number(m[1]) : NaN;
  return n >= 1 && n <= NEET_COUNT ? n : null;
};

/** 128-bit seeded generator (cyrb128 + sfc32), so the seed of a paper cannot be found by simple trial. */
export function strongRng(text) {
  let h1 = 1779033703, h2 = 3144134277, h3 = 1013904242, h4 = 2773480762;
  for (let i = 0; i < text.length; i++) {
    const k = text.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067); h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213); h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067); h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213); h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  let a = h1 >>> 0, b = h2 >>> 0, c = h3 >>> 0, d = h4 >>> 0;
  const next = () => {
    const t = (a + b + d) | 0;
    d = (d + 1) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0;
    c = ((c << 21) | (c >>> 11)); c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
  for (let i = 0; i < 16; i++) next();
  return withHelpers(next);
}

// Topics in the JEE templates that are not in the present NEET syllabus, or repeat another one here.
const LEAVE_OUT = new Set(["Boyle's law", 'Molar volume', 'Carnot engine', 'pH']);

/** A numerical (type-in) template turned into an MCQ. */
const asMcq = (tpl) => (r) => {
  const t = tpl(r), a = t.ans;
  const wrong = Number.isInteger(a) && a < 10 ? [a + 1, a + 2, a > 0 ? a - 1 : a + 3] : [a * 2, a / 2, a * 1.5];
  return { ...t, wrong };
};
const fromJee = (subject) => [...TEMPLATES[subject].mcq, ...TEMPLATES[subject].num.map(asMcq)]
  .filter((tpl) => !LEAVE_OUT.has(tpl(withHelpers(() => 0.5)).topic));
const asTemplates = (tables) => tables.map((t) => (r) => fromTable(r, t));

/** The four parts of a paper. Every template is used at most once in a paper. */
export const PARTS = [
  { subject: 'physics', from: 1, pool: [...fromJee('physics'), ...PHYSICS_EXTRA, ...asTemplates(PHYSICS_TABLES)] },
  { subject: 'chemistry', from: 1, pool: [...fromJee('chemistry'), ...CHEMISTRY_EXTRA, ...asTemplates(CHEMISTRY_TABLES)] },
  { subject: 'biology', from: 1, pool: asTemplates(BOTANY) },
  { subject: 'biology', from: 46, pool: asTemplates(ZOOLOGY) },
];

const cache = new Map();

/** Generate NEET set 1..100. salt is the admin's secret paper key, as for the JEE sets. */
export function generateNeetPaper(setNo, { salt = DEMO_SALT } = {}) {
  if (!(setNo >= 1 && setNo <= NEET_COUNT)) throw new Error('Set number must be 1–100');
  if (!salt) throw new Error('A paper key is required');
  const key = `${salt}|${setNo}`;
  if (cache.has(key)) return cache.get(key);
  const code = neetCode(setNo);
  const questions = PARTS.flatMap(({ subject, from, pool }, i) => {
    const r = strongRng(`${salt}|neet|${setNo}|${i}`);
    return r.shuffle(pool).slice(0, PER_PART).map((tpl, k) => buildMcq(r, tpl(r), subject, from + k));
  });
  questions.forEach((q, i) => { q.number = i + 1; q.paper_code = code; });
  const paper = { setNo, code, questions };
  cache.set(key, paper);
  return paper;
}
