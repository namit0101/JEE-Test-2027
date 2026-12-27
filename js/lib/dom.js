// Tiny DOM helpers. Text is always inserted as text nodes (never raw HTML)
// so question content or names can never inject script.

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (v === true) el.setAttribute(k, '');
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v);
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function clear(el) { while (el.firstChild) el.firstChild.remove(); return el; }

export function mount(el, ...children) { clear(el); append(el, children); return el; }

// ---- Toasts ----------------------------------------------------------
export function toast(message, type = 'info', ms = 3500) {
  let host = document.getElementById('toasts');
  if (!host) { host = h('div', { id: 'toasts', 'aria-live': 'polite' }); document.body.append(host); }
  const t = h('div', { class: `toast toast-${type}`, role: type === 'error' ? 'alert' : 'status' }, message);
  host.append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, ms);
}

export function errorText(e) {
  return (e && (e.message || e.error_description || e.error)) || String(e);
}

// ---- Modal -----------------------------------------------------------
/** Opens a modal. Returns { close, el }. `content` is a Node. */
export function modal(title, content, { wide = false, onClose } = {}) {
  const prevFocus = document.activeElement;
  const close = () => { backdrop.remove(); document.removeEventListener('keydown', onKey); onClose?.(); prevFocus?.focus?.(); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  const box = h('div', { class: `modal ${wide ? 'modal-wide' : ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
    h('div', { class: 'modal-head' }, h('h2', {}, title),
      h('button', { class: 'btn-icon', 'aria-label': 'Close', onclick: close }, '×')),
    h('div', { class: 'modal-body' }, content));
  const backdrop = h('div', { class: 'modal-backdrop', onmousedown: (e) => { if (e.target === backdrop) close(); } }, box);
  document.body.append(backdrop);
  document.addEventListener('keydown', onKey);
  setTimeout(() => box.querySelector('input,select,textarea,button:not(.btn-icon)')?.focus(), 0);
  return { close, el: box };
}

/** Promise<boolean> confirmation dialog. */
export function confirmDialog(title, message, { okText = 'Confirm', danger = false, extra } = {}) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (v) => { if (!done) { done = true; m.close(); resolve(v); } };
    const body = h('div', {},
      h('p', {}, message),
      extra || null,
      h('div', { class: 'form-actions' },
        h('button', { class: 'btn', onclick: () => finish(false) }, 'Cancel'),
        h('button', { class: `btn ${danger ? 'btn-danger' : 'btn-primary'}`, onclick: () => finish(true) }, okText)));
    const m = modal(title, body, { onClose: () => { if (!done) { done = true; resolve(false); } } });
  });
}

// ---- Forms -----------------------------------------------------------
export function field(label, input, hint) {
  const id = input.id || `f-${Math.random().toString(36).slice(2, 9)}`;
  input.id = id;
  return h('div', { class: 'field' }, h('label', { for: id }, label), input, hint ? h('small', { class: 'hint' }, hint) : null);
}

export function select(options, value, attrs = {}) {
  return h('select', attrs, options.map(([v, label]) =>
    h('option', { value: v, selected: String(v) === String(value) }, label)));
}

/** Read named inputs inside a form into an object. Checkboxes -> boolean. */
export function formData(form) {
  const out = {};
  for (const el of form.querySelectorAll('[name]')) {
    if (el.type === 'checkbox') out[el.name] = el.checked;
    else if (el.type === 'file') continue;
    else out[el.name] = el.value;
  }
  return out;
}

// ---- Formatting ------------------------------------------------------
export function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

/** ISO -> value for <input type="datetime-local"> in local time. */
export function toLocalInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function fromLocalInput(v) { return v ? new Date(v).toISOString() : null; }

export function badge(text, kind = 'neutral') { return h('span', { class: `badge badge-${kind}` }, text); }

export function loading(text = 'Loading…') { return h('div', { class: 'loading' }, h('span', { class: 'spinner' }), text); }

export function emptyState(text) { return h('div', { class: 'empty' }, text); }
