// Turns the note files into objects. Format, one paragraph per line:
//   # 3            chapter number
//   ## Heading     a part of the chapter
//   Ex: ...        a worked or everyday example for that part
//   Pic: ...       a diagram described in words
// $...$ is a formula. The notes are drafts written with AI help; a teacher has not checked them yet.
export function notes(text) {
  const out = {};
  let parts = null, part = null;
  for (const line of text.split('\n').map((x) => x.trim()).filter(Boolean)) {
    if (/^# \d+$/.test(line)) { parts = out[line.slice(2)] = []; part = null; }
    else if (line.startsWith('## ')) { part = { title: line.slice(3), text: [], examples: [], pictures: [] }; parts.push(part); }
    else if (line.startsWith('Ex: ')) part.examples.push(line.slice(4));
    else if (line.startsWith('Pic: ')) part.pictures.push(line.slice(5));
    else part.text.push(line);
  }
  return out;
}
