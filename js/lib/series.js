// The series of paper sets (JEE, NEET, NDA and CUET): codes, names and pattern. No questions here,
// so student pages can use it without loading the paper generators (js/lib/paper-sets.js).
export const SERIES = {
  jee: {
    id: 'jee', section: 'jee', prefix: 'JEE27-', label: 'JEE Main', title: 'JEE Main 2027', count: 100, home: '/student', papers: '/student/papers',
    questions: 75, marks: 300, minutes: 180, plus: 4, minus: -1, mcq: 20, numerical: 5, subjects: ['physics', 'chemistry', 'mathematics'],
    about: 'Physics, Chemistry and Mathematics (20 MCQ + 5 numerical each)',
  },
  neet: {
    id: 'neet', section: 'neet', prefix: 'NEET27-', label: 'NEET', title: 'NEET (UG) 2027', count: 100, home: '/student/neet', papers: '/student/papers/neet',
    questions: 180, marks: 720, minutes: 180, plus: 4, minus: -1, mcq: 45, numerical: 0, subjects: ['physics', 'chemistry', 'biology'],
    about: 'Physics (45), Chemistry (45) and Biology (90), all MCQ',
  },
  // One NDA set = Paper I (Mathematics) + Paper II (GAT) with the same number, taken separately as in the real exam.
  ndam: {
    id: 'ndam', section: 'nda', prefix: 'NDA27-M', label: 'NDA Maths', title: 'NDA & NA 2027', paper: 'Paper I Mathematics, ', count: 100, home: '/student/nda', papers: '/student/papers/ndam',
    questions: 120, marks: 300, minutes: 150, plus: 2.5, minus: -0.83, mcq: 120, numerical: 0, subjects: ['mathematics'],
    about: '120 Mathematics MCQs (Paper I of the NDA written exam)',
  },
  ndag: {
    id: 'ndag', section: 'nda', prefix: 'NDA27-G', label: 'NDA GAT', title: 'NDA & NA 2027', paper: 'Paper II General Ability Test, ', count: 100, home: '/student/nda', papers: '/student/papers/ndag',
    questions: 150, marks: 600, minutes: 150, plus: 4, minus: -1.33, mcq: 150, numerical: 0,
    subjects: ['physics', 'chemistry', 'english', 'general_science', 'history', 'geography', 'general_awareness'],
    about: 'English (50) and General Knowledge (100), all MCQ (Paper II of the NDA written exam)',
  },
  // Each CUET paper is one subject, as in the real exam. CUET_PLAN says which numbers belong to which subject.
  cuet: {
    id: 'cuet', section: 'cuet', prefix: 'CUET27-', label: 'CUET', title: 'CUET (UG) 2027', count: 100, home: '/student/cuet', papers: '/student/papers/cuet',
    questions: 50, marks: 250, minutes: 60, plus: 5, minus: -1, mcq: 50, numerical: 0,
    subjects: ['english', 'general_test', 'physics', 'chemistry', 'mathematics', 'biology'],
    about: '50 MCQs from one subject',
  },
};

/** CUET subjects and how many of the 100 papers each one has, in the order of the paper numbers. */
export const CUET_PLAN = [['english', 20], ['general_test', 20], ['physics', 15], ['chemistry', 15], ['mathematics', 15], ['biology', 15]];
export function cuetSubject(no) {
  let last = 0;
  for (const [subject, n] of CUET_PLAN) { last += n; if (no <= last) return subject; }
  return null;
}
const CUET_NAME = { english: 'English', general_test: 'General Aptitude Test', physics: 'Physics', chemistry: 'Chemistry', mathematics: 'Mathematics', biology: 'Biology' };

/** What a student sees as one exam. NDA has two series, the others have one. */
export const SECTIONS = {
  jee: { id: 'jee', label: 'JEE Main', title: 'JEE Main 2027', pill: 'JEE MAIN 2027 · PAPER 1', series: [SERIES.jee] },
  neet: { id: 'neet', label: 'NEET', title: 'NEET (UG) 2027', pill: 'NEET (UG) 2027 · 180 QUESTIONS', series: [SERIES.neet],
    note: 'This follows the last pattern published by NTA. The 2027 pattern is not published yet.' },
  nda: { id: 'nda', label: 'NDA', title: 'NDA & NA 2027', pill: 'NDA & NA 2027 · MATHS + GAT', series: [SERIES.ndam, SERIES.ndag], syllabus: '/syllabus/nda',
    note: 'The number of questions and the marks cut follow recent NDA papers, as reported by exam-preparation sites. We could not check them in the UPSC notice, so please read it yourself.' },
  cuet: { id: 'cuet', label: 'CUET', title: 'CUET (UG) 2027', pill: 'CUET (UG) 2027 · ONE SUBJECT, 50 QUESTIONS', series: [SERIES.cuet], syllabus: '/syllabus/cuet',
    note: 'This follows the CUET (UG) 2026 bulletin of NTA. The 2027 pattern is not published yet, and it may change.' },
};
export const sectionOf = (series) => SECTIONS[series.section];
export const sectionSubjects = (section) => [...new Set(section.series.flatMap((s) => s.subjects))];

export const codeIn = (s, n) => `${s.prefix}${String(n).padStart(3, '0')}`;

/** Set number of a code in this series, or null. */
export function numberIn(s, code) {
  const c = String(code || '').trim().toUpperCase();
  const n = c.startsWith(s.prefix) && /^\d{3}$/.test(c.slice(s.prefix.length)) ? Number(c.slice(s.prefix.length)) : 0;
  return n >= 1 && n <= s.count ? n : null;
}

/** The series of a paper code, or null. */
export const seriesOf = (code) => Object.values(SERIES).find((s) => numberIn(s, code)) || null;

/** The series an exam in a list belongs to. An exam made by the admin is sorted by its name; without a clue it counts as JEE. */
export function seriesOfExam(e) {
  const name = e.name || '';
  return seriesOf(e.paper_code) || (/\bneet\b/i.test(name) ? SERIES.neet : /\bcuet\b/i.test(name) ? SERIES.cuet
    : /\bnda\b/i.test(name) ? (/\b(gat|general ability)\b/i.test(name) ? SERIES.ndag : SERIES.ndam) : SERIES.jee);
}

/** Subjects of one paper: a CUET paper has one, the other papers have all subjects of their series. */
export const subjectsOfCode = (s, code) => (s.id === 'cuet' ? [cuetSubject(numberIn(s, code) || 1)] : s.subjects);

export const setName = (s, code) => `${s.title} — ${s.id === 'cuet' ? `${CUET_NAME[cuetSubject(numberIn(s, code))]}, ` : s.paper || ''}Paper Set ${code}`;
export const setDescription = (s) => `Full-length practice paper (${s.questions} questions, ${s.marks} marks).`;
/** Extra time, by the same rule for every exam: 20 minutes for each hour (180 becomes 240). */
export const compensatoryMinutes = (s) => Math.round((s.minutes * 4) / 3);

const PAPER_LINES = {
  jee: ['The paper has three subjects — Physics, Chemistry and Mathematics. Each has Section A (MCQs, one correct option) and Section B (numerical-value answers).'],
  neet: ['The paper has 180 multiple-choice questions: Physics 45, Chemistry 45 and Biology 90 (Botany first, then Zoology). Each has one correct option.', SECTIONS.neet.note],
  ndam: ['This is Paper I of the NDA written exam: 120 Mathematics questions, 300 marks. Each has one correct option.', SECTIONS.nda.note],
  ndag: ['This is Paper II of the NDA written exam: 150 questions, 600 marks. English has 50 questions. General Knowledge has 100: Physics 25, Chemistry 15, General Science 10, History and Polity 20, Geography 20, General Awareness 10.',
    'On screen Physics and Chemistry come first. You may start with any subject.',
    'The real paper asks about current events. These sets ask lasting general awareness questions instead, so read a newspaper as well.', SECTIONS.nda.note],
  cuet: ['The paper has 50 multiple-choice questions from one subject. Each has one correct option. All questions are compulsory.', SECTIONS.cuet.note],
};

/** Instructions shown before a paper of this series. */
export function setInstructions(s) {
  return [
    `Total duration: as shown on your dashboard (${s.minutes} minutes; ${compensatoryMinutes(s)} minutes for candidates entitled to compensatory time).`,
    ...PAPER_LINES[s.id],
    `Marking: +${s.plus} for a correct answer, −${-s.minus} for an incorrect answer, 0 for an unanswered question (unless the examination states otherwise).`,
    'One combined timer runs for the whole paper. You may move freely between subjects and questions.',
    'Your answers are saved automatically. If your connection drops or the page reloads, your answers and remaining time are restored.',
    'The examination is submitted automatically when the timer reaches zero.',
    'Questions marked "Answered & Marked for Review" WILL be evaluated.',
  ].join('\n');
}
