// The two series of paper sets (JEE and NEET): codes, names and pattern. No questions here,
// so student pages can use it without loading the paper generators (js/lib/paper-sets.js).
export const SERIES = {
  jee: {
    id: 'jee', prefix: 'JEE27-', label: 'JEE Main', title: 'JEE Main 2027', count: 100, home: '/student', papers: '/student/papers',
    questions: 75, marks: 300, minutes: 180, mcq: 20, numerical: 5, subjects: ['physics', 'chemistry', 'mathematics'],
    about: 'Physics, Chemistry and Mathematics (20 MCQ + 5 numerical each)',
  },
  neet: {
    id: 'neet', prefix: 'NEET27-', label: 'NEET', title: 'NEET (UG) 2027', count: 100, home: '/student/neet', papers: '/student/papers/neet',
    questions: 180, marks: 720, minutes: 180, mcq: 45, numerical: 0, subjects: ['physics', 'chemistry', 'biology'],
    about: 'Physics (45), Chemistry (45) and Biology (90), all MCQ',
  },
};
export const codeIn = (s, n) => `${s.prefix}${String(n).padStart(3, '0')}`;

/** Set number of a code in this series, or null. */
export function numberIn(s, code) {
  const c = String(code || '').trim().toUpperCase();
  const n = c.startsWith(s.prefix) && /^\d{3}$/.test(c.slice(s.prefix.length)) ? Number(c.slice(s.prefix.length)) : 0;
  return n >= 1 && n <= s.count ? n : null;
}

/** The series of a paper code, or null. */
export const seriesOf = (code) => Object.values(SERIES).find((s) => numberIn(s, code)) || null;

/** The series an exam in a list belongs to. An exam made by the admin counts as NEET when its name says so. */
export const seriesOfExam = (e) => seriesOf(e.paper_code) || (/\bneet\b/i.test(e.name || '') ? SERIES.neet : SERIES.jee);

export const setName = (s, code) => `${s.title} — Paper Set ${code}`;
export const setDescription = (s) => `Full-length practice paper (${s.questions} questions, ${s.marks} marks).`;

/** Instructions shown before a paper of this series. */
export function setInstructions(s) {
  return [
    'Total duration: as shown on your dashboard (180 minutes; 240 minutes for candidates entitled to compensatory time).',
    ...(s.id === 'neet' ? [
      'The paper has 180 multiple-choice questions: Physics 45, Chemistry 45 and Biology 90 (Botany first, then Zoology). Each has one correct option.',
      'This follows the last pattern published by NTA. The 2027 pattern is not published yet.',
    ] : ['The paper has three subjects — Physics, Chemistry and Mathematics. Each has Section A (MCQs, one correct option) and Section B (numerical-value answers).']),
    'Marking: +4 for a correct answer, −1 for an incorrect answer, 0 for an unanswered question (unless the examination states otherwise).',
    'One combined timer runs for the whole paper. You may move freely between subjects and questions.',
    'Your answers are saved automatically. If your connection drops or the page reloads, your answers and remaining time are restored.',
    'The examination is submitted automatically when the timer reaches zero.',
    'Questions marked "Answered & Marked for Review" WILL be evaluated.',
  ].join('\n');
}
