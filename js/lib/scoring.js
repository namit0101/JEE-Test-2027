// Scoring rules shared by the demo backend, admin exports and tests.
// The authoritative scoring in production runs inside PostgreSQL
// (supabase/migrations: _finalize_attempt) and follows the same rules.

export const SUBJECTS = ['physics', 'chemistry', 'mathematics'];
export const ALL_SUBJECTS = [...SUBJECTS, 'biology']; // JEE papers use the first three; NEET papers use Biology, not Mathematics
export const SUBJECT_LABEL = { physics: 'Physics', chemistry: 'Chemistry', mathematics: 'Mathematics', biology: 'Biology' };

/** Parse a numerical-answer string. Returns a finite number or null. */
export function parseNumeric(value) {
  if (value === null || value === undefined) return null;
  const s = String(value).trim();
  if (s === '' || !/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** True when the response holds an answer that will be evaluated. */
export function isAnswered(question, response) {
  if (!response) return false;
  if (question.qtype === 'mcq') return response.selected_option !== null && response.selected_option !== undefined;
  return parseNumeric(response.numeric_answer) !== null;
}

/**
 * Grade one response.
 * @returns {{ is_correct: boolean|null, marks: number }} is_correct is null when unanswered.
 */
export function gradeResponse(question, response) {
  const plus = Number(question.marks_correct ?? 4);
  const minus = Number(question.marks_incorrect ?? -1);
  if (!isAnswered(question, response)) return { is_correct: null, marks: 0 };
  let correct;
  if (question.qtype === 'mcq') {
    correct = Number(response.selected_option) === Number(question.correct_option);
  } else {
    const given = parseNumeric(response.numeric_answer);
    const tol = Math.abs(Number(question.tolerance ?? 0));
    // Small epsilon so 0.1 + 0.2 style float noise never flips a correct answer.
    correct = Math.abs(given - Number(question.correct_numeric)) <= tol + 1e-9;
  }
  return { is_correct: correct, marks: correct ? plus : minus };
}

/**
 * Score a whole attempt.
 * @param {Array} questions  paper questions incl. answer keys and `subject`
 * @param {Object} responses map question_id -> response
 */
export function scoreAttempt(questions, responses) {
  const total = { score: 0, max_score: 0, correct: 0, incorrect: 0, unanswered: 0, subject_scores: {} };
  for (const q of questions) {
    const sub = (total.subject_scores[q.subject] ??= { score: 0, max: 0, correct: 0, incorrect: 0, unanswered: 0 });
    const g = gradeResponse(q, responses[q.id]);
    const plus = Number(q.marks_correct ?? 4);
    total.max_score += plus; sub.max += plus;
    total.score += g.marks; sub.score += g.marks;
    if (g.is_correct === true) { total.correct++; sub.correct++; }
    else if (g.is_correct === false) { total.incorrect++; sub.incorrect++; }
    else { total.unanswered++; sub.unanswered++; }
  }
  return total;
}

export function percentage(score, max) {
  if (!max) return 0;
  return Math.round((score * 10000) / max) / 100;
}

/** Standard competition ranking (1, 2, 2, 4) by score, descending. Only submitted rows get a rank. */
export function rankResults(rows) {
  const submitted = rows.filter((r) => r.status === 'submitted').sort((a, b) => b.score - a.score);
  const rankOf = new Map();
  submitted.forEach((r, i) => {
    const prev = submitted[i - 1];
    rankOf.set(r, prev && prev.score === r.score ? rankOf.get(prev) : i + 1);
  });
  return rows
    .map((r) => ({ ...r, rank: rankOf.get(r) ?? null }))
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity));
}

/** NTA-style default pattern; admins can change every number per exam. */
export const DEFAULT_PATTERN = Object.freeze({
  duration_minutes: 180,
  compensatory_minutes: 240,
  mcq_per_subject: 20,
  numerical_per_subject: 5,
  marks_correct: 4,
  marks_incorrect: -1,
});
