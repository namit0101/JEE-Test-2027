// Plans (₹100 for 5 papers, ₹500 unlimited), payment, and student profile.
import { api, IS_DEMO } from '../../api/index.js';
import { h, mount, modal, toast, errorText, badge, fmtDate, emptyState, field } from '../../lib/dom.js';

const rupees = (p) => `₹${(p / 100).toLocaleString('en-IN')}`;

export default async function plans(root, { navigate }) {
  const account = await api.student.account();
  const ent = account.entitlement;

  async function buy(plan, btn) {
    btn.disabled = true;
    try {
      if (IS_DEMO) {
        const ok = await demoCheckout(plan);
        if (ok === null) return;
        await api.student.demoPay(plan.code, ok);
      } else {
        await api.student.buyPlan(plan.code);
      }
      toast(plan.paper_credits === null ? 'Unlimited plan activated!' : `${plan.paper_credits} paper credits added!`, 'ok', 5000);
      plans(root, { navigate });
    } catch (e) {
      toast(errorText(e), 'error', 6000);
    } finally { btn.disabled = false; }
  }

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Plans'), h('p', {}, 'Pay once. Your credits never expire.'))),
    h('div', { class: 'credit-box' }, h('div', { class: 'grow' },
      h('div', { class: 'big' }, ent.unlimited ? 'You have Unlimited papers' : `${ent.credits} paper credit${ent.credits === 1 ? '' : 's'} left`),
      h('small', { style: { color: '#c9d6e8' } }, 'A credit is used only the first time you start a paper. Resuming does not use another credit.'))),
    h('div', { class: 'plan-cards' }, account.plans.map((p) => {
      const btn = h('button', { class: `btn btn-lg btn-block ${p.paper_credits === null ? 'btn-accent' : 'btn-primary'}`, disabled: ent.unlimited }, ent.unlimited ? 'Already unlimited' : `Pay ${rupees(p.price_paise)}`);
      btn.addEventListener('click', () => buy(p, btn));
      return h('div', { class: `plan ${p.paper_credits === null ? 'featured' : ''}` },
        p.paper_credits === null ? badge('Best value', 'warn') : null,
        h('h2', {}, p.name),
        h('div', { class: 'price' }, rupees(p.price_paise), h('small', {}, ' one-time')),
        h('ul', {},
          h('li', {}, p.paper_credits === null ? 'All 100 question paper sets' : `Any ${p.paper_credits} of the 100 question paper sets`),
          h('li', {}, 'Full JEE pattern: 75 questions, 300 marks, 180 min'),
          h('li', {}, 'Instant summary, result, rank and worked solutions'),
          h('li', {}, p.paper_credits === null ? `Works out to ${rupees(p.price_paise / 100)} per paper over 100 papers` : `${rupees(p.price_paise / p.paper_credits)} per paper`)),
        btn);
    })),
    h('p', { class: 'muted', style: { marginTop: '14px' } }, IS_DEMO
      ? 'Demo mode: payment is simulated — no card is charged.'
      : 'Payments are processed securely by Razorpay (UPI, cards, net banking). We never see or store your card details.'),
    h('h2', { style: { marginTop: '24px' } }, 'Payment history'),
    account.payments.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Date', 'Plan', 'Amount', 'Status', 'Payment ID'].map((t) => h('th', {}, t)))),
      h('tbody', {}, account.payments.map((p) => h('tr', {}, h('td', {}, fmtDate(p.created_at)), h('td', {}, p.plan_code),
        h('td', { class: 'num' }, rupees(p.amount_paise)),
        h('td', {}, p.status === 'paid' ? badge('Paid', 'ok') : p.status === 'failed' ? badge('Failed', 'bad') : badge('Pending', 'warn')),
        h('td', {}, p.razorpay_payment_id || '—')))))) : emptyState('No payments yet.'));
}

/** Demo-only stand-in for Razorpay Checkout. Resolves true (success), false (failure) or null (closed). */
function demoCheckout(plan) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (v) => { if (!done) { done = true; m.close(); resolve(v); } };
    const m = modal('Demo payment', h('div', {},
      h('p', {}, h('b', {}, plan.name), ` — ${rupees(plan.price_paise)}`),
      h('p', { class: 'muted' }, 'This simulates the Razorpay window. No money moves and no card details are needed.'),
      h('div', { class: 'form-actions' },
        h('button', { class: 'btn', onclick: () => finish(false) }, 'Simulate failure'),
        h('button', { class: 'btn btn-accent', onclick: () => finish(true) }, 'Simulate successful payment'))),
    { onClose: () => { if (!done) { done = true; resolve(null); } } });
  });
}

export async function profile(root, { refreshProfile }) {
  const account = await api.student.account();
  const p = account.profile;
  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'My profile'))),
    h('div', { class: 'grid grid-2' },
      h('div', { class: 'card' }, h('h2', {}, 'Details'),
        h('dl', { class: 'kv' },
          h('dt', {}, 'Name'), h('dd', {}, p.full_name || '—'),
          h('dt', {}, 'Student ID'), h('dd', {}, p.student_code || '—'),
          h('dt', {}, 'Email'), h('dd', {}, p.email),
          h('dt', {}, 'Mobile'), h('dd', {}, p.phone || '—'),
          h('dt', {}, 'Exam timing'), h('dd', {}, p.compensatory_time ? '240 minutes (compensatory)' : '180 minutes'),
          h('dt', {}, 'Plan'), h('dd', {}, account.entitlement.unlimited ? 'Unlimited' : `${account.entitlement.credits} paper credit(s)`),
          h('dt', {}, 'Registered'), h('dd', {}, fmtDate(p.created_at))),
        h('p', { class: 'muted' }, 'To change your name, ID or timing, contact the administrator.')),
      h('div', { class: 'card' }, h('h2', {}, 'Change password'), passwordForm())));
  await refreshProfile();
}

function passwordForm() {
  const err = h('div', { class: 'form-error', hidden: true });
  const form = h('form', {}, err,
    field('New password', h('input', { name: 'pw', type: 'password', minlength: 8, autocomplete: 'new-password' })),
    field('Confirm new password', h('input', { name: 'pw2', type: 'password', autocomplete: 'new-password' })),
    h('button', { class: 'btn btn-primary', type: 'submit' }, 'Update password'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.pw.value.length < 8 || form.pw.value !== form.pw2.value) { err.textContent = 'Passwords must match and be at least 8 characters.'; err.hidden = false; return; }
    try { await api.auth.updatePassword(form.pw.value); err.hidden = true; form.reset(); toast('Password updated', 'ok'); }
    catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
  });
  return form;
}
