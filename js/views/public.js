// Public pages, open to everyone (signed in or not): the overview / About page and Contact Us.
import { h, mount, field, formData, toast } from '../lib/dom.js';
import { OWNER, telLink, mailLink, initials } from '../lib/site-info.js';
import { openGuide } from '../lib/guide-bot.js';
import { SECTIONS } from '../lib/series.js';

const startHref = (profile) => (profile ? (profile.role === 'admin' ? '#/admin' : '#/student/papers') : '#/register');

// ---------------------------------------------------------------- overview
export async function overview(root, { profile }) {
  const step = (n, title, text) => h('div', { class: 'step-card' }, h('span', { class: 'step-no' }, n), h('h3', {}, title), h('p', {}, text));
  const feature = (icon, title, text) => h('div', { class: 'feature' }, h('span', { class: 'feature-icon', 'aria-hidden': 'true' }, icon), h('div', {}, h('b', {}, title), h('p', {}, text)));

  const facts = [OWNER.school, OWNER.city].filter(Boolean);

  mount(root,
    h('section', { class: 'ov-hero' },
      h('div', { class: 'ov-hero-text' },
        h('span', { class: 'pill' }, 'BY A STUDENT · FOR STUDENTS'),
        h('h1', {}, 'JEE Main practice that feels like the ', h('u', {}, 'real exam'), '.'),
        h('p', { class: 'lead' },
          `Hi, I'm ${OWNER.name}. I'm a student, and I built this portal for students like us: full-length JEE Main practice papers in a computer-based test with the same timer, question palette and marking you'll see on exam day, at a price a student can afford.`),
        h('div', { class: 'ov-cta' },
          h('a', { class: 'btn btn-accent btn-lg', href: startHref(profile) }, profile ? 'Go to my papers' : 'Create a free account'),
          profile ? null : h('a', { class: 'btn btn-lg ov-ghost', href: '#/login' }, 'Sign in'),
          h('button', { class: 'btn btn-lg ov-ghost', type: 'button', onclick: () => openGuide('find my test') }, '💬 Help me find my test'))),
      h('div', { class: 'ov-hero-stats', 'aria-label': 'At a glance' },
        [['100', 'full paper sets'], ['75', 'questions per paper'], ['300', 'marks'], ['180', 'minutes']].map(([n, l]) =>
          h('div', { class: 'ov-stat' }, h('b', {}, n), h('span', {}, l))))),

    h('section', { class: 'ov-section' },
      h('h2', {}, 'How it works'),
      h('div', { class: 'steps' },
        step('1', 'Create your account', 'Register with your name and email. It takes a minute and you get a student ID.'),
        step('2', 'Choose a plan', '₹100 for 5 papers, or ₹500 for unlimited papers. Pay by UPI; your plan starts once the payment is checked.'),
        step('3', 'Open Question Papers', 'Every set has a code, such as JEE27-001, NEET27-001, NDA27-M001 or CUET27-001. Pick one and read the instructions.'),
        step('4', 'Take the test, see your summary', 'One timer for the whole paper, a palette for answered / not answered / marked questions, and a summary the moment you submit.'))),

    h('section', { class: 'ov-section' },
      h('h2', {}, 'What you get'),
      h('div', { class: 'features' },
        feature('📝', 'Full-length papers', '100 JEE Main papers (20 MCQs + 5 numerical questions per subject) 100 NEET papers (180 MCQs, with Biology), 100 NDA sets (Mathematics and General Ability Test) and 100 CUET papers (6 subjects).'),
        feature('⏱', 'Real exam timer', 'The timer starts when you start the paper and keeps running, just as in the real exam.'),
        feature('🔖', 'Skip, mark and come back', 'Jump to any question from the palette. Mark questions for review and return before you submit.'),
        feature('💾', 'Never lose an answer', 'Answers save automatically. If the internet or power goes, sign in again and resume at the same question.'),
        feature('📊', 'Results and analysis', 'Score by subject, accuracy and your progress over time on your dashboard.'),
        feature('✅', 'Answers with methods', 'Once results are published, see the correct answer and the worked method for every question.'),
        feature('⌨️', 'Keyboard shortcuts', 'A–D to choose, N for next, M to mark: practise fast navigation.'),
        feature('🔒', 'Fair and private', 'Your answers and results are visible only to you. Answer keys stay locked until results are published.'))),

    h('section', { class: 'ov-section' },
      h('h2', {}, 'Exam pattern used'),
      h('div', { class: 'card' },
        h('p', {}, h('b', {}, 'NEET: '), '180 MCQs (Physics 45, Chemistry 45, Biology 90) · 720 marks · 180 minutes · same marking. This follows the last pattern published by NTA, not an official 2027 pattern.'),
        h('p', {}, h('b', {}, 'NDA: '), 'Mathematics, 120 MCQs, 300 marks (+2.5, −0.83) and General Ability Test, 150 MCQs, 600 marks (+4, −1.33) · 150 minutes each. ', SECTIONS.nda.note),
        h('p', {}, h('b', {}, 'CUET: '), 'One subject in each paper, 50 MCQs · 250 marks · 60 minutes · +5, −1. ', SECTIONS.cuet.note),
        h('p', {}, h('b', {}, 'JEE Main: '), '75 questions (25 each in Physics, Chemistry and Mathematics; in each subject 20 MCQs and 5 numerical-value questions) · 300 marks · 180 minutes · +4 for a correct answer, −1 for a wrong answer, 0 if left blank.'),
        h('p', { class: 'muted', style: { margin: 0 } }, 'The JEE papers follow the JEE Main Paper 1 structure of recent years. It is not the official 2027 pattern: if NTA announces changes for 2027, the papers here will be updated to match.'))),

    h('section', { class: 'ov-section' },
      h('h2', {}, 'About me'),
      h('div', { class: 'maker-card' },
        OWNER.photo ? h('img', { class: 'maker-photo', src: OWNER.photo, alt: OWNER.name }) : h('div', { class: 'maker-photo maker-initials', 'aria-hidden': 'true' }, initials()),
        h('div', { class: 'maker-body' },
          h('h3', {}, OWNER.name),
          h('div', { class: 'muted' }, [OWNER.role, ...facts].join(' · ')),
          h('p', {}, 'I made this portal as a student who knows how much practising in the real exam format matters. If something is confusing or you find a mistake in a question, please tell me — I read every message.'),
          h('ul', { class: 'maker-contact' },
            h('li', {}, '📞 ', h('a', { href: telLink() }, OWNER.phoneDisplay)),
            h('li', {}, '✉️ ', h('a', { href: mailLink('JEE 2027 portal') }, OWNER.email))),
          h('a', { class: 'btn btn-primary', href: '#/contact' }, 'Contact me')))),

    h('footer', { class: 'ov-footer' },
      h('span', {}, `Made by ${OWNER.name}, a student, for students · Powered by Design to Cost (DTC)`),
      h('span', {}, h('a', { href: '#/about' }, 'About'), ' · ', h('a', { href: '#/contact' }, 'Contact us'))));
}

// ---------------------------------------------------------------- contact
export async function contact(root, { profile }) {
  const err = h('div', { class: 'form-error', hidden: true });
  const form = h('form', { class: 'contact-form', novalidate: true },
    err,
    h('div', { class: 'grid grid-2' },
      field('Your name', h('input', { name: 'name', required: true, maxlength: 80, value: profile?.full_name || '' })),
      field('Your email', h('input', { name: 'email', type: 'email', maxlength: 120, value: profile?.email || '' }))),
    field('Topic', h('select', { name: 'topic' },
      ['I can\'t find my test', 'Payment / UPI approval', 'Login or account', 'Problem in a question', 'Suggestion', 'Other'].map((t) => h('option', { value: t }, t)))),
    field('Message', h('textarea', { name: 'message', rows: 5, maxlength: 2000, required: true }),
      'For a payment, include the UTR / transaction ID. For a question, include the paper code (e.g. JEE27-014) and question number.'),
    h('div', { class: 'form-actions' },
      h('button', { class: 'btn btn-primary', type: 'submit' }, 'Open in my email app')),
    h('small', { class: 'muted' }, 'This opens your own email app with the message filled in, ready to send. This website does not store your message.'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = formData(form);
    if (!d.name.trim() || !d.message.trim()) { err.textContent = 'Please write your name and a message.'; err.hidden = false; return; }
    err.hidden = true;
    const lines = [d.message.trim(), '', '—', `Name: ${d.name.trim()}`];
    if (d.email.trim()) lines.push(`Email: ${d.email.trim()}`);
    if (profile?.student_code) lines.push(`Student ID: ${profile.student_code}`);
    window.location.href = mailLink(`[JEE 2027] ${d.topic}`, lines.join('\n'));
    toast('Opening your email app…', 'ok');
  });

  const card = (icon, title, main, sub) => h('div', { class: 'contact-card' }, h('span', { class: 'feature-icon', 'aria-hidden': 'true' }, icon), h('div', {}, h('small', { class: 'muted' }, title), h('div', { class: 'contact-main' }, main), sub ? h('small', { class: 'muted' }, sub) : null));

  mount(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Contact us'),
      h('p', {}, `Questions, payment problems or a mistake in a paper? Reach ${OWNER.name} directly.`))),
    h('div', { class: 'contact-grid' },
      card('📞', 'Call', h('a', { href: telLink() }, OWNER.phoneDisplay), 'Tap to call from your phone'),
      card('✉️', 'Email', h('a', { href: mailLink('JEE 2027 portal') }, OWNER.email), 'I reply as soon as I can'),
      card('💬', 'Quick help', h('button', { class: 'btn btn-sm btn-accent', type: 'button', onclick: () => openGuide() }, 'Ask the help guide'), 'Finding your test, payments, resume')),
    h('div', { class: 'card' }, h('h2', {}, 'Send a message'), form),
    h('footer', { class: 'ov-footer' },
      h('span', {}, `Made by ${OWNER.name}, a student, for students · Powered by Design to Cost (DTC)`),
      h('span', {}, h('a', { href: '#/about' }, 'About'), ' · ', h('a', { href: '#/contact' }, 'Contact us'))));
}
