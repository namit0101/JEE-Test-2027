// Student management: create, edit, disable/enable, password reset, credits, performance.
import { api, IS_DEMO } from '../../api/index.js';
import { h, mount, modal, field, toast, errorText, confirmDialog, badge, fmtDate, emptyState } from '../../lib/dom.js';
import { percentage, SUBJECTS, ALL_SUBJECTS, SUBJECT_LABEL } from '../../lib/scoring.js';

export default async function students(root) {
  let rows = [], ents = new Map();
  const list = h('div');
  let q = '';

  async function reload() {
    const [s, e] = await Promise.all([api.admin.listStudents(), api.admin.entitlements()]);
    rows = s; ents = new Map(e.map((x) => [x.student_id, x])); draw();
  }

  function draw() {
    const shown = rows.filter((s) => !q || `${s.full_name} ${s.email} ${s.student_code} ${s.phone || ''}`.toLowerCase().includes(q));
    mount(list, shown.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Name', 'Student ID', 'Email', 'Phone', 'Plan / credits', 'Time', 'Status', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, shown.map((s) => {
        const ent = ents.get(s.id) || { credits: 0, unlimited: false };
        return h('tr', {},
          h('td', {}, h('b', {}, s.full_name || '—')), h('td', {}, s.student_code || '—'), h('td', {}, s.email), h('td', {}, s.phone || '—'),
          h('td', {}, ent.unlimited ? badge('Unlimited', 'warn') : `${ent.credits} paper(s)`),
          h('td', {}, s.compensatory_time ? badge('240 min', 'blue') : '180 min'),
          h('td', {}, s.is_disabled ? badge('Disabled', 'bad') : badge('Active', 'ok')),
          h('td', {}, h('div', { class: 'row-actions' },
            h('button', { class: 'btn btn-sm', onclick: () => performance(s) }, 'Performance'),
            h('button', { class: 'btn btn-sm', onclick: () => editor(s) }, 'Edit'),
            h('button', { class: 'btn btn-sm', onclick: () => credits(s, ent) }, 'Credits'),
            h('button', { class: 'btn btn-sm', onclick: () => reset(s) }, 'Reset password'),
            h('button', { class: `btn btn-sm ${s.is_disabled ? '' : 'btn-danger'}`, onclick: () => toggle(s) }, s.is_disabled ? 'Enable' : 'Disable'))));
      })))) : emptyState('No students found.'));
  }

  async function toggle(s) {
    const disable = !s.is_disabled;
    if (!(await confirmDialog(disable ? 'Disable account' : 'Enable account',
      disable ? `${s.full_name} will be signed out and blocked from signing in or taking examinations.` : `${s.full_name} will be able to sign in again.`,
      { okText: disable ? 'Disable' : 'Enable', danger: disable }))) return;
    try { await api.admin.setStudentDisabled(s.id, disable); toast(disable ? 'Account disabled' : 'Account enabled', 'ok'); reload(); }
    catch (e) { toast(errorText(e), 'error'); }
  }

  async function reset(s) {
    if (!(await confirmDialog('Reset password', `Send a secure password-reset link to ${s.email}? The student chooses the new password; you never see it.`, { okText: 'Send link' }))) return;
    try { await api.admin.resetStudentPassword(s.id); toast(IS_DEMO ? 'Demo mode: reset recorded (no email is sent).' : 'Reset link sent', 'ok'); }
    catch (e) { toast(errorText(e), 'error'); }
  }

  function credits(s, ent) {
    const err = h('div', { class: 'form-error', hidden: true });
    const form = h('form', {}, err,
      h('p', { class: 'muted' }, 'Use this for offline payments or scholarships. Online payments update credits automatically.'),
      field('Paper credits', h('input', { name: 'credits', type: 'number', min: 0, value: ent.credits })),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'unlimited', checked: ent.unlimited }), 'Unlimited plan'),
      h('div', { class: 'form-actions' }, h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Cancel'), h('button', { class: 'btn btn-primary', type: 'submit' }, 'Save')));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const n = parseInt(form.credits.value, 10);
      if (!(n >= 0)) { err.textContent = 'Credits must be 0 or more.'; err.hidden = false; return; }
      try { await api.admin.setEntitlement(s.id, n, form.unlimited.checked); toast('Credits updated', 'ok'); m.close(); reload(); }
      catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
    });
    const m = modal(`Credits — ${s.full_name}`, form);
  }

  function editor(s) {
    const isNew = !s;
    s = s || { full_name: '', email: '', student_code: '', phone: '', date_of_birth: '', compensatory_time: false };
    const err = h('div', { class: 'form-error', hidden: true });
    const form = h('form', { novalidate: true }, err,
      h('div', { class: 'form-grid' },
        field('Full name', h('input', { name: 'full_name', value: s.full_name, required: true })),
        field('Student ID', h('input', { name: 'student_code', value: s.student_code || '', placeholder: 'Leave blank to auto-generate' })),
        isNew ? field('Email', h('input', { name: 'email', type: 'email', required: true })) : field('Email', h('input', { value: s.email, disabled: true })),
        field('Phone', h('input', { name: 'phone', value: s.phone || '' })),
        field('Date of birth', h('input', { name: 'date_of_birth', type: 'date', value: s.date_of_birth || '' })),
        isNew ? field('Initial password', h('input', { name: 'password', type: 'text', minlength: 8, autocomplete: 'new-password' }), 'At least 8 characters. Ask the student to change it after first sign-in.') : h('div')),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'compensatory_time', checked: !!s.compensatory_time }), 'Eligible for compensatory time (4-hour configuration)'),
      h('div', { class: 'form-actions' }, h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Cancel'),
        h('button', { class: 'btn btn-primary', type: 'submit' }, isNew ? 'Create student' : 'Save')));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = Object.fromEntries([...form.querySelectorAll('[name]')].map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value.trim()]));
      if (!d.full_name) { err.textContent = 'Full name is required.'; err.hidden = false; return; }
      try {
        if (isNew) {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) throw new Error('Enter a valid email.');
          if ((d.password || '').length < 8) throw new Error('Password must be at least 8 characters.');
          await api.admin.createStudent(d);
        } else {
          await api.admin.updateStudent({ id: s.id, full_name: d.full_name, student_code: d.student_code, phone: d.phone, date_of_birth: d.date_of_birth, compensatory_time: d.compensatory_time });
        }
        toast(isNew ? 'Student created' : 'Student saved', 'ok'); m.close(); reload();
      } catch (ex) { err.textContent = errorText(ex); err.hidden = false; }
    });
    const m = modal(isNew ? 'Create student account' : 'Edit student', form, { wide: true });
  }

  async function performance(s) {
    const attempts = await api.admin.studentAttempts(s.id);
    // The three JEE subjects, and any other subject this student has marks in.
    const cols = ALL_SUBJECTS.filter((k) => SUBJECTS.includes(k) || attempts.some((a) => a.subject_scores?.[k]));
    modal(`Performance — ${s.full_name}`, attempts.length ? h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Examination', 'Started', 'Status', 'Score', '%', ...cols.map((k) => SUBJECT_LABEL[k])].map((t) => h('th', {}, t)))),
      h('tbody', {}, attempts.map((a) => h('tr', {},
        h('td', {}, a.exam_name), h('td', {}, fmtDate(a.started_at)),
        h('td', {}, a.status === 'submitted' ? badge(a.auto_submitted ? 'Auto-submitted' : 'Submitted', 'ok') : badge('In progress', 'warn')),
        h('td', { class: 'num' }, a.score ?? '—'), h('td', { class: 'num' }, a.status === 'submitted' ? percentage(a.score, a.max_score) : '—'),
        cols.map((k) => h('td', { class: 'num', title: SUBJECT_LABEL[k] }, a.subject_scores?.[k]?.score ?? '—'))))))) : emptyState('No attempts yet.'), { wide: true });
  }

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Students'), h('p', {}, 'Students can register themselves, or you can create accounts here.')),
      h('div', { class: 'toolbar' }, h('button', { class: 'btn btn-primary', onclick: () => editor(null) }, '+ Create student'))),
    h('div', { class: 'filters' }, h('input', { type: 'search', placeholder: 'Search name, email, ID, phone…', oninput: (e) => { q = e.target.value.toLowerCase(); draw(); } })),
    list);
  await reload();
}
