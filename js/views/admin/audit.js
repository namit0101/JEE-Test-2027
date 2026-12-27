// Audit log of administrative actions (read-only).
import { api } from '../../api/index.js';
import { h, mount, fmtDate, badge, emptyState, modal } from '../../lib/dom.js';
import { toCSV, downloadCSV } from '../../lib/csv.js';

export default async function audit(root) {
  const rows = await api.admin.auditLog(500);
  let q = '';
  const list = h('div');
  const kind = (a) => (/delete|disable/.test(a) ? 'bad' : /insert|create|paid|enable/.test(a) ? 'ok' : 'blue');
  function draw() {
    const shown = rows.filter((r) => !q || `${r.actor_email} ${r.action} ${r.entity} ${r.entity_id}`.toLowerCase().includes(q));
    mount(list, shown.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['When', 'Who', 'Action', 'Entity', 'Record', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, shown.map((r) => h('tr', {},
        h('td', {}, fmtDate(r.created_at)), h('td', {}, r.actor_email || '(system)'),
        h('td', {}, badge(r.action, kind(r.action))), h('td', {}, r.entity), h('td', {}, h('small', {}, r.entity_id || '')),
        h('td', {}, r.details ? h('button', { class: 'btn btn-sm', onclick: () => modal('Details', h('pre', { style: { whiteSpace: 'pre-wrap', fontSize: '.8rem' } }, JSON.stringify(r.details, null, 2)), { wide: true }) }, 'Details') : null)))))) : emptyState('No audit entries.'));
  }
  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Audit Log'), h('p', {}, 'Every change to questions, examinations, assignments, students, credits and payments is recorded here. Entries cannot be edited.')),
      h('button', { class: 'btn', onclick: () => downloadCSV('audit-log.csv', toCSV(rows, ['created_at', 'actor_email', 'action', 'entity', 'entity_id', { key: (r) => JSON.stringify(r.details ?? ''), label: 'details' }])) }, 'Export CSV')),
    h('div', { class: 'filters' }, h('input', { type: 'search', placeholder: 'Filter…', oninput: (e) => { q = e.target.value.toLowerCase(); draw(); } })),
    list);
  draw();
}
