// Small dependency-free SVG charts in the DTC palette.
const NS = 'http://www.w3.org/2000/svg';
export const COLORS = { blue: '#1f5fa8', orange: '#e07b1f', ink: '#152238', green: '#2e9e5b', purple: '#6b3fa0', red: '#c0392b', grey: '#b7c2cf', soft: '#eef4fb' };
export const SUBJECT_COLOR = { physics: COLORS.blue, chemistry: COLORS.green, mathematics: COLORS.orange, biology: COLORS.purple,
  english: COLORS.orange, general_science: COLORS.purple, history: '#7a5c00', geography: '#0f766e', general_awareness: '#1d3a63', general_test: COLORS.blue };

function el(tag, attrs = {}, ...kids) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, v);
  for (const k of kids.flat()) if (k !== null && k !== undefined) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return e;
}

/** Donut chart. segments: [{ label, value, color }]. */
export function donut(segments, { size = 180, thickness = 26, center = '', sub = '' } = {}) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = (size - thickness) / 2, c = size / 2, circ = 2 * Math.PI * r;
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, width: size, height: size, role: 'img', 'aria-label': segments.map((s) => `${s.label}: ${s.value}`).join(', '), class: 'chart-donut' });
  svg.append(el('circle', { cx: c, cy: c, r, fill: 'none', stroke: COLORS.soft, 'stroke-width': thickness }));
  let offset = 0;
  if (total > 0) for (const s of segments) {
    if (!s.value) continue;
    const len = (s.value / total) * circ;
    svg.append(el('circle', { cx: c, cy: c, r, fill: 'none', stroke: s.color, 'stroke-width': thickness,
      'stroke-dasharray': `${Math.max(0, len - 2)} ${circ}`, 'stroke-dashoffset': -offset, transform: `rotate(-90 ${c} ${c})`, class: 'seg' },
      el('title', {}, `${s.label}: ${s.value}`)));
    offset += len;
  }
  svg.append(el('text', { x: c, y: c - 2, 'text-anchor': 'middle', class: 'donut-center' }, center));
  if (sub) svg.append(el('text', { x: c, y: c + 18, 'text-anchor': 'middle', class: 'donut-sub' }, sub));
  return svg;
}

export function legend(segments) {
  const ul = document.createElement('ul');
  ul.className = 'chart-legend';
  for (const s of segments) {
    const li = document.createElement('li');
    const dot = document.createElement('span'); dot.className = 'dot'; dot.style.background = s.color;
    li.append(dot, `${s.label} `, Object.assign(document.createElement('b'), { textContent: s.value }));
    ul.append(li);
  }
  return ul;
}

/** Line chart with area fill. points: [{ label, value }], values 0..max. */
export function lineChart(points, { width = 560, height = 220, max = 100, suffix = '%', color = COLORS.blue } = {}) {
  const pad = { l: 36, r: 14, t: 16, b: 34 };
  const w = width - pad.l - pad.r, hgt = height - pad.t - pad.b;
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart-line', role: 'img', 'aria-label': points.map((p) => `${p.label}: ${p.value}${suffix}`).join(', ') });
  const x = (i) => pad.l + (points.length === 1 ? w / 2 : (i / (points.length - 1)) * w);
  const y = (v) => pad.t + hgt - (Math.max(0, Math.min(max, v)) / max) * hgt;
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    svg.append(el('line', { x1: pad.l, x2: width - pad.r, y1: y(v), y2: y(v), class: 'grid' }), el('text', { x: pad.l - 6, y: y(v) + 4, 'text-anchor': 'end', class: 'axis' }, `${Math.round(v)}`));
  }
  if (!points.length) return svg;
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.value)}`).join(' ');
  const gid = `g${Math.random().toString(36).slice(2, 8)}`;
  svg.append(el('defs', {}, el('linearGradient', { id: gid, x1: 0, x2: 0, y1: 0, y2: 1 },
    el('stop', { offset: '0%', 'stop-color': color, 'stop-opacity': '.28' }), el('stop', { offset: '100%', 'stop-color': color, 'stop-opacity': '0' }))));
  svg.append(el('path', { d: `${d} L${x(points.length - 1)},${y(0)} L${x(0)},${y(0)} Z`, fill: `url(#${gid})` }));
  svg.append(el('path', { d, fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'draw' }));
  points.forEach((p, i) => {
    svg.append(el('circle', { cx: x(i), cy: y(p.value), r: 5, fill: '#fff', stroke: color, 'stroke-width': 2.5 }, el('title', {}, `${p.label}: ${p.value}${suffix}`)));
    svg.append(el('text', { x: x(i), y: height - 12, 'text-anchor': 'middle', class: 'axis' }, p.label));
  });
  return svg;
}

/** Vertical bars. items: [{ label, value, color? }]. */
export function columns(items, { width = 560, height = 220, color = COLORS.blue, max } = {}) {
  const pad = { l: 30, r: 10, t: 16, b: 34 };
  const w = width - pad.l - pad.r, hgt = height - pad.t - pad.b;
  const top = max ?? Math.max(1, ...items.map((i) => i.value));
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart-cols', role: 'img', 'aria-label': items.map((i) => `${i.label}: ${i.value}`).join(', ') });
  const bw = w / Math.max(1, items.length);
  svg.append(el('line', { x1: pad.l, x2: width - pad.r, y1: pad.t + hgt, y2: pad.t + hgt, class: 'grid' }));
  items.forEach((it, i) => {
    const bh = (it.value / top) * hgt;
    const bx = pad.l + i * bw + bw * 0.15;
    svg.append(el('rect', { x: bx, y: pad.t + hgt - bh, width: bw * 0.7, height: Math.max(0, bh), rx: 4, fill: it.color || color, class: 'bar-rect' }, el('title', {}, `${it.label}: ${it.value}`)));
    if (it.value) svg.append(el('text', { x: bx + bw * 0.35, y: pad.t + hgt - bh - 5, 'text-anchor': 'middle', class: 'val' }, it.value));
    svg.append(el('text', { x: bx + bw * 0.35, y: height - 12, 'text-anchor': 'middle', class: 'axis' }, it.label));
  });
  return svg;
}

/** Radial progress ring with a percentage in the middle. */
export function ring(pct, { size = 96, color = COLORS.orange, label = '' } = {}) {
  const t = 10, r = (size - t) / 2, c = size / 2, circ = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, pct || 0));
  return el('svg', { viewBox: `0 0 ${size} ${size}`, width: size, height: size, class: 'chart-ring', role: 'img', 'aria-label': `${label} ${v}%` },
    el('circle', { cx: c, cy: c, r, fill: 'none', stroke: 'rgba(255,255,255,.15)', 'stroke-width': t }),
    el('circle', { cx: c, cy: c, r, fill: 'none', stroke: color, 'stroke-width': t, 'stroke-linecap': 'round', 'stroke-dasharray': `${(v / 100) * circ} ${circ}`, transform: `rotate(-90 ${c} ${c})` }),
    el('text', { x: c, y: c + 6, 'text-anchor': 'middle', class: 'ring-val' }, `${Math.round(v)}%`));
}
