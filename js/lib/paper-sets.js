// Makes a paper of any series from its code. This loads all the question generators,
// so only the admin pages and the demo backend use it.
import { generatePaper } from './papers.js';
import { generateNeetPaper } from './neet/papers.js';
import { generateExamSet } from './exam-sets.js';
import { seriesOf, numberIn } from './series.js';

/** The paper for a code such as JEE27-014, NEET27-003, NDA27-M001, NDA27-G001 or CUET27-041. */
export function paperByCode(code, options) {
  const s = seriesOf(code);
  if (!s) throw new Error('Unknown paper code');
  const no = numberIn(s, code);
  return s.id === 'jee' ? generatePaper(no, options) : s.id === 'neet' ? generateNeetPaper(no, options) : generateExamSet(s.id, no, options);
}
