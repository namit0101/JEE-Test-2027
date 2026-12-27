// Payments & plans: UPI approvals, plan prices, payment history, revenue, CSV export.
import { api, IS_DEMO } from '../../api/index.js';
import { h, mount, toast, errorText, badge, fmtDate, emptyState, confirmDialog, field } from '../../lib/dom.js';
import { toCSV, downloadCSV } from '../../lib/csv.js';
import { UPI_ID, UPI_ENABLED } from '../../lib/upi.js';

const rupees = (p) => `₹${(p / 100).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

function statusBadge(p) {
  if (p.status === 'paid') return badge('Paid', 'ok');
  if (p.status === 'failed') return badge('Failed', 'bad');
  if (p.status === 'rejected') return badge('Rejected', 'bad');
  if (p.status === 'pending') return badge('Awaiting approval', 'warn');
  return badge('Not completed', 'neutral');
}

export default async function payments(root) {
  const [plans, pays] = await Promise.all([api.admin.listPlans(), api.admin.listPayments()]);
  const paid = pays.filter((p) => p.status === 'paid');
  const pendingUpi = pays.filter((p) => p.method === 'upi' && p.status === 'pending')
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
  const revenue = paid.reduce((s, p) => s + p.amount_paise, 0);

  async function review(p, approve) {
    const note = h('input', { placeholder: approve ? 'Optional note' : 'Reason shown to the student, e.g. UTR not found in bank statement' });
    const ok = await confirmDialog(
      approve ? 'Approve this UPI payment?' : 'Reject this UPI payment?',
      approve
        ? `Approve only after you can see ${rupees(p.amount_paise)} with UTR ${p.utr} in your bank or UPI app. ${p.name || p.email} will get the ${p.plan_code} plan.`
        : `${p.name || p.email} will see this payment as rejected and will get no credits.`,
      { okText: approve ? 'Approve and add credits' : 'Reject payment', danger: !approve, extra: field('Note', note) });
    if (!ok) return;
    try {
      await api.admin.reviewUpiPayment(p.id, approve, note.value.trim());
      toast(approve ? 'Approved — credits added to the student' : 'Payment rejected', 'ok');
      payments(root);
    } catch (e) { toast(errorText(e), 'error'); }
  }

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
      h('p', {}, UPI_ENABLED ? `UPI payments go to ${UPI_ID}. Check each one in your bank / UPI app, then approve it here. ` : '',
        IS_DEMO ? 'Demo mode: no money moves.' : '')),
      h('button', { class: 'btn', disabled: !pays.length, onclick: () => downloadCSV('payments.csv', toCSV(pays, [
        { key: (p) => new Date(p.created_at).toLocaleString('en-IN'), label: 'Date' }, { key: 'name', label: 'Student' }, { key: 'code', label: 'Student ID' },
        { key: 'email', label: 'Email' }, { key: 'plan_code', label: 'Plan' }, { key: (p) => p.amount_paise / 100, label: 'Amount (INR)' },
        { key: (p) => (p.method === 'upi' ? 'UPI' : 'Razorpay'), label: 'Method' }, { key: 'status', label: 'Status' },
        { key: 'utr', label: 'UTR' }, { key: 'review_note', label: 'Note' },
        { key: 'razorpay_order_id', label: 'Order ID' }, { key: 'razorpay_payment_id', label: 'Payment ID' }])) }, 'Export CSV')),
    h('div', { class: 'stats' },
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Revenue'), h('div', { class: 'value' }, rupees(revenue))),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Successful payments'), h('div', { class: 'value' }, paid.length)),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'UPI awaiting approval'), h('div', { class: 'value' }, pendingUpi.length)),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Failed / rejected'), h('div', { class: 'value' }, pays.filter((p) => ['failed', 'rejected'].includes(p.status)).length))),
    h('div', { class: 'card' }, h('h2', {}, `UPI payments awaiting approval (${pendingUpi.length})`),
      h('p', { class: 'muted' }, 'Match the amount and UTR with the credit in your bank or UPI app before approving. Each UTR can be used only once.'),
      pendingUpi.length ? h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Submitted', 'Student', 'Plan', 'Amount', 'UTR', ''].map((t) => h('th', {}, t)))),
        h('tbody', {}, pendingUpi.map((p) => h('tr', {},
          h('td', {}, fmtDate(p.created_at)), h('td', {}, p.name || '—', h('div', { class: 'muted' }, p.code || p.email || '')),
          h('td', {}, p.plan_code), h('td', { class: 'num' }, h('b', {}, rupees(p.amount_paise))),
          h('td', {}, h('code', {}, p.utr)),
          h('td', { class: 'row-actions' },
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => review(p, true) }, 'Approve'),
            h('button', { class: 'btn btn-sm btn-danger', onclick: () => review(p, false) }, 'Reject'))))))) : emptyState('Nothing waiting. New UPI payments will appear here.')),
    h('div', { class: 'card' }, h('h2', {}, 'Plans'),
      h('div', { class: 'table-wrap' }, h('table', {}, h('thead', {}, h('tr', {}, ['Code', 'Name', 'Includes', 'Price', 'Active', ''].map((t) => h('th', {}, t)))), h('tbody', {}, planRows)))),
    h('div', { class: 'card' }, h('h2', {}, 'Payment history'),
      pays.length ? h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Date', 'Student', 'Plan', 'Amount', 'Method', 'Status', 'Reference'].map((t) => h('th', {}, t)))),
        h('tbody', {}, pays.map((p) => h('tr', {},
          h('td', {}, fmtDate(p.created_at)), h('td', {}, p.name || '—', h('div', { class: 'muted' }, p.code || p.email || '')),
          h('td', {}, p.plan_code), h('td', { class: 'num' }, rupees(p.amount_paise)),
          h('td', {}, p.method === 'upi' ? 'UPI' : 'Razorpay'),
          h('td', {}, statusBadge(p), p.review_note ? h('div', { class: 'muted' }, p.review_note) : null),
          h('td', {}, p.utr ? `UTR ${p.utr}` : p.razorpay_payment_id || '—')))))) : emptyState('No payments yet.')));
}
