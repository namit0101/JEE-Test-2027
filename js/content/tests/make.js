// Topic tests are free self-practice. Their answers are in these public files ON PURPOSE:
// the student sees the answer right after submitting. Never put paid or ranked exam questions here.
// One question per line: question ~ correct answer ~ wrong ~ wrong ~ wrong ~ why.
// "# n" starts chapter n. The correct answer is written first; the app shuffles the options.
export const r = String.raw;
export function tests(text) {
  const out = {}; let no = 0;
  for (const line of text.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const head = /^# (\d+)$/.exec(line);
    if (head) { no = Number(head[1]); out[no] = []; continue; }
    const p = line.split(' ~ ');
    out[no].push({ q: p[0], options: p.slice(1, 5), correct: 0, why: p[5], parts: p.length });
  }
  return out;
}
