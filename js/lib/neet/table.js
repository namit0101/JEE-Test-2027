// Fact tables for the NEET papers. One table gives four kinds of question:
// forward ("… is:"), reverse, "match the lists" and "which pair is NOT correct".
// The answer always comes from the table row, so the key and the explanation cannot disagree.
export const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

/**
 * tbl(chapter, topic, forward, reverse, rows). {} in a stem is replaced by the item or the answer.
 * rows: one "item ~ answer" per line. Several items may share an answer; then the
 * reverse and match questions are not made, because they would have two correct options.
 */
export function tbl(chapter, topic, forward, reverse, rows) {
  const list = lines(rows).map((l) => l.split(' ~ ').map((x) => x.trim()));
  const answers = new Set(list.map((x) => x[1]));
  if (list.some((x) => x.length !== 2 || !x[0] || !x[1])) throw new Error(`Bad row in table: ${topic}`);
  if (new Set(list.map((x) => x[0])).size !== list.length) throw new Error(`Repeated item in table: ${topic}`);
  if (answers.size < 4) throw new Error(`Table needs 4 different answers: ${topic}`);
  return { chapter, topic, forward, reverse, rows: list, unique: answers.size === list.length };
}

const LETTERS = 'ABCD', ROMAN = ['I', 'II', 'III', 'IV'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** One question from a table, in the shape the paper builder uses. */
export function fromTable(r, t) {
  const kinds = ['forward', 'forward', 'odd'];
  if (t.unique) kinds.push('match', 'match');
  if (t.unique && t.reverse) kinds.push('reverse', 'reverse');
  const kind = r.pick(kinds);
  const base = { chapter: t.chapter, topic: t.topic };
  const rows = r.shuffle(t.rows);
  const [item, ans] = rows[0];
  const others = [...new Set(t.rows.map((x) => x[1]).filter((a) => a !== ans))];

  if (kind === 'forward') return { ...base, difficulty: 'easy', content: t.forward.replace('{}', () => item), ans: cap(ans), wrong: others.map(cap),
    solution: `${cap(item)}: ${ans}. Compare: ${rows.slice(1, 4).map(([a, b]) => `${a}: ${b}`).join('; ')}.` };

  if (kind === 'reverse') return { ...base, difficulty: 'medium', content: t.reverse.replace('{}', () => ans), ans: cap(item), wrong: rows.slice(1).map((x) => cap(x[0])),
    solution: `${cap(item)}: ${ans}. Compare: ${rows.slice(1, 4).map(([a, b]) => `${a}: ${b}`).join('; ')}.` };

  if (kind === 'odd') {
    const bad = r.pick(others);
    const good = rows.slice(1, 4);
    return { ...base, difficulty: 'medium', content: `${t.topic}: which of the following pairs is NOT correctly matched?`,
      ans: `${cap(item)} — ${bad}`, wrong: good.map(([a, b]) => `${cap(a)} — ${b}`),
      solution: `${cap(item)} goes with "${ans}", not "${bad}". The other three pairs are correct.` };
  }

  const four = rows.slice(0, 4);
  const order = r.shuffle([0, 1, 2, 3]); // order[k] = the List I row shown at place k of List II
  const code = (perm) => perm.map((p, i) => `${LETTERS[i]}-${ROMAN[p]}`).join(', ');
  const right = four.map((_, i) => order.indexOf(i));
  const wrong = new Set();
  while (wrong.size < 3) { const c = code(r.shuffle([0, 1, 2, 3])); if (c !== code(right)) wrong.add(c); }
  return { ...base, difficulty: 'hard',
    content: [`${t.topic}: match List I with List II.`, 'List I', ...four.map((x, i) => `${LETTERS[i]}. ${cap(x[0])}`),
      'List II', ...order.map((k, i) => `${ROMAN[i]}. ${cap(four[k][1])}`), 'Choose the correct answer:'].join('\n'),
    ans: code(right), wrong: [...wrong], solution: `${four.map(([a, b]) => `${cap(a)}: ${b}`).join('; ')}. So the answer is ${code(right)}.` };
}
