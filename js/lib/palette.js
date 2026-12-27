// Question-palette status logic for the CBT interface.
import { isAnswered } from './scoring.js';

export const STATUS = Object.freeze({
  NOT_VISITED: 'not-visited',
  NOT_ANSWERED: 'not-answered',
  ANSWERED: 'answered',
  MARKED: 'marked',
  ANSWERED_MARKED: 'answered-marked',
});

export const STATUS_LABEL = {
  [STATUS.NOT_VISITED]: 'Not Visited',
  [STATUS.NOT_ANSWERED]: 'Not Answered',
  [STATUS.ANSWERED]: 'Answered',
  [STATUS.MARKED]: 'Marked for Review',
  [STATUS.ANSWERED_MARKED]: 'Answered & Marked for Review (will be evaluated)',
};

export function statusOf(question, response) {
  if (!response || !response.visited) return STATUS.NOT_VISITED;
  const answered = isAnswered(question, response);
  if (response.marked) return answered ? STATUS.ANSWERED_MARKED : STATUS.MARKED;
  return answered ? STATUS.ANSWERED : STATUS.NOT_ANSWERED;
}

export function countStatuses(questions, responses) {
  const counts = Object.fromEntries(Object.values(STATUS).map((s) => [s, 0]));
  for (const q of questions) counts[statusOf(q, responses[q.id])]++;
  return counts;
}
