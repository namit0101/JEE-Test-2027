// Plans (₹100 for 5 papers, ₹500 unlimited), payment, and student profile.
import { api, IS_DEMO } from '../../api/index.js';
import { CONFIG } from '../../config.js';
import { h, mount, modal, toast, errorText, badge, fmtDate, emptyState, field } from '../../lib/dom.js';
import { UPI_ID, UPI_ENABLED, upiLink, qrSvg } from '../../lib/upi.js';

const rupees = (p) => `₹${(p / 100).toLocaleString('en-IN')}`;
const CARD_ENABLED = IS_DEMO || !!CONFIG.RAZORPAY_ENABLED;

function statusBadge(p) {
  if (p.status === 'paid') return badge('Paid', 'ok');
  if (p.status === 'failed') return badge('Failed', 'bad');
  if (p.status === 'rejected') return badge('Rejected', 'bad');
  if (p.status === 'pending') return badge('Awaiting approval', 'warn');
  return badge('Not completed', 'neutral');
}

export default async function plans(root, { navigate }) {
  const account = await api.student.account();
  const ent = account.entitlement;
  const pending = account.payments.filter((p) => p.status === 'pending');

  async function payUpi(plan, btn) {
    btn.disabled = true;
    try {
      const done = await upiCheckout(plan, account.profile);
      if (done) {
        toast('Payment submitted. Your credits will be added as soon as it is confirmed.', 'ok', 7000);
        plans(root, { navigate });
      }
    } finally { btn.disabled = false; }
  }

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
    pending.length ? h('div', { class: 'notice notice-warn' },
      h('b', {}, `${pending.length} UPI payment${pending.length > 1 ? 's' : ''} awaiting approval. `),
      'Your credits are added as soon as the payment is confirmed. You do not need to pay again.') : null,
    h('div', { class: 'plan-cards' }, account.plans.map((p) => {
      const main = p.paper_credits === null ? 'btn-accent' : 'btn-primary';
      const upiBtn = UPI_ENABLED ? h('button', { class: `btn btn-lg btn-block ${main}`, disabled: ent.unlimited },
        ent.unlimited ? 'Already unlimited' : `Pay ${rupees(p.price_paise)} by UPI`) : null;
      upiBtn?.addEventListener('click', () => payUpi(p, upiBtn));
      const btn = CARD_ENABLED && !ent.unlimited
        ? h('button', { class: `btn btn-block ${UPI_ENABLED ? '' : `btn-lg ${main}`}` }, IS_DEMO ? 'Card / net banking (demo)' : `Card / net banking ${rupees(p.price_paise)}`)
        : null;
      btn?.addEventListener('click', () => buy(p, btn));
      return h('div', { class: `plan ${p.paper_credits === null ? 'featured' : ''}` },
        p.paper_credits === null ? badge('Best value', 'warn') : null,
        h('h2', {}, p.name),
        h('div', { class: 'price' }, rupees(p.price_paise), h('small', {}, ' one-time')),
        h('ul', {},
          h('li', {}, p.paper_credits === null ? 'All 100 question paper sets' : `Any ${p.paper_credits} of the 100 question paper sets`),
          h('li', {}, 'Full JEE pattern: 75 questions, 300 marks, 180 min'),
          h('li', {}, 'Instant summary, result, rank and worked solutions'),
          h('li', {}, p.paper_credits === null ? `Works out to ${rupees(p.price_paise / 100)} per paper over 100 papers` : `${rupees(p.price_paise / p.paper_credits)} per paper`)),
        h('div', { class: 'plan-pay' }, upiBtn, btn));
    })),
    h('p', { class: 'muted', style: { marginTop: '14px' } },
      UPI_ENABLED ? `UPI: pay to ${UPI_ID} from any UPI app (GPay, PhonePe, Paytm, BHIM, bank app), then enter the UTR number. ` : '',
      IS_DEMO ? 'Demo mode: no money moves, and the admin approves UPI payments under Payments & Plans.'
        : CARD_ENABLED ? 'Card and net-banking payments are processed by Razorpay. We never see or store your card details.' : ''),
    h('h2', { style: { marginTop: '24px' } }, 'Payment history'),
    account.payments.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Date', 'Plan', 'Amount', 'Method', 'Status', 'Reference'].map((t) => h('th', {}, t)))),
      h('tbody', {}, account.payments.map((p) => h('tr', {}, h('td', {}, fmtDate(p.created_at)), h('td', {}, p.plan_code),
        h('td', { class: 'num' }, rupees(p.amount_paise)),
        h('td', {}, p.method === 'upi' ? 'UPI' : 'Card / net banking'),
        h('td', {}, statusBadge(p), p.review_note ? h('div', { class: 'muted' }, p.review_note) : null),
        h('td', {}, p.utr ? `UTR ${p.utr}` : p.razorpay_payment_id || '—')))))) : emptyState('No payments yet.'));
}

/** UPI pay window: QR / app link / UPI ID, then the UTR form. Resolves true once submitted. */
function upiCheckout(plan, profile) {
  return new Promise((resolve) => {
    let done = false;
    const note = `JEE27 ${plan.code} ${profile.student_code || ''}`.trim();
    const link = upiLink({ amountPaise: plan.price_paise, note });
    const qrBox = h('div', { class: 'upi-qr' }, h('span', { class: 'spinner' }));
    qrSvg(link).then((svg) => qrBox.replaceChildren(svg))
      .catch((e) => qrBox.replaceChildren(h('p', { class: 'muted' }, errorText(e))));

    const copyBtn = h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => {
      try { await navigator.clipboard.writeText(UPI_ID); copyBtn.textContent = 'Copied ✓'; }
      catch { toast('Copy failed — please type the UPI ID', 'error'); }
    } }, 'Copy');

    const err = h('div', { class: 'form-error', hidden: true });
    const utr = h('input', { name: 'utr', required: true, autocomplete: 'off', inputmode: 'numeric', maxlength: 35,
      placeholder: 'e.g. 412345678901', style: { fontFamily: 'Consolas, monospace', letterSpacing: '.06em' } });
    const submit = h('button', { class: 'btn btn-accent btn-block btn-lg', type: 'submit' }, 'I have paid — submit');
    const form = h('form', { class: 'upi-form' }, err,
      field('UTR / UPI reference number', utr, 'Find it in your UPI app under the payment details (usually 12 digits).'),
      submit);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      submit.disabled = true; err.hidden = true;
      try {
        await api.student.submitUpiPayment(plan.code, utr.value.replace(/\s+/g, ''));
        done = true; m.close(); resolve(true);
      } catch (ex) { err.textContent = errorText(ex); err.hidden = false; submit.disabled = false; }
    });

    const m = modal(`Pay ${rupees(plan.price_paise)} by UPI`, h('div', { class: 'upi-pay' },
      h('div', { class: 'upi-grid' },
        h('div', {}, qrBox, h('p', { class: 'muted center' }, 'Scan with any UPI app')),
        h('div', {},
          h('div', { class: 'upi-amount' }, rupees(plan.price_paise), h('small', {}, plan.name)),
          h('div', { class: 'upi-id' }, h('span', {}, 'UPI ID'), h('b', {}, UPI_ID), copyBtn),
          h('a', { class: 'btn btn-primary btn-block upi-app-btn', href: link }, 'Open UPI app (on phone)'),
          h('ol', { class: 'upi-steps' },
            h('li', {}, 'Pay exactly ', h('b', {}, rupees(plan.price_paise)), ' to the UPI ID above.'),
            h('li', {}, 'In the payment note, write ', h('b', {}, note), '.'),
            h('li', {}, 'Copy the UTR / reference number from the app and enter it below.')))),
      form,
      h('p', { class: 'muted' }, 'Credits are added after the payment is matched with the bank record — usually within a few hours. ' +
        'Never share your UPI PIN with anyone; we will never ask for it.')),
    { wide: true, onClose: () => { if (!done) { done = true; resolve(false); } } });
  });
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
        h('p', { class: 'muted' }, 'To change your name, ID or timing, contact the administrator.'),
        h('a', { class: 'btn btn-sm', href: '#/student/study' }, 'Study details (board, class, subjects, language)')),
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
