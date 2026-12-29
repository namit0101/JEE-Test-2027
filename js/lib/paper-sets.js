// Makes a paper of either series from its code. This loads both question generators,
// so only the admin pages and the demo backend use it.
import { generatePaper } from './papers.js';
import { generateNeetPaper } from './neet/papers.js';
import { seriesOf, numberIn } from './series.js';

/** The paper for a code such as JEE27-014 or NEET27-003. */
export function paperByCode(code, options) {
  const s = seriesOf(code);
  if (!s) throw new Error('Unknown paper code');
  return (s.id === 'neet' ? generateNeetPaper : generatePaper)(numberIn(s, code), options);
}
