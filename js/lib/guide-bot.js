// Help guide chatbot. It runs entirely in the browser using simple keyword rules: no AI service,
// and nothing typed here is sent anywhere. For a signed-in student it can look up their own
// papers (through the normal student API, so it only ever sees that student's own data).
import { h, mount } from './dom.js';
import { OWNER } from './site-info.js';
import { SERIES, SECTIONS, codeIn } from './series.js';

// ------------------------------------------------------------------ pure logic (tested)

const norm = (s) => ` ${String(s || '').toLowerCase().replace(/[^a-z0-9₹\s-]/g, ' ').replace(/\s+/g, ' ').trim()} `;
const has = (t, words) => words.some((w) => t.includes(w.includes(' ') ? w : ` ${w}`));

/** Pull a paper set number (1–100) out of text like "JEE27-014", "NDA27-G014", "CUET27-014", "paper 14", "set no 7". */
export function parsePaperNo(text) {
  const s = String(text || '').toLowerCase();
  const m = s.match(/(?:jee|neet|nda|cuet)\s*-?\s*27\s*-?\s*[mg]?\s*-?\s*(\d{1,3})\b/) || s.match(/\b(?:paper|set|test|code)\s*(?:no\.?|number|#)?\s*-?\s*(\d{1,3})\b/) || s.match(/#\s*(\d{1,3})\b/);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= 100 ? n : null;
}

/** The paper series a message is about: 'neet', 'cuet', 'ndam' (Maths), 'ndag' (General Ability Test), otherwise 'jee'. */
export function seriesIn(text) {
  const s = String(text || '').toLowerCase();
  if (/\bneet/.test(s)) return 'neet';
  if (/\bcuet/.test(s)) return 'cuet';
  return /\bnda/.test(s) ? (/\bgat\b|general ability|27\s*-?\s*g/.test(s) ? 'ndag' : 'ndam') : 'jee';
}
export const codeOf = (n, series = 'jee') => codeIn(SERIES[series], n);

const INTENTS = [
  // A word with a space in it must appear exactly (' key ' = the word "key", not "keyboard").
  // A word without a space matches the start of a word ('pay' matches "payment").
  ['greet', [' hi ', ' hii ', ' hey ', 'hello', 'namaste', 'good morning', 'good evening']],
  ['thanks', ['thanks', 'thank', 'thx', ' bye ']],
  ['contact', ['contact', ' call ', 'phone', 'mobile', 'email', ' mail ', 'whatsapp', 'talk to', 'human', 'namit', 'complain', 'support']],
  ['about', ['who made', 'who built', 'who created', 'about this', 'about you', 'about the site', 'owner', 'creator', 'made this']],
  ['login', ['password', 'forgot', 'login', 'log in', 'sign in', 'signin', 'locked out']],
  ['pay', ['pay', 'plan', 'price', 'cost', ' fee', 'credit', ' buy ', '₹', ' rs ', 'rupee', 'utr', 'pending', 'approv', 'unlimited', 'refund', 'gpay', 'phonepe', 'paytm', 'transaction']],
  ['timer', ['timer', 'how much time', 'time limit', 'time left', 'minute', ' hours', 'duration', 'clock', 'pause']],
  ['resume', ['resume', 'continue', ' left ', 'closed', 'internet', 'power', 'refresh', 'disconnect', 'crash', 'came back', 'went off']],
  ['palette', ['palette', ' mark ', 'mark for', 'review', 'skip', 'colour', 'color', 'shortcut', 'keyboard', 'next question', 'previous', 'clear', 'navigate']],
  ['results', ['result', 'score', 'answer', 'solution', ' key ', 'rank', 'marks i got', 'my marks', 'analysis', 'summary', 'history']],
  ['pattern', ['pattern', 'negative', 'marking', 'scheme', 'numerical', 'mcq', 'syllabus', 'how many question', 'subjects']],
  ['newbie', [' new ', 'first time', 'beginner', 'start', 'register', 'sign up', 'signup', 'account', 'how to use', 'how does', 'guide me', 'help']],
  ['find', ['find', 'where', 'locate', 'my test', 'my paper', 'my exam', 'question paper', 'test', 'paper', 'exam', 'open']],
];

/** Which topic a message is about. The earliest-listed matching intent wins, except that a greeting
 *  gives way to any real question, and "find" beats "newbie" (e.g. "help me find my test"). */
export function intentOf(text) {
  const t = norm(text);
  if (parsePaperNo(text)) return 'code';
  let hits = INTENTS.filter(([, words]) => has(t, words)).map(([k]) => k);
  if (hits.length > 1 && hits[0] === 'greet') hits = hits.slice(1);
  if (!hits.length) return 'unknown';
  if (hits[0] === 'newbie' && hits.includes('find')) return 'find';
  return hits[0];
}

/**
 * Build the reply for a message.
 * @param {string} text
 * @param {{ role?: 'student'|'admin'|null }} ctx
 * @returns {{ lines: string[], actions: {label: string, route?: string, href?: string, ask?: string}[], lookup?: {type: 'mine'|'code', no?: number} }}
 */
export function reply(text, ctx = {}) {
  const role = ctx.role || null;
  const student = role === 'student';
  const signIn = [{ label: 'Sign in', route: '/login' }, { label: 'Create account', route: '/register' }];
  const intent = intentOf(text);

  switch (intent) {
    case 'greet':
      return { lines: [`Hi! 👋 I'm the help guide for this JEE Main, NEET, NDA and CUET 2027 practice portal, made by ${OWNER.name}.`, 'What do you need help with?'], actions: quick(role) };
    case 'thanks':
      return { lines: ['You\'re welcome. All the best for your exam! 💪'], actions: [] };
    case 'about':
      return { lines: [`This portal was made by ${OWNER.name}, a student, for students preparing for JEE Main, NEET, NDA, CUET and CBSE boards.`, 'It gives you full-length practice papers in the real computer-based test format.'], actions: [{ label: 'About this site', route: '/about' }, { label: 'Contact', route: '/contact' }] };
    case 'contact':
      return { lines: [`You can reach ${OWNER.name} directly:`, `📞 ${OWNER.phoneDisplay}`, `✉️ ${OWNER.email}`, 'For a payment problem, mention your UTR number. For a question error, mention the paper code and question number.'], actions: [{ label: 'Contact page', route: '/contact' }, { label: 'Call', href: `tel:+91${OWNER.phone}` }, { label: 'Email', href: `mailto:${OWNER.email}` }] };
    case 'login':
      return { lines: ['Sign in with the email and password you registered with.', 'Forgot your password? Use “Forgot password?” on the sign-in page and you\'ll get a reset link by email.', 'Still stuck? Contact us with the email you registered with.'], actions: [{ label: 'Sign in', route: '/login' }, { label: 'Forgot password', route: '/forgot' }, { label: 'Contact', route: '/contact' }] };
    case 'pay':
      return {
        lines: [
          'Plans: ₹100 for 5 papers, or ₹500 for unlimited papers.',
          'How to pay: Plans → “Pay by UPI” → scan the QR (or open your UPI app) → pay → type the 12-digit UTR / transaction ID from your UPI app → Submit.',
          'Your payment shows “Awaiting approval” until it is checked; then your papers unlock automatically.',
          'Paid but nothing unlocked after a while? Contact us with your UTR number.',
        ],
        actions: student ? [{ label: 'Open Plans', route: '/student/plans' }, { label: 'Contact', route: '/contact' }] : [...signIn],
      };
    case 'resume':
      return {
        lines: ['Your answers save automatically. If the internet, power or browser goes, just sign in again and open the paper: it resumes at the same question.', '⏱ Note: the timer keeps running while you are away, just like the real exam.'],
        actions: student ? [] : signIn, lookup: student ? { type: 'mine' } : undefined,
      };
    case 'results':
      return { lines: ['Right after you submit you see a summary (answered, not answered, marked).', 'Your full result, the correct answers and the worked methods appear once results are published for that paper.', 'Find all your past attempts under History.'], actions: student ? [{ label: 'History', route: '/student/history' }, { label: 'Dashboard', route: '/student' }] : signIn };
    case 'timer':
      return { lines: ['Each paper has one timer for the whole paper: JEE Main and NEET 180 minutes, each NDA paper 150 minutes, CUET 60 minutes (students with compensatory time get more).', 'It starts when you click Start and keeps running even if you close the page, as in the real exam.', 'When time is up, the paper is submitted automatically with the answers you have saved.'], actions: [] };
    case 'palette':
      return { lines: ['The question palette on the right shows every question: answered, not answered, marked for review, or not visited.', 'Click any number to jump to it. “Mark for review” lets you come back later.', 'Shortcuts: A–D or 1–4 choose an option · N next · P previous · M mark · X clear · F full screen.'], actions: [] };
    case 'pattern':
      if (seriesIn(text) === 'neet') return { lines: ['NEET papers here have 180 MCQs: Physics 45, Chemistry 45 and Biology 90. 720 marks, 180 minutes.', 'Marking: +4 correct, −1 wrong, 0 if left blank.', 'This follows the last pattern published by NTA; the 2027 pattern is not published yet.'], actions: [{ label: 'About this site', route: '/about' }] };
      if (/^nda/.test(seriesIn(text))) return { lines: ['An NDA set has two papers, 150 minutes each. Mathematics: 120 MCQs, 300 marks, +2.5 correct, −0.83 wrong. General Ability Test: 150 MCQs, 600 marks, +4 correct, −1.33 wrong.', SECTIONS.nda.note], actions: [{ label: 'NDA syllabus', route: SECTIONS.nda.syllabus }] };
      if (seriesIn(text) === 'cuet') return { lines: ['A CUET paper is one subject: 50 MCQs, 250 marks, 60 minutes. +5 correct, −1 wrong, 0 if left blank.', SECTIONS.cuet.note], actions: [{ label: 'CUET syllabus', route: SECTIONS.cuet.syllabus }] };
      return { lines: ['75 questions: 25 each in Physics, Chemistry and Mathematics (20 MCQs + 5 numerical each). 300 marks, 180 minutes.', 'Marking: +4 correct, −1 wrong, 0 if left blank.', 'This follows recent JEE Main Paper 1 papers; it is not the official 2027 pattern.'], actions: [{ label: 'About this site', route: '/about' }] };
    case 'newbie':
      return {
        lines: student
          ? ['You\'re signed in. Next steps:', '1. Buy a plan (₹100 for 5 papers or ₹500 unlimited).', '2. Open Question Papers and pick a set: JEE27-001, NEET27-001, NDA27-M001 (Maths), NDA27-G001 (GAT) or CUET27-001, up to 100.', '3. Read the instructions and click Start. The timer starts then.']
          : ['Welcome! Getting started takes 4 steps:', '1. Create an account (name + email).', '2. Choose a plan: ₹100 for 5 papers or ₹500 unlimited, paid by UPI.', '3. Open Question Papers and pick a set: JEE27-001, NEET27-001, NDA27-M001 (Maths), NDA27-G001 (GAT) or CUET27-001, up to 100.', '4. Read the instructions and click Start.'],
        actions: student ? [{ label: 'Question Papers', route: '/student/papers' }, { label: 'Plans', route: '/student/plans' }] : signIn,
      };
    case 'code': {
      const no = parsePaperNo(text);
      const series = seriesIn(text), code = codeOf(no, series);
      if (!student) return { lines: [`Paper ${code} is one of the 100 ${SERIES[series].label} practice sets.`, 'Sign in, then open Question Papers to find it.'], actions: role === 'admin' ? [{ label: `${series === 'jee' ? 'JEE' : SERIES[series].label} 2027 Answer`, route: `/admin/answers/${code}` }] : signIn };
      return { lines: [`Looking up ${code} for you…`], actions: [], lookup: { type: 'code', no, ...(series === 'jee' ? {} : { series }) } };
    }
    case 'find':
      if (role === 'admin') return { lines: ['As an admin, papers are under Examinations, and answers and methods under JEE 2027 Answer.'], actions: [{ label: 'Examinations', route: '/admin/exams' }, { label: 'JEE 2027 Answer', route: '/admin/answers' }] };
      if (!student) return { lines: ['To find your test:', '1. Sign in (or create an account if you\'re new).', '2. Click “Question Papers” in the top menu.', '3. Every set has a code: JEE27-001, NEET27-001, NDA27-M001 (Maths), NDA27-G001 (GAT) or CUET27-001, up to 100. Tabs filter Not started / In progress / Completed.', 'Tip: type a code like “JEE27-014” here after signing in and I\'ll find it for you.'], actions: signIn };
      return { lines: ['Let me check your papers…'], actions: [], lookup: { type: 'mine' } };
    default:
      return { lines: ['Sorry, I didn\'t quite get that. Try one of these, or type a paper code like “JEE27-014”.'], actions: quick(role) };
  }
}

function quick(role) {
  return [
    { label: 'Find my test', ask: 'find my test' },
    { label: role === 'student' ? 'What next?' : 'I\'m new here', ask: 'I am new, how do I start' },
    { label: 'How do I pay?', ask: 'how do I pay' },
    { label: 'Resume my test', ask: 'resume my test' },
    { label: 'Results & answers', ask: 'results' },
    { label: 'Contact Namit', ask: 'contact' },
  ];
}

/** Turn the student's own exam list into a reply (pure, so it can be tested). */
export function describeMine(exams, account, { stateOf, no, series } = {}) {
  const sets = exams.filter((e) => e.is_paid || e.paper_code);
  const others = exams.filter((e) => !(e.is_paid || e.paper_code));
  const st = (e) => stateOf(e);
  const ent = account?.entitlement || { credits: 0, unlimited: false };
  const canStart = (e) => e.unlocked || ent.unlimited || ent.credits > 0;

  if (no) {
    const code = codeOf(no, series);
    const e = exams.find((x) => x.paper_code === code);
    if (!e) return { lines: [`I couldn't find ${code} in your list. It may not be published yet.`, 'Open Question Papers to see every set available to you.'], actions: [{ label: 'Question Papers', route: '/student/papers' }] };
    const s = st(e);
    if (s === 'in_progress') return { lines: [`${code} is in progress. Resume where you left off (the timer is still running).`], actions: [{ label: `Resume ${code}`, route: `/attempt/${e.attempt.id}` }] };
    if (s === 'completed') return { lines: [`You have already completed ${code}.`, e.results_published ? 'Its result is published.' : 'Its result is not published yet; you can see your summary.'], actions: [e.results_published ? { label: 'View result', route: `/student/result/${e.attempt.id}` } : { label: 'View summary', route: `/student/summary/${e.attempt.id}` }] };
    if (s === 'upcoming' || s === 'closed') return { lines: [`${code} is ${s === 'upcoming' ? 'not open yet' : 'closed'}.`], actions: [{ label: 'Question Papers', route: '/student/papers' }] };
    if (!canStart(e)) return { lines: [`${code} is ready, but you have no paper credits left.`, 'Buy 5 papers for ₹100 or unlimited for ₹500 to start it.'], actions: [{ label: 'See plans', route: '/student/plans' }] };
    return { lines: [`${code} is ready to start.${e.unlocked || ent.unlimited ? '' : ' Starting it uses 1 paper credit.'}`, 'Read the instructions first; the timer starts when you click Start.'], actions: [{ label: `Open ${code}`, route: `/student/exam/${e.id}` }] };
  }

  const inProg = exams.filter((e) => st(e) === 'in_progress');
  const done = exams.filter((e) => st(e) === 'completed');
  const lines = [];
  const actions = [];
  for (const e of inProg.slice(0, 3)) actions.push({ label: `Resume ${e.paper_code || e.name}`, route: `/attempt/${e.attempt.id}` });
  if (inProg.length) lines.push(`You have ${inProg.length} paper${inProg.length > 1 ? 's' : ''} in progress: ${inProg.map((e) => e.paper_code || e.name).join(', ')}. The timer keeps running, so resume soon.`);
  lines.push(`${sets.length} practice set${sets.length === 1 ? '' : 's'} available under Question Papers${others.length ? `, plus ${others.length} other exam${others.length > 1 ? 's' : ''} on your Dashboard` : ''}. You've completed ${done.length}.`);
  lines.push(ent.unlimited ? 'Your plan: Unlimited.' : `Paper credits left: ${ent.credits}.`);
  if (!ent.unlimited && !(ent.credits > 0) && !inProg.length) actions.push({ label: 'See plans', route: '/student/plans' });
  actions.push({ label: 'Question Papers', route: '/student/papers' });
  lines.push('Tip: type a code like “JEE27-014” to jump to one paper.');
  return { lines, actions };
}

// ------------------------------------------------------------------ UI

let ui = null;

/** Create the floating launcher once. getCtx() → { profile, navigate }. */
export function initGuide(getCtx) {
  if (ui) return;
  const log = h('div', { class: 'gb-log', role: 'log', 'aria-live': 'polite' });
  const input = h('input', { type: 'text', placeholder: 'Ask me, e.g. “where is my test?”', 'aria-label': 'Message', maxlength: 200, autocomplete: 'off' });
  const form = h('form', { class: 'gb-form' }, input, h('button', { class: 'btn btn-primary btn-sm', type: 'submit' }, 'Send'));
  const panel = h('section', { class: 'gb-panel', role: 'dialog', 'aria-label': 'Help guide', hidden: true },
    h('header', { class: 'gb-head' },
      h('div', {}, h('b', {}, 'Help guide'), h('small', {}, 'Find your test · payments · resume')),
      h('button', { class: 'btn-icon', type: 'button', 'aria-label': 'Close help guide', onclick: () => toggle(false) }, '×')),
    log, form);
  const launcher = h('button', { class: 'gb-launcher', type: 'button', 'aria-label': 'Open help guide', onclick: () => toggle() }, h('span', { 'aria-hidden': 'true' }, '💬'), h('span', { class: 'gb-launch-text' }, 'Need help?'));
  const root = h('div', { class: 'gb-root' }, panel, launcher);
  document.body.append(root);

  let greeted = false;
  function toggle(open = panel.hidden) {
    panel.hidden = !open;
    launcher.classList.toggle('open', open);
    if (open) {
      if (!greeted) { greeted = true; botSay(reply('hi', ctxRole())); }
      setTimeout(() => input.focus(), 0);
    }
  }
  const ctxRole = () => ({ role: getCtx().profile?.role || null });

  function userSay(text) { log.append(h('div', { class: 'gb-msg gb-user' }, text)); scroll(); }
  function botSay(r) {
    const msg = h('div', { class: 'gb-msg gb-bot' }, r.lines.map((l) => h('p', {}, l)));
    if (r.actions?.length) {
      msg.append(h('div', { class: 'gb-actions' }, r.actions.map((a) => a.href
        ? h('a', { class: 'btn btn-sm', href: a.href }, a.label)
        : h('button', { class: 'btn btn-sm', type: 'button', onclick: () => (a.ask ? ask(a.ask, a.label) : go(a.route)) }, a.label))));
    }
    log.append(msg); scroll();
    return msg;
  }
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  function go(route) {
    getCtx().navigate(route);
    toggle(false); // close so the page is visible; the conversation is kept for next time
  }

  async function ask(text, shown = text) {
    userSay(shown);
    const r = reply(text, ctxRole());
    const msg = botSay(r);
    if (!r.lookup) return;
    try {
      const [{ api }, { examState }] = await Promise.all([import('../api/index.js'), import('../views/student/home.js')]);
      const [exams, account] = await Promise.all([api.student.myExams(), api.student.account()]);
      msg.remove();
      botSay(describeMine(exams, account, { stateOf: examState, no: r.lookup.type === 'code' ? r.lookup.no : undefined, series: r.lookup.series }));
    } catch (e) {
      msg.remove();
      botSay({ lines: ['I couldn\'t load your papers just now. Please open Question Papers, or try again.'], actions: [{ label: 'Question Papers', route: '/student/papers' }] });
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = input.value.trim();
    if (!t) return;
    input.value = '';
    ask(t);
  });

  ui = { root, toggle, ask, reset: () => { mount(log); greeted = false; } };
}

/** Show or hide the launcher (hidden during the exam and in the admin panel). */
export function setGuideVisible(visible) {
  if (!ui) return;
  ui.root.hidden = !visible;
  if (!visible) ui.toggle(false);
}

/** Open the guide, optionally asking a question straight away. */
export function openGuide(question) {
  if (!ui) return;
  ui.root.hidden = false;
  ui.toggle(true);
  if (question) ui.ask(question);
}

/** Clear the conversation (on sign-in / sign-out so one person's lookups aren't shown to the next). */
export function resetGuide() { ui?.reset(); }
