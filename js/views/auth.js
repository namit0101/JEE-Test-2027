// Login, self-registration, forgot / reset password.
import { api, IS_DEMO } from '../api/index.js';
import { h, mount, field, formData, toast, errorText } from '../lib/dom.js';
import { t, getLang } from '../lib/i18n.js';
import { validateStudyProfile } from '../lib/study-profile.js';
import { studyFields } from './study-form.js';
import { BRAND } from '../lib/site-info.js';

function layout(root, card) {
  mount(root, h('div', { class: 'auth-wrap' },
    h('section', { class: 'auth-hero' },
      h('span', { class: 'pill' }, 'PHYSICS · CHEMISTRY · MATHEMATICS'),
      h('h1', {}, 'Practise JEE Main 2027 the way the ', h('u', {}, 'real exam'), ' runs.'),
      h('ul', {},
        h('li', {}, 'JEE Main: 75 questions · 300 marks · 180 minutes, one combined timer'),
        h('li', {}, '100 sets each for JEE Main, NEET and NDA, and 100 CUET papers, with answers and methods'),
        h('li', {}, 'Answers auto-save — leave and resume at the same question'),
        h('li', {}, 'Question palette: answered, not answered, marked for review'),
        h('li', {}, 'Instant summary after submission, detailed results and rank')),
      h('small', { style: { color: '#8fa3bd' } }, 'Pattern follows the established NTA JEE Main Paper 1 structure. Settings are configurable for any 2027 change.'),
      h('div', { class: 'auth-links' }, 'Made by a student, for students · ',
        h('a', { href: '#/about' }, 'About this site'), ' · ', h('a', { href: '#/contact' }, 'Contact us'))),
    h('section', { class: 'auth-panel' }, h('div', { class: 'auth-card' },
      h('a', { class: 'brand', href: '#/login' }, h('img', { src: 'assets/dtc-logo.png', alt: `${BRAND.name} logo` }),
        h('span', {}, BRAND.name, h('small', {}, `Examination Portal · ${BRAND.tagline}`))),
      card))));
}

export async function login(root) {
  const err = h('div', { class: 'form-error', hidden: true });
  const btn = h('button', { class: 'btn btn-primary btn-block btn-lg', type: 'submit' }, 'Sign in');
  const form = h('form', { novalidate: true },
    h('h1', {}, 'Sign in'),
    err,
    field('Email', h('input', { name: 'email', type: 'email', autocomplete: 'username', required: true })),
    field('Password', h('input', { name: 'password', type: 'password', autocomplete: 'current-password', required: true })),
    btn,
    h('div', { class: 'auth-switch' }, h('a', { href: '#/forgot' }, 'Forgot password?'), ' · New student? ', h('a', { href: '#/register' }, 'Create an account')));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { email, password } = formData(form);
    err.hidden = true; btn.disabled = true; btn.textContent = 'Signing in…';
    try {
      await api.auth.signIn(email.trim(), password);
      document.dispatchEvent(new Event('app:signed-in'));
    } catch (ex) {
      err.textContent = /invalid/i.test(errorText(ex)) ? 'Incorrect email or password.' : errorText(ex);
      err.hidden = false;
    } finally { btn.disabled = false; btn.textContent = 'Sign in'; }
  });

  const demo = IS_DEMO ? h('div', { class: 'demo-hint' },
    h('b', {}, 'Demo accounts '), '(this browser only):',
    h('div', {},
      demoBtn(form, 'Admin', 'admin@demo.local', 'Admin@2027'),
      demoBtn(form, 'Student', 'student1@demo.local', 'Student@2027'),
      demoBtn(form, 'Student (4 h)', 'student2@demo.local', 'Student@2027'))) : null;

  layout(root, h('div', {}, form, demo));
}

function demoBtn(form, label, email, pw) {
  return h('button', { class: 'btn btn-sm', type: 'button', onclick: () => {
    form.email.value = email; form.password.value = pw; form.requestSubmit();
  } }, label);
}

export async function register(root) {
  const lookups = await api.lookups.academic();
  const err = h('div', { class: 'form-error', hidden: true, role: 'alert' });
  const btn = h('button', { class: 'btn btn-accent btn-block btn-lg', type: 'submit' }, t('reg.submit'));
  const study = studyFields(lookups);
  const form = h('form', { novalidate: true },
    h('div', { class: 'lang-switch' }, h('a', { href: '#/language' }, t('lang.change'))),
    h('h1', {}, t('reg.title')),
    h('p', { class: 'muted' }, t('reg.sub')),
    err,
    h('fieldset', {}, h('legend', {}, t('reg.account')),
      field(t('reg.name'), h('input', { name: 'full_name', autocomplete: 'name', required: true, maxlength: 120 })),
      field(t('reg.email'), h('input', { name: 'email', type: 'email', autocomplete: 'email', required: true })),
      field(t('reg.mobile'), h('input', { name: 'phone', type: 'tel', autocomplete: 'tel', inputmode: 'tel', maxlength: 15, pattern: '[0-9+ ]{10,15}' }), t('reg.mobile_hint')),
      field(t('reg.password'), h('input', { name: 'password', type: 'password', autocomplete: 'new-password', required: true, minlength: 8 }), t('reg.password_hint')),
      field(t('reg.confirm'), h('input', { name: 'confirm', type: 'password', autocomplete: 'new-password', required: true }))),
    study.el,
    h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'agree' }), t('reg.agree')),
    btn,
    h('div', { class: 'auth-switch' }, t('reg.have_account'), ' ', h('a', { href: '#/login' }, t('reg.sign_in'))));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = formData(form);
    const sp = { preferred_language: getLang(), ...study.values() };
    const checked = validateStudyProfile(sp, lookups);
    const problem = !d.full_name.trim() ? 'err.name'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) ? 'err.email'
      : d.phone && !/^[0-9+ ]{10,15}$/.test(d.phone) ? 'err.mobile'
      : d.password.length < 8 ? 'err.password'
      : d.password !== d.confirm ? 'err.confirm'
      : !checked.ok ? `err.${checked.code}`
      : !d.agree ? 'err.agree' : null;
    if (problem) { err.textContent = t(problem); err.hidden = false; err.scrollIntoView?.({ block: 'center' }); return; }
    err.hidden = true; btn.disabled = true; btn.textContent = t('reg.submitting');
    try {
      const res = await api.auth.register({ email: d.email.trim(), password: d.password, full_name: d.full_name.trim(), phone: d.phone.trim(), ...checked.value });
      if (res.needsConfirmation) {
        layout(root, h('div', {}, h('h1', {}, t('reg.check_email')),
          h('p', {}, t('reg.check_email_text', { email: d.email.trim() })),
          h('a', { class: 'btn btn-primary', href: '#/login' }, t('reg.go_sign_in'))));
        return;
      }
      await api.auth.signIn(d.email.trim(), d.password);
      toast(t('reg.welcome'), 'ok');
      document.dispatchEvent(new Event('app:signed-in'));
    } catch (ex) {
      err.textContent = errorText(ex); err.hidden = false;
    } finally { btn.disabled = false; btn.textContent = t('reg.submit'); }
  });
  layout(root, form);
}

export async function forgot(root) {
  const msg = h('p', { class: 'muted' }, 'Enter your registered email. We will send a secure link to set a new password.');
  const btn = h('button', { class: 'btn btn-primary btn-block', type: 'submit' }, 'Send reset link');
  const form = h('form', {}, h('h1', {}, 'Forgot password'), msg,
    field('Email', h('input', { name: 'email', type: 'email', required: true, autocomplete: 'email' })), btn,
    h('div', { class: 'auth-switch' }, h('a', { href: '#/login' }, 'Back to sign in')));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    try { await api.auth.requestPasswordReset(form.email.value.trim()); } catch { /* same message either way */ }
    // Same message whether or not the email exists, so accounts cannot be discovered.
    msg.textContent = IS_DEMO ? 'Demo mode does not send emails. Ask the admin or reset the demo data.' : 'If an account exists for that email, a reset link is on its way.';
    btn.disabled = false;
  });
  layout(root, form);
}

export async function resetPassword(root) {
  const err = h('div', { class: 'form-error', hidden: true });
  const form = h('form', {}, h('h1', {}, 'Set a new password'), err,
    field('New password', h('input', { name: 'password', type: 'password', minlength: 8, required: true, autocomplete: 'new-password' })),
    field('Confirm password', h('input', { name: 'confirm', type: 'password', required: true, autocomplete: 'new-password' })),
    h('button', { class: 'btn btn-primary btn-block', type: 'submit' }, 'Save password'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = formData(form);
    if (d.password.length < 8 || d.password !== d.confirm) { err.textContent = 'Passwords must match and be at least 8 characters.'; err.hidden = false; return; }
    try {
      await api.auth.updatePassword(d.password);
      toast('Password updated. Please sign in.', 'ok');
      await api.auth.signOut();
      location.hash = '/login';
    } catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
  });
  layout(root, form);
}
