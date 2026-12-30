// App entry: session handling, hash router and page shell.
import { api, IS_DEMO } from './api/index.js';
import { h, mount, toast, errorText, loading, confirmDialog } from './lib/dom.js';
import { initGuide, setGuideVisible, resetGuide } from './lib/guide-bot.js';
import { t, setLang, storedLang } from './lib/i18n.js';
import { BRAND } from './lib/site-info.js';
import { AFTER_LANG_KEY } from './views/language.js';

const app = document.getElementById('app');
let profile = null;
let cleanup = null;
let renderToken = 0;

// Route table: [pattern, loader, { role, bare }]. `bare` = no header (exam screen, auth pages).
const routes = [
  // Public pages: anyone can open them, signed in or not.
  ['/language', () => import('./views/language.js').then((m) => m.default), { public: true, bare: true }],
  ['/about', () => import('./views/public.js').then((m) => m.overview), { public: true }],
  ['/contact', () => import('./views/public.js').then((m) => m.contact), { public: true }],
  ['/login', () => import('./views/auth.js').then((m) => m.login), { bare: true }],
  ['/register', () => import('./views/auth.js').then((m) => m.register), { bare: true }],
  ['/forgot', () => import('./views/auth.js').then((m) => m.forgot), { bare: true }],
  ['/reset-password', () => import('./views/auth.js').then((m) => m.resetPassword), { bare: true, allowAnon: true }],

  ['/admin', () => import('./views/admin/dashboard.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/questions', () => import('./views/admin/questions.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/exams', () => import('./views/admin/exams.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/exams/:id', () => import('./views/admin/exams.js').then((m) => m.examDetail), { role: 'admin' }],
  ['/admin/students', () => import('./views/admin/students.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/results', () => import('./views/admin/results.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/results/:id', () => import('./views/admin/results.js').then((m) => m.examResults), { role: 'admin' }],
  ['/admin/answers', () => import('./views/admin/answers.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/answers/:code', () => import('./views/admin/answers.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/payments', () => import('./views/admin/payments.js').then((m) => m.default), { role: 'admin' }],
  ['/admin/audit', () => import('./views/admin/audit.js').then((m) => m.default), { role: 'admin' }],

  ['/home', () => import('./views/student/hub.js').then((m) => m.default), { role: 'student' }],
  ['/student/study', () => import('./views/student/hub.js').then((m) => m.studyDetails), { role: 'student' }],
  ['/board', () => import('./views/student/board.js').then((m) => m.default), { role: 'student' }],
  ['/board/:subject', () => import('./views/student/board.js').then((m) => m.chapters), { role: 'student' }],
  ['/board/:subject/:no', () => import('./views/student/board.js').then((m) => m.chapter), { role: 'student' }],
  ['/board/:subject/:no/test', () => import('./views/student/practice.js').then((m) => m.default), { role: 'student' }],
  ['/boards', () => import('./views/student/board.js').then((m) => m.boards), { role: 'student' }],
  ['/boards/:cls/:subject', () => import('./views/student/board.js').then((m) => m.chapters), { role: 'student' }],
  ['/boards/:cls/:subject/:no', () => import('./views/student/board.js').then((m) => m.chapter), { role: 'student' }],
  ['/boards/:cls/:subject/:no/test', () => import('./views/student/practice.js').then((m) => m.default), { role: 'student' }],
  ['/tests', () => import('./views/student/tests.js').then((m) => m.default), { role: 'student' }],
  ['/tests/:exam', () => import('./views/student/tests.js').then((m) => m.examTests), { role: 'student' }],
  ['/student', () => import('./views/student/home.js').then((m) => m.default), { role: 'student' }],
  ['/student/neet', () => import('./views/student/home.js').then((m) => m.neet), { role: 'student' }],
  ['/student/nda', () => import('./views/student/home.js').then((m) => m.nda), { role: 'student' }],
  ['/student/cuet', () => import('./views/student/home.js').then((m) => m.cuet), { role: 'student' }],
  ['/exams', () => import('./views/student/exams.js').then((m) => m.default), { role: 'student' }],
  ['/syllabus/:exam', () => import('./views/student/exams.js').then((m) => m.syllabus), { role: 'student' }],
  ['/student/papers', () => import('./views/student/home.js').then((m) => m.papers), { role: 'student' }],
  ['/student/papers/:series', () => import('./views/student/home.js').then((m) => m.papers), { role: 'student' }],
  ['/student/plans', () => import('./views/student/plans.js').then((m) => m.default), { role: 'student' }],
  ['/student/history', () => import('./views/student/home.js').then((m) => m.history), { role: 'student' }],
  ['/student/profile', () => import('./views/student/plans.js').then((m) => m.profile), { role: 'student' }],
  ['/student/exam/:id', () => import('./views/student/instructions.js').then((m) => m.default), { role: 'student' }],
  ['/student/summary/:id', () => import('./views/student/summary.js').then((m) => m.default), { role: 'student' }],
  ['/student/result/:id', () => import('./views/student/result.js').then((m) => m.default), { role: 'student' }],
  ['/attempt/:id', () => import('./views/student/cbt.js').then((m) => m.default), { role: 'student', bare: true }],
];

const ADMIN_NAV = [
  ['/admin', 'Dashboard'], ['/admin/questions', 'Question Bank'], ['/admin/exams', 'Examinations'],
  ['/admin/students', 'Students'], ['/admin/results', 'Results'], ['/admin/answers', 'JEE 2027 Answer', 'nav-answer'],
  ['/admin/payments', 'Payments & Plans'], ['/admin/audit', 'Audit Log'],
];
// Labels are read when the header is drawn, so they follow the chosen language.
const STUDENT_NAV = () => [
  ['/home', t('nav.home')], ['/boards', t('nav.boards')], ['/tests', t('nav.tests')], ['/student', 'JEE Main'], ['/student/neet', 'NEET'], ['/student/nda', 'NDA'], ['/exams', t('nav.exams')], ['/student/papers', 'Question Papers'], ['/student/plans', 'Plans'],
  ['/student/history', 'History'], ['/student/profile', 'Profile'], ['/contact', 'Contact'],
];

function match(path) {
  for (const [pattern, load, opts] of routes) {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '$');
    const m = re.exec(path);
    if (m) return { load, opts, params: Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
  }
  return null;
}

export function navigate(path) { if (location.hash !== '#' + path) location.hash = path; else render(); }
const home = () => (profile?.role === 'admin' ? '/admin' : '/home');

async function render() {
  const token = ++renderToken;
  if (typeof cleanup === 'function') { try { cleanup(); } catch { /* ignore */ } }
  cleanup = null;

  const path = location.hash.replace(/^#/, '') || '/';
  // Supabase recovery links land with type=recovery in the hash.
  if (/type=recovery/.test(location.hash)) { navigate('/reset-password'); return; }

  // First visit on this device: ask for English or Hindi before anything else
  // (not during an exam, and not for a signed-in user, whose profile already holds a language).
  if (!storedLang() && !profile && path !== '/language') {
    try { sessionStorage.setItem(AFTER_LANG_KEY, path); } catch { /* ignore */ }
    navigate('/language'); return;
  }

  const route = match(path);
  if (!route) { navigate(profile ? home() : '/about'); return; }
  const { load, opts, params } = route;

  if (!opts.allowAnon && !opts.public) {
    if (opts.role && !profile) { navigate('/login'); return; }
    if (!opts.role && profile && opts.bare) { navigate(home()); return; } // signed-in user on login page
    if (opts.role && profile.role !== opts.role) { navigate(home()); return; }
  }

  // The help guide is for visitors and students; hidden during the exam and in the admin panel.
  setGuideVisible(!path.startsWith('/attempt/') && profile?.role !== 'admin');

  let outlet;
  if (opts.bare) {
    mount(app, demoBanner(), outlet = h('div', { class: 'bare' }));
  } else {
    outlet = h('main', { class: 'page', id: 'main' }, loading());
    mount(app, demoBanner(), shell(path), outlet);
  }

  try {
    const view = await load();
    if (token !== renderToken) return;
    cleanup = await view(outlet, { profile, params, navigate, refreshProfile });
    window.scrollTo(0, 0);
  } catch (e) {
    console.error(e);
    if (token !== renderToken) return;
    mount(outlet, h('div', { class: 'card' }, h('h2', {}, 'Something went wrong'), h('p', { class: 'form-error' }, errorText(e)),
      h('button', { class: 'btn', onclick: () => render() }, 'Try again')));
  }
}

function shell(path) {
  if (!profile) return publicShell(path);
  const nav = profile.role === 'admin' ? ADMIN_NAV : STUDENT_NAV();
  const navEl = h('nav', { class: 'nav', 'aria-label': 'Main' },
    nav.map(([href, label, cls]) => h('a', {
      href: '#' + href,
      class: [cls, (path === href || (href !== '/admin' && href !== '/student' && path.startsWith(href))) ? 'active' : ''].filter(Boolean).join(' '),
    }, label)));
  return h('header', { class: 'topbar' },
    h('div', { class: 'topbar-inner' },
      h('a', { class: 'brand', href: '#' + home() },
        h('img', { src: 'assets/dtc-logo.png', alt: `${BRAND.name} logo` }),
        h('span', {}, BRAND.name, h('small', {}, profile.role === 'admin' ? `Admin Panel · ${BRAND.tagline}` : `Student Portal · ${BRAND.tagline}`))),
      h('button', { class: 'btn btn-sm menu-toggle', 'aria-label': 'Menu', onclick: () => navEl.classList.toggle('open') }, '☰'),
      navEl,
      h('div', { class: 'user-chip' },
        h('div', { class: 'who' }, h('b', {}, profile.full_name || profile.email), h('small', {}, profile.student_code || profile.role)),
        h('button', { class: 'btn btn-sm', onclick: signOut }, 'Sign out'))));
}

// Header for visitors who are not signed in (About / Contact pages).
function publicShell(path) {
  const link = (href, label) => h('a', { href: '#' + href, class: path === href ? 'active' : '' }, label);
  const navEl = h('nav', { class: 'nav', 'aria-label': 'Main' }, link('/about', 'About'), link('/contact', 'Contact us'));
  return h('header', { class: 'topbar' },
    h('div', { class: 'topbar-inner' },
      h('a', { class: 'brand', href: '#/about' },
        h('img', { src: 'assets/dtc-logo.png', alt: `${BRAND.name} logo` }),
        h('span', {}, BRAND.name, h('small', {}, `By a student, for students · ${BRAND.tagline}`))),
      h('button', { class: 'btn btn-sm menu-toggle', 'aria-label': 'Menu', onclick: () => navEl.classList.toggle('open') }, '☰'),
      navEl,
      h('div', { class: 'user-chip' },
        h('a', { class: 'btn btn-sm', href: '#/login' }, 'Sign in'),
        h('a', { class: 'btn btn-sm btn-accent', href: '#/register' }, 'Create account'))));
}

function demoBanner() {
  if (!IS_DEMO) return null;
  return h('div', { class: 'demo-banner', role: 'note' },
    'DEMO MODE — data is stored only in this browser and payments are simulated. Connect Supabase in js/config.js for real use.',
    h('button', { class: 'btn btn-sm', onclick: async () => {
      if (await confirmDialog('Reset demo data', 'Delete all demo data in this browser and start fresh?', { okText: 'Reset', danger: true })) {
        api.resetDemo(); profile = null; navigate('/login'); toast('Demo data reset', 'ok');
      }
    } }, 'Reset demo data'));
}

async function signOut() {
  await api.auth.signOut();
  profile = null;
  resetGuide();
  navigate('/login');
}

async function refreshProfile() {
  profile = await api.auth.currentProfile();
  // A signed-in student on a new device gets the language saved on their profile.
  if (profile?.preferred_language && !storedLang()) setLang(profile.preferred_language);
  if (profile?.is_disabled) { await api.auth.signOut(); profile = null; toast('This account has been disabled.', 'error'); }
  return profile;
}

// ---------- boot ----------
window.addEventListener('hashchange', render);
api.auth.onChange(async (event) => {
  if (event === 'SIGNED_OUT') { profile = null; }
  if (event === 'PASSWORD_RECOVERY') navigate('/reset-password');
});
document.addEventListener('app:signed-in', async () => { resetGuide(); await refreshProfile(); navigate(home()); });

try {
  await refreshProfile();
} catch (e) {
  console.warn('Session check failed', e);
  profile = null;
}
if (storedLang()) setLang(storedLang());  // sets <html lang>
initGuide(() => ({ profile, navigate }));
render();
