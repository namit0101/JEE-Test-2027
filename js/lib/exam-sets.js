// NDA and CUET question-paper sets. Same method as the JEE and NEET sets: the secret paper key and the
// paper code make the seed, so the same key always gives the same paper and nobody can work it out without the key.
// Patterns: see js/lib/series.js and the syllabus pages (js/content/exams/).
import { rng, withHelpers, buildMcq, TEMPLATES, DEMO_SALT } from './papers.js';
import { fromTable } from './neet/table.js';
import { fromJee, asMcq } from './neet/papers.js';
import { PHYSICS_EXTRA, PHYSICS_TABLES } from './neet/physics.js';
import { CHEMISTRY_EXTRA, CHEMISTRY_TABLES } from './neet/chemistry.js';
import { BOTANY } from './neet/botany.js';
import { ZOOLOGY } from './neet/zoology.js';
import { SYNONYMS, ANTONYMS, IDIOMS, ONE_WORD, FILL_BLANKS, SPOT_ERROR, SENTENCE_ORDER, PASSAGES, passageQuestions } from './bank/english.js';
import { HISTORY, GEOGRAPHY, GENERAL_SCIENCE, AWARENESS } from './bank/gk.js';
import { NDA_PHYSICS, NDA_CHEMISTRY, CUET_PHYSICS, CUET_CHEMISTRY } from './bank/science.js';
import { NUMBERS, REASONING } from './bank/aptitude.js';
import { MATHS, CUET_MATHS_CHAPTERS } from './bank/maths.js';
import { SERIES, codeIn, cuetSubject } from './series.js';

// Chapter and topic of a template or table. The numbers must vary: some templates try again until two numbers differ.
const about = (x) => { let s = 7; return typeof x === 'function' ? x(withHelpers(() => (s = (s * 16807) % 2147483647) / 2147483647)) : x; };
/** The part of a pool that belongs to these chapters, without the topics that are outside the syllabus. */
const within = (pool, chapters, not = []) => pool.filter((x) => { const { chapter, topic } = about(x); return chapters.includes(chapter) && !not.includes(topic); });

const PHYSICS = [...fromJee('physics'), ...PHYSICS_EXTRA, ...PHYSICS_TABLES];
const CHEMISTRY = [...fromJee('chemistry'), ...CHEMISTRY_EXTRA, ...CHEMISTRY_TABLES];
const MATHEMATICS = [...TEMPLATES.mathematics.mcq, ...TEMPLATES.mathematics.num.map(asMcq), ...MATHS];

export const POOLS = {
  ndaMaths: MATHEMATICS.filter((x) => about(x).chapter !== 'Linear Programming'),
  ndaPhysics: [...NDA_PHYSICS, ...within(PHYSICS, ['Kinematics', 'Motion in a Straight Line', 'Laws of Motion', 'Work, Energy and Power', 'Thermal Properties of Matter', 'Current Electricity', 'Gravitation', 'Waves'],
    ['Car on a level curve', 'Organ pipes', 'Wheatstone bridge', 'Internal resistance', 'Escape speed', "Stefan's law"])],
  ndaChemistry: [...NDA_CHEMISTRY, ...within(CHEMISTRY, ['Structure of Atom', 'Some Basic Concepts of Chemistry'], ['Radial nodes', 'Orbitals in a subshell', 'Molarity'])],
  cuetPhysics: [...CUET_PHYSICS, ...within(PHYSICS, ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Electromagnetic Induction', 'Alternating Current',
    'Electromagnetic Waves', 'Ray Optics', 'Wave Optics', 'Dual Nature of Radiation', 'Atoms', 'Nuclei', 'Semiconductor Electronics'], ['Radioactive decay', 'Logic gates'])],
  cuetChemistry: [...CUET_CHEMISTRY, ...within(CHEMISTRY, ['Solutions', 'Electrochemistry', 'Chemical Kinetics', 'd- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes, Alcohols, Aldehydes and Amines',
    'Aldehydes, Ketones and Carboxylic Acids', 'Biomolecules'])],
  cuetMaths: within(MATHEMATICS, CUET_MATHS_CHAPTERS),
  cuetBiology: within([...BOTANY, ...ZOOLOGY], ['Sexual Reproduction in Flowering Plants', 'Human Reproduction', 'Reproductive Health', 'Principles of Inheritance and Variation', 'Molecular Basis of Inheritance', 'Evolution',
    'Human Health and Diseases', 'Microbes in Human Welfare', 'Biotechnology: Principles and Processes', 'Biotechnology and its Applications', 'Organisms and Populations', 'Ecosystem', 'Biodiversity and Conservation']),
};

// Number answers can always be filled up by buildMcq; other answers need three different wrong options.
const enoughOptions = (t) => typeof t.ans === 'number' || new Set([t.ans, ...t.wrong]).size > 3;

// Some table questions begin with a table entry, such as "wood pulp". NCERT-style symbols (mRNA, pH) stay as they are.
const sentenceCase = (s) => (/^[a-z][a-z,']* /.test(s) ? s[0].toUpperCase() + s.slice(1) : s);

/** `count` different questions from a pool. The pool is used again, with new numbers, only when it runs out. */
function draw(r, pool, count, seen) {
  const out = [];
  for (let round = 0; out.length < count && round < 40; round++) {
    for (const x of r.shuffle(pool)) {
      if (out.length === count) break;
      for (let tries = 0; tries < 12; tries++) { // new numbers if the question is a repeat or two options are equal
        const t = typeof x === 'function' ? x(r) : fromTable(r, x);
        t.content = sentenceCase(t.content);
        if (!seen.has(t.content) && enoughOptions(t)) { seen.add(t.content); out.push(t); break; }
      }
    }
  }
  if (out.length < count) throw new Error('Question pool is too small');
  return out;
}
const passages = (r, list, seen) => list.flatMap((p) => passageQuestions(p)).filter((t) => !seen.has(t.content) && seen.add(t.content));

/** The questions of each part, in order: [subject, templates]. */
const PARTS = {
  ndam: (r, seen) => [['mathematics', draw(r, POOLS.ndaMaths, 120, seen)]],
  // Order: Physics, Chemistry, then the subjects the database does not sort by name. Their positions run on (1 to 110).
  ndag: (r, seen) => [
    ['physics', draw(r, POOLS.ndaPhysics, 25, seen)],
    ['chemistry', draw(r, POOLS.ndaChemistry, 15, seen)],
    ['english', [...passages(r, r.shuffle(PASSAGES).slice(0, 2), seen), ...draw(r, SYNONYMS, 8, seen), ...draw(r, ANTONYMS, 8, seen), ...draw(r, IDIOMS, 5, seen),
      ...draw(r, ONE_WORD, 5, seen), ...draw(r, FILL_BLANKS, 5, seen), ...draw(r, SPOT_ERROR, 5, seen), ...draw(r, SENTENCE_ORDER, 4, seen)]],
    ['general_science', draw(r, GENERAL_SCIENCE, 10, seen)],
    ['history', draw(r, HISTORY, 20, seen)],
    ['geography', draw(r, GEOGRAPHY, 20, seen)],
    ['general_awareness', draw(r, AWARENESS, 10, seen)],
  ],
  cuet: (r, seen, no) => { const s = cuetSubject(no); return [[s, {
    english: () => [...passages(r, ['factual', 'narrative', 'literary'].map((k) => r.pick(PASSAGES.filter((p) => p.kind === k))), seen), ...draw(r, SYNONYMS, 9, seen), ...draw(r, ANTONYMS, 9, seen),
      ...draw(r, FILL_BLANKS, 9, seen), ...draw(r, SENTENCE_ORDER, 8, seen)],
    general_test: () => [...draw(r, NUMBERS, 16, seen), ...draw(r, REASONING, 14, seen), ...draw(r, [...HISTORY, ...GEOGRAPHY, ...AWARENESS], 10, seen), ...draw(r, GENERAL_SCIENCE, 10, seen)],
    physics: () => draw(r, POOLS.cuetPhysics, 50, seen),
    chemistry: () => draw(r, POOLS.cuetChemistry, 50, seen),
    mathematics: () => draw(r, POOLS.cuetMaths, 50, seen),
    biology: () => draw(r, POOLS.cuetBiology, 50, seen),
  }[s]()]]; },
};

const cache = new Map();
const SORTED_BY_NAME = ['physics', 'chemistry', 'mathematics']; // the subjects that the SQL functions sort by name

/** Make set `no` of an NDA or CUET series ('ndam', 'ndag' or 'cuet'). salt is the admin's secret paper key. */
export function generateExamSet(id, no, { salt = DEMO_SALT } = {}) {
  const s = SERIES[id];
  if (!PARTS[id] || !(no >= 1 && no <= s.count)) throw new Error('Unknown paper set');
  if (!salt) throw new Error('A paper key is required');
  const key = `${salt}|${id}|${no}`;
  if (cache.has(key)) return cache.get(key);
  const code = codeIn(s, no), r = rng(`${salt}|${id}|${no}`);
  const questions = [];
  let later = 0;
  for (const [subject, templates] of PARTS[id](r, new Set(), no)) {
    templates.forEach((t, i) => questions.push({ ...buildMcq(r, t, subject, SORTED_BY_NAME.includes(subject) ? i + 1 : ++later), marks_correct: s.plus, marks_incorrect: s.minus }));
  }
  questions.forEach((q, i) => { q.number = i + 1; q.paper_code = code; });
  const paper = { setNo: no, code, questions };
  cache.set(key, paper);
  return paper;
}
