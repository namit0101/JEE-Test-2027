// Payments & plans: plan prices, payment history, revenue, CSV export.
import { api, IS_DEMO } from '../../api/index.js';
import { h, mount, toast, errorText, badge, fmtDate, emptyState } from '../../lib/dom.js';
import { toCSV, downloadCSV } from '../../lib/csv.js';

const rupees = (p) => `₹${(p / 100).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export default async function payments(root) {
  const [plans, pays] = await Promise.all([api.admin.listPlans(), api.admin.listPayments()]);
  const paid = pays.filter((p) => p.status === 'paid');
  const revenue = paid.reduce((s, p) => s + p.amount_paise, 0);

  const planRows = plans.map((p) => {
    const name = h('input', { value: p.name });
    const price = h('input', { type: 'number', min: 1, step: 1, value: p.price_paise / 100, style: { width: '110px' } });
    const active = h('input', { type: 'checkbox', checked: p.is_active });
    return h('tr', {},
      h('td', {}, h('b', {}, p.code)), h('td', {}, name),
      h('td', {}, p.paper_credits === null ? 'Unlimited' : `${p.paper_credits} papers`),
      h('td', {}, '₹ ', price), h('td', {}, active),
      h('td', {}, h('button', { class: 'btn btn-sm btn-primary', onclick: async () => {
        const rs = Number(price.value);
        if (!(rs > 0)) { toast('Price must be more than 0', 'error'); return; }
        try { await api.admin.savePlan({ code: p.code, name: name.value.trim(), price_paise: Math.round(rs * 100), is_active: active.checked }); toast('Plan saved', 'ok'); }
        catch (e) { toast(errorText(e), 'error'); }
      } }, 'Save')));
  });

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Payments & Plans'),
      h('p', {}, IS_DEMO ? 'Demo mode: payments are simulated in the browser. No money moves.' : 'Payments are taken by Razorpay and verified on the server before credits are added.')),
      h('button', { class: 'btn', disabled: !pays.length, onclick: () => downloadCSV('payments.csv', toCSV(pays, [
        { key: (p) => new Date(p.created_at).toLocaleString('en-IN'), label: 'Date' }, { key: 'name', label: 'Student' }, { key: 'code', label: 'Student ID' },
        { key: 'email', label: 'Email' }, { key: 'plan_code', label: 'Plan' }, { key: (p) => p.amount_paise / 100, label: 'Amount (INR)' },
        { key: 'status', label: 'Status' }, { key: 'razorpay_order_id', label: 'Order ID' }, { key: 'razorpay_payment_id', label: 'Payment ID' }])) }, 'Export CSV')),
    h('div', { class: 'stats' },
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Revenue'), h('div', { class: 'value' }, rupees(revenue))),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Successful payments'), h('div', { class: 'value' }, paid.length)),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Failed / pending'), h('div', { class: 'value' }, pays.length - paid.length))),
    h('div', { class: 'card' }, h('h2', {}, 'Plans'),
      h('div', { class: 'table-wrap' }, h('table', {}, h('thead', {}, h('tr', {}, ['Code', 'Name', 'Includes', 'Price', 'Active', ''].map((t) => h('th', {}, t)))), h('tbody', {}, planRows)))),
    h('div', { class: 'card' }, h('h2', {}, 'Payment history'),
      pays.length ? h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Date', 'Student', 'Plan', 'Amount', 'Status', 'Payment ID'].map((t) => h('th', {}, t)))),
        h('tbody', {}, pays.map((p) => h('tr', {},
          h('td', {}, fmtDate(p.created_at)), h('td', {}, p.name || '—', h('div', { class: 'muted' }, p.code || p.email || '')),
          h('td', {}, p.plan_code), h('td', { class: 'num' }, rupees(p.amount_paise)),
          h('td', {}, p.status === 'paid' ? badge('Paid', 'ok') : p.status === 'failed' ? badge('Failed', 'bad') : badge('Pending', 'warn')),
          h('td', {}, p.razorpay_payment_id || '—')))))) : emptyState('No payments yet.')));
}
