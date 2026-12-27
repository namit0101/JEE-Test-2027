// Renders question text: plain text with line breaks + LaTeX via KaTeX
// ($...$ inline, $$...$$ display). Text is inserted as text nodes, then
// KaTeX auto-render turns math delimiters into formulas. No raw HTML.
import { h } from './dom.js';
import { api } from '../api/index.js';

export function rich(text, tag = 'div', cls = 'rich') {
  const el = h(tag, { class: cls });
  const lines = String(text ?? '').split(/\r?\n/);
  lines.forEach((line, i) => {
    if (i) el.append(document.createElement('br'));
    el.append(document.createTextNode(line));
  });
  renderMath(el);
  return el;
}

export function renderMath(el) {
  const run = () => window.renderMathInElement?.(el, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '\\[', right: '\\]', display: true },
      { left: '$', right: '$', display: false },
      { left: '\\(', right: '\\)', display: false },
    ],
    throwOnError: false,
    trust: false,
  });
  if (window.renderMathInElement) run();
  else window.addEventListener('load', run, { once: true });
}

/** Image from a stored reference (storage path or data URL), resolved lazily. */
export function questionImage(ref, alt = 'Question figure') {
  if (!ref) return null;
  const img = h('img', { class: 'q-image', alt, loading: 'lazy' });
  api.resolveImage(ref).then((url) => { if (url) img.src = url; }).catch(() => img.remove());
  return img;
}
