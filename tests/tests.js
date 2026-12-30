// Browser test runner + test suites.
import { parseNumeric, gradeResponse, scoreAttempt, percentage, rankResults, isAnswered } from '../js/lib/scoring.js';
import { STATUS, statusOf, countStatuses } from '../js/lib/palette.js';
import { createServerClock, remainingMs, formatHMS } from '../js/lib/timer.js';
import { toCSV } from '../js/lib/csv.js';
import { generatePaper, paperCode, setNoFromCode, SET_COUNT, DEMO_SALT, TEMPLATES, fmt } from '../js/lib/papers.js';
import { parsePaperNo, intentOf, reply, describeMine, codeOf } from '../js/lib/guide-bot.js';
import { OWNER, mailLink, telLink } from '../js/lib/site-info.js';
import { TEXT, LANGS, t, setLang, storedLang, getLang, nameOf } from '../js/lib/i18n.js';
import { validateStudyProfile, boardsForState, combosForClass, isStudyProfileComplete, hasStudyInput, STUDY_ERRORS } from '../js/lib/study-profile.js';
import { SEED_LOOKUPS } from '../js/api/demo-seed.js';
import { sha256 } from '../js/lib/strong-rng.js';
import { generateNeetPaper } from '../js/lib/neet/papers.js';
import { generateExamSet } from '../js/lib/exam-sets.js';
import { paperByCode } from '../js/lib/paper-sets.js';
import { SERIES, codeIn, numberIn, seriesOf, seriesOfExam, setInstructions, setName, compensatoryMinutes, cuetSubject, CUET_PLAN } from '../js/lib/series.js';
import { chapterOfTheDay } from '../js/views/student/hub.js';
import { TEST_KEYS, loadTests, makeSheet, markSheet, isNew, myPractice, savePractice } from '../js/lib/practice.js';
import { videoLink } from '../js/lib/videos.js';
import { COURSE_KEYS, loadCourse, loadNotes, chaptersOf, findChapter, boardStudyState, subjectsOf, hasContent } from '../js/lib/board-study.js';

const out = document.getElementById('out');
const results = { pass: 0, fail: 0, failures: [] };
const suites = [];
const suite = (name, fn) => suites.push({ name, fn });

class AssertionError extends Error {}
const assert = (cond, msg = 'assertion failed') => { if (!cond) throw new AssertionError(msg); };
const eq = (a, b, msg = '') => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new AssertionError(`${msg} expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };
const rejects = async (p, re, msg = '') => {
  try { await p; } catch (e) { if (re && !re.test(e.message)) throw new AssertionError(`${msg} wrong error: ${e.message}`); return; }
  throw new AssertionError(`${msg} expected a rejection`);
};

async function run() {
  for (const s of suites) {
    out.append(Object.assign(document.createElement('div'), { className: 'suite', textContent: s.name }));
    const tests = [];
    const test = (name, fn) => tests.push({ name, fn });
    await s.fn(test);
    for (const t of tests) {
      const line = document.createElement('div');
      line.className = 't';
      try { await t.fn(); line.classList.add('ok'); line.textContent = t.name; results.pass++; }
      catch (e) {
        line.classList.add('bad'); line.textContent = t.name; results.fail++; results.failures.push(`${s.name} › ${t.name}: ${e.message}`);
        out.append(line); out.append(Object.assign(document.createElement('pre'), { textContent: e.stack || e.message })); continue;
      }
      out.append(line);
    }
  }
  const sum = document.getElementById('summary');
  sum.textContent = `${results.pass} passed, ${results.fail} failed`;
  sum.className = results.fail ? 'fail' : 'pass';
  window.__TEST_RESULTS__ = results;
}

// =====================================================================
suite('Scoring (+4 / −1 / 0)', (test) => {
  const mcq = { id: 'a', subject: 'physics', qtype: 'mcq', correct_option: 2, marks_correct: 4, marks_incorrect: -1 };
  const num = { id: 'b', subject: 'chemistry', qtype: 'numerical', correct_numeric: 9.81, tolerance: 0.01, marks_correct: 4, marks_incorrect: -1 };
  test('parseNumeric accepts integers, decimals, negatives, exponents', () => {
    eq(parseNumeric('12'), 12); eq(parseNumeric('-3.5'), -3.5); eq(parseNumeric('.5'), 0.5); eq(parseNumeric('1e3'), 1000); eq(parseNumeric(' 7 '), 7);
  });
  test('parseNumeric rejects junk', () => {
    for (const v of ['', ' ', 'abc', '1..2', '--1', '1-', null, undefined, '1,000']) eq(parseNumeric(v), null, String(v));
  });
  test('MCQ correct = +4, wrong = −1, blank = 0', () => {
    eq(gradeResponse(mcq, { selected_option: 2 }), { is_correct: true, marks: 4 });
    eq(gradeResponse(mcq, { selected_option: 0 }), { is_correct: false, marks: -1 });
    eq(gradeResponse(mcq, { selected_option: null }), { is_correct: null, marks: 0 });
    eq(gradeResponse(mcq, undefined), { is_correct: null, marks: 0 });
  });
  test('Numerical answer honours tolerance', () => {
    eq(gradeResponse(num, { numeric_answer: '9.81' }).marks, 4);
    eq(gradeResponse(num, { numeric_answer: '9.82' }).marks, 4);
    eq(gradeResponse(num, { numeric_answer: '9.83' }).marks, -1);
    eq(gradeResponse(num, { numeric_answer: '' }).marks, 0);
    eq(gradeResponse(num, { numeric_answer: 'x' }).marks, 0);
  });
  test('Exact numerical (tolerance 0) is float-safe', () => {
    eq(gradeResponse({ qtype: 'numerical', correct_numeric: 0.3, tolerance: 0 }, { numeric_answer: String(0.1 + 0.2) }).is_correct, true);
  });
  test('Answered-and-marked still counts', () => {
    eq(gradeResponse(mcq, { selected_option: 2, marked: true }).marks, 4);
  });
  test('scoreAttempt totals and subject split (full 75-question paper = 300 marks)', () => {
    const qs = Array.from({ length: 75 }, (_, i) => ({ id: `q${i}`, subject: ['physics', 'chemistry', 'mathematics'][Math.floor(i / 25)], qtype: 'mcq', correct_option: 0, marks_correct: 4, marks_incorrect: -1 }));
    const resp = {};
    qs.forEach((q, i) => { if (i % 3 === 0) resp[q.id] = { selected_option: 0 }; else if (i % 3 === 1) resp[q.id] = { selected_option: 1 }; });
    const s = scoreAttempt(qs, resp);
    eq(s.max_score, 300); eq(s.correct, 25); eq(s.incorrect, 25); eq(s.unanswered, 25); eq(s.score, 25 * 4 - 25);
    eq(s.subject_scores.physics.max, 100);
    eq(s.subject_scores.physics.correct + s.subject_scores.chemistry.correct + s.subject_scores.mathematics.correct, 25);
  });
  test('percentage', () => { eq(percentage(150, 300), 50); eq(percentage(1, 3), 33.33); eq(percentage(5, 0), 0); });
  test('rankResults uses competition ranking and ignores unsubmitted', () => {
    const r = rankResults([{ status: 'submitted', score: 10 }, { status: 'submitted', score: 20 }, { status: 'submitted', score: 20 }, { status: 'in_progress', score: null }]);
    eq(r.map((x) => x.rank), [1, 1, 3, null]);
  });
});

suite('Question palette statuses', (test) => {
  const m = { id: 'm', qtype: 'mcq' }, n = { id: 'n', qtype: 'numerical' };
  test('all five statuses', () => {
    eq(statusOf(m, undefined), STATUS.NOT_VISITED);
    eq(statusOf(m, { visited: false, selected_option: 1 }), STATUS.NOT_VISITED);
    eq(statusOf(m, { visited: true }), STATUS.NOT_ANSWERED);
    eq(statusOf(m, { visited: true, selected_option: 0 }), STATUS.ANSWERED);
    eq(statusOf(m, { visited: true, marked: true }), STATUS.MARKED);
    eq(statusOf(m, { visited: true, marked: true, selected_option: 3 }), STATUS.ANSWERED_MARKED);
    eq(statusOf(n, { visited: true, numeric_answer: '' }), STATUS.NOT_ANSWERED);
    eq(statusOf(n, { visited: true, numeric_answer: '-2.5' }), STATUS.ANSWERED);
  });
  test('counts add up to question total', () => {
    const qs = [m, n, { id: 'o', qtype: 'mcq' }];
    const c = countStatuses(qs, { m: { visited: true, selected_option: 1 }, n: { visited: true, marked: true } });
    eq(c[STATUS.ANSWERED], 1); eq(c[STATUS.MARKED], 1); eq(c[STATUS.NOT_VISITED], 1);
    eq(Object.values(c).reduce((a, b) => a + b, 0), 3);
  });
  test('isAnswered for both types', () => {
    assert(isAnswered(m, { selected_option: 0 })); assert(!isAnswered(m, {}));
    assert(isAnswered(n, { numeric_answer: '0' })); assert(!isAnswered(n, { numeric_answer: 'abc' }));
  });
});

suite('Server-anchored timer', (test) => {
  test('a wrong PC clock does not change remaining time', () => {
    const serverNow = '2027-01-10T10:00:00.000Z';
    const expires = '2027-01-10T13:00:00.000Z';
    const pcAhead = Date.parse(serverNow) + 2 * 3600e3; // PC clock 2 h fast
    const clock = createServerClock(serverNow, pcAhead);
    eq(remainingMs(expires, clock, pcAhead), 3 * 3600e3);
    eq(remainingMs(expires, clock, pcAhead + 60e3), 3 * 3600e3 - 60e3);
  });
  test('reload: new clock from server time continues, does not reset', () => {
    const expires = '2027-01-10T13:00:00.000Z';
    const c2 = createServerClock('2027-01-10T12:30:00.000Z', 0);
    eq(remainingMs(expires, c2, 0), 30 * 60e3);
  });
  test('never negative; formatting', () => {
    const c = createServerClock('2027-01-10T14:00:00.000Z', 0);
    eq(remainingMs('2027-01-10T13:00:00.000Z', c, 0), 0);
    eq(formatHMS(3 * 3600e3), '03:00:00'); eq(formatHMS(61_999), '00:01:01'); eq(formatHMS(-5), '00:00:00');
  });
});

suite('CSV export', (test) => {
  test('quotes commas, quotes and newlines', () => {
    eq(toCSV([{ a: 'x,y', b: 'say "hi"', c: 'l1\nl2' }], ['a', 'b', 'c']), 'a,b,c\r\n"x,y","say ""hi""","l1\nl2"');
  });
  test('neutralises spreadsheet formulas but keeps negative numbers', () => {
    eq(toCSV([{ a: '=HYPERLINK("x")', b: -1, c: '@cmd' }], ['a', 'b', 'c']).split('\r\n')[1], `"'=HYPERLINK(""x"")",-1,'@cmd`);
  });
});

suite(`Question paper sets (${SET_COUNT} sets × 75 questions)`, (test) => {
  const letters = 'ABCD';
  const leadingNumber = (s) => { const m = /^[+-]?\d+(\.\d+)?/.exec(String(s).trim()); return m ? m[0] : null; };
  const appearsIn = (num, text) => new RegExp(`(^|[^\\d.])${num.replace(/[.+]/g, '\\$&')}(?![\\d])`).test(text);
  const checkPaper = (p) => {
    eq(p.questions.length, 75, `${p.code} size`);
    for (const s of ['physics', 'chemistry', 'mathematics']) {
      const qs = p.questions.filter((q) => q.subject === s);
      eq(qs.length, 25, `${p.code} ${s}`);
      eq(qs.filter((q) => q.section === 'A' && q.qtype === 'mcq').length, 20, `${p.code} ${s} A`);
      eq(qs.filter((q) => q.section === 'B' && q.qtype === 'numerical').length, 5, `${p.code} ${s} B`);
    }
    const seen = new Set();
    for (const q of p.questions) {
      assert(q.content && q.solution && q.chapter && q.topic, `${p.code} Q${q.number} missing text`);
      assert(!seen.has(q.content), `${p.code} duplicate question text: ${q.content}`); seen.add(q.content);
      if (q.qtype === 'mcq') {
        eq(q.options.length, 4, `${p.code} Q${q.number} options`);
        eq(new Set(q.options).size, 4, `${p.code} Q${q.number} options must be distinct: ${q.options.join(' | ')}`);
        assert(q.correct_option >= 0 && q.correct_option <= 3, `${p.code} Q${q.number} key`);
        assert(q.answer_text.startsWith(`(${letters[q.correct_option]})`), `${p.code} Q${q.number} answer text`);
        assert(!q.options.some((o) => /NaN|undefined|Infinity/.test(o)), `${p.code} Q${q.number} bad option ${q.options}`);
        const lead = leadingNumber(q.options[q.correct_option]);
        if (lead !== null && !q.options[q.correct_option].startsWith('$')) {
          assert(appearsIn(lead, q.solution), `${p.code} Q${q.number} (${q.topic}): answer ${lead} not found in method "${q.solution}"`);
        }
      } else {
        assert(Number.isFinite(q.correct_numeric), `${p.code} Q${q.number} numeric key`);
        assert(appearsIn(fmt(q.correct_numeric), q.solution), `${p.code} Q${q.number} (${q.topic}): answer ${q.correct_numeric} not in method "${q.solution}"`);
      }
      assert(!/NaN|undefined|Infinity/.test(q.content + q.solution), `${p.code} Q${q.number} has NaN/undefined: ${q.content}`);
    }
  };
  test('codes JEE27-001 … JEE27-100 round-trip', () => {
    eq(paperCode(1), 'JEE27-001'); eq(paperCode(100), 'JEE27-100');
    eq(setNoFromCode('jee27-042'), 42); eq(setNoFromCode('JEE27-101'), null); eq(setNoFromCode('X'), null);
  });
  test('template pools are large enough for the pattern', () => {
    for (const [s, t] of Object.entries(TEMPLATES)) { assert(t.mcq.length >= 20, `${s} mcq ${t.mcq.length}`); assert(t.num.length >= 5, `${s} num ${t.num.length}`); }
  });
  test(`all ${SET_COUNT} demo-key sets are valid (structure, distinct options, key matches method)`, () => {
    for (let n = 1; n <= SET_COUNT; n++) checkPaper(generatePaper(n, { salt: DEMO_SALT }));
  });
  test(`all ${SET_COUNT} sets are also valid with a different secret key`, () => {
    for (let n = 1; n <= SET_COUNT; n++) checkPaper(generatePaper(n, { salt: 'another-secret-key-2027' }));
  });
  test('deterministic for the same key; different for another key', () => {
    eq(generatePaper(7, { salt: 'k1-abcdefghijk' }).questions.map((q) => q.content), generatePaper(7, { salt: 'k1-abcdefghijk' }).questions.map((q) => q.content));
    const a = generatePaper(7, { salt: 'k1-abcdefghijk' }).questions.map((q) => q.content + q.correct_option).join();
    const b = generatePaper(7, { salt: 'k2-abcdefghijk' }).questions.map((q) => q.content + q.correct_option).join();
    assert(a !== b, 'different keys should give different papers');
  });
  test('sets differ from each other', () => {
    const sig = (n) => generatePaper(n).questions.map((q) => q.content).join('|');
    const sigs = new Set(Array.from({ length: SET_COUNT }, (_, i) => sig(i + 1)));
    eq(sigs.size, SET_COUNT);
  });
  test('correct options are spread across A–D', () => {
    const c = [0, 0, 0, 0];
    for (let n = 1; n <= SET_COUNT; n++) generatePaper(n).questions.filter((q) => q.qtype === 'mcq').forEach((q) => c[q.correct_option]++);
    const total = c.reduce((a, b) => a + b, 0);
    assert(c.every((x) => x / total > 0.18 && x / total < 0.32), `distribution ${c}`);
  });
  test('spot-check worked answers independently', () => {
    // Recompute a few answers straight from the question text.
    let checked = 0;
    for (let n = 1; n <= SET_COUNT; n++) {
      for (const q of generatePaper(n).questions) {
        let m;
        if ((m = /\$x\^2 - (\d+)x \+ (\d+) = 0\$, then \$\\alpha \+ \\beta\$/.exec(q.content))) {
          eq(q.options[q.correct_option], fmt(Number(m[1]))); checked++;
        } else if ((m = /Three resistors of \$(\d+)\\,\\Omega\$, \$(\d+)\\,\\Omega\$ and \$(\d+)\\,\\Omega\$/.exec(q.content))) {
          eq(q.options[q.correct_option], `${Number(m[1]) + Number(m[2]) + Number(m[3])} Ω`); checked++;
        } else if ((m = /The pH of a \$10\^\{-(\d)\}\\,\\text\{M\}\$ HCl/.exec(q.content))) {
          eq(q.options[q.correct_option], m[1]); checked++;
        } else if ((m = /\\begin\{vmatrix\} (-?\d+) & (-?\d+) \\\\ (-?\d+) & (-?\d+) \\end\{vmatrix\}/.exec(q.content))) {
          eq(q.options[q.correct_option], fmt(m[1] * m[4] - m[2] * m[3])); checked++;
        } else if ((m = /\$\^\{(\d+)\}C_\{(\d+)\}\$ is ________/.exec(q.content))) {
          const f = (k) => (k <= 1 ? 1 : k * f(k - 1));
          eq(q.correct_numeric, f(+m[1]) / (f(+m[2]) * f(m[1] - m[2]))); checked++;
        }
      }
    }
    assert(checked > 50, `only ${checked} spot checks ran`);
  });
});

suite('Demo backend: full student journey (register → pay → exam → resume → submit → summary → result)', async (test) => {
  const DB_KEY = 'jee2027-demo-db-v6';
  const backupDb = localStorage.getItem(DB_KEY);
  const backupSession = sessionStorage.getItem('jee2027-demo-session');
  localStorage.removeItem(DB_KEY);
  const { createDemoApi } = await import('../js/api/demo.js');
  let api = createDemoApi();
  const email = `test${Date.now()}@demo.local`;
  let setExam, attemptId, key;

  test('registration creates a student with an auto ID', async () => {
    await api.auth.register({ email, password: 'Testing@123', full_name: 'Test Student', phone: '9876543210' });
    await rejects(api.auth.register({ email, password: 'Testing@123', full_name: 'Dup' }), /already exists/);
    await rejects(api.auth.register({ email: 'bad', password: 'Testing@123', full_name: 'X' }), /valid email/);
    const p = await api.auth.signIn(email, 'Testing@123');
    eq(p.role, 'student'); assert(/^JEE27-S\d{5}$/.test(p.student_code), p.student_code); assert(!('password' in p), 'password leaked');
  });
  test('student cannot call admin functions', async () => {
    await rejects(api.admin.dashboard(), /Admins only/);
    await rejects(api.admin.paperAnswers('JEE27-001'), /Admins only/);
  });
  test('500 paid papers (100 each of JEE, NEET, NDA Maths, NDA GAT, CUET) are listed; starting without credits is refused', async () => {
    const exams = await api.student.myExams();
    eq(exams.filter((e) => e.is_paid).length, 500);
    setExam = exams.find((e) => e.paper_code === 'JEE27-005');
    await rejects(api.student.startExam(setExam.id), /NO_CREDITS/);
  });
  test('₹100 plan gives 5 credits; failed payment gives none', async () => {
    await rejects(api.student.demoPay('PACK5', false), /failed/);
    eq((await api.student.account()).entitlement.credits, 0);
    await api.student.demoPay('PACK5', true);
    const acc = await api.student.account();
    eq(acc.entitlement.credits, 5); eq(acc.payments.filter((p) => p.status === 'paid').length, 1);
    eq(acc.plans.map((p) => p.price_paise), [10000, 50000]);
  });
  test('starting a paper uses one credit; resuming does not', async () => {
    attemptId = (await api.student.startExam(setExam.id)).attempt_id;
    eq((await api.student.account()).entitlement.credits, 4);
    eq((await api.student.startExam(setExam.id)).attempt_id, attemptId);
    eq((await api.student.account()).entitlement.credits, 4);
  });
  test('paper has 75 questions and NO answer keys or solutions', async () => {
    const p = await api.student.getPaper(attemptId);
    eq(p.questions.length, 75);
    eq(p.exam.paper_code, 'JEE27-005');
    for (const q of p.questions) assert(!('correct_option' in q) && !('correct_numeric' in q) && !('solution' in q), 'key leaked');
    assert(Date.parse(p.expires_at) - Date.parse(p.started_at) === 180 * 60000, '180-minute timer');
  });
  test('summary and result are blocked before submission', async () => {
    await rejects(api.student.attemptSummary(attemptId), /Submit/);
    await rejects(api.student.myResult(attemptId), /not been published|Result/);
  });
  test('answers save, and the paper resumes at the last question', async () => {
    const admin = createDemoApi(); // same storage; sign in as admin to read the key
    sessionStorage.setItem('jee2027-demo-session', '');
    await admin.auth.signIn('admin@demo.local', 'Admin@2027');
    key = await admin.admin.paperAnswers('JEE27-005');
    await admin.auth.signOut();
    await api.auth.signIn(email, 'Testing@123');
    const p = await api.student.getPaper(attemptId);
    // Physics: 10 correct MCQs, 5 wrong MCQs, 2 correct numericals, mark one for review without answer.
    const phy = p.questions.filter((q) => q.subject === 'physics');
    const keyFor = (q) => key.find((k) => k.content === q.content);
    for (const q of phy.filter((x) => x.qtype === 'mcq').slice(0, 10)) await api.student.saveResponse(attemptId, q.id, { selected_option: keyFor(q).correct_option });
    for (const q of phy.filter((x) => x.qtype === 'mcq').slice(10, 15)) await api.student.saveResponse(attemptId, q.id, { selected_option: (keyFor(q).correct_option + 1) % 4 });
    for (const q of phy.filter((x) => x.qtype === 'numerical').slice(0, 2)) await api.student.saveResponse(attemptId, q.id, { numeric_answer: String(keyFor(q).correct_numeric), marked: true });
    const last = phy.filter((x) => x.qtype === 'mcq')[16];
    await api.student.saveResponse(attemptId, last.id, { marked: true });
    const again = await api.student.getPaper(attemptId);
    eq(again.last_question_id, last.id, 'resume point');
    eq(again.responses.length, 18);
  });
  test('invalid question / not-own attempt are refused', async () => {
    await rejects(api.student.saveResponse(attemptId, 'nope', { selected_option: 1 }), /not part/);
    await rejects(api.student.getPaper('not-my-attempt'), /not found/);
  });
  test('submit scores correctly and is idempotent', async () => {
    await api.student.submit(attemptId);
    await api.student.submit(attemptId); // duplicate submission ignored
    await rejects(api.student.saveResponse(attemptId, key[0].id ?? 'x', { selected_option: 1 }), /already submitted|not part/);
    const r = await api.student.myResult(attemptId); // paper sets publish results immediately
    eq(r.correct, 12); eq(r.incorrect, 5); eq(r.unanswered, 58);
    eq(r.score, 12 * 4 - 5); eq(r.max_score, 300); eq(r.subject_scores.physics.score, 43); eq(r.rank, 1);
    assert(r.questions.every((q) => 'correct_option' in q && 'solution' in q), 'solutions shown after publication');
  });
  test('post-submission summary lists every question with status and own answer', async () => {
    const s = await api.student.attemptSummary(attemptId);
    eq(s.questions.length, 75);
    eq(s.questions.filter((q) => q.selected_option !== null || q.numeric_answer !== null).length, 17);
    eq(s.questions.filter((q) => q.marked).length, 3);
    eq(s.questions.filter((q) => !q.visited).length, 57);
  });
  test('expired attempt is auto-submitted on next access (timer cannot be dodged)', async () => {
    const other = (await api.student.myExams()).find((e) => e.paper_code === 'JEE27-006');
    const id = (await api.student.startExam(other.id)).attempt_id;
    const db = JSON.parse(localStorage.getItem(DB_KEY));
    db.attempts.find((a) => a.id === id).expires_at = new Date(Date.now() - 60000).toISOString();
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    api = createDemoApi();
    const p = await api.student.getPaper(id);
    eq(p.status, 'submitted'); eq(p.questions.length, 0);
    const ex = (await api.student.myExams()).find((e) => e.id === other.id);
    eq(ex.attempt.status, 'submitted');
  });
  test('UPI: payment waits for admin approval; UTR checks; approve adds credits; reject adds none', async () => {
    const before = (await api.student.account()).entitlement.credits;
    await rejects(api.student.submitUpiPayment('PACK5', '12ab'), /UTR/);
    await rejects(api.student.submitUpiPayment('PACK5', '4123-4567-8901'), /UTR/);
    const utr = String(Date.now()).slice(-12).padStart(12, '7');
    const id = await api.student.submitUpiPayment('PACK5', ` ${utr} `);
    await rejects(api.student.submitUpiPayment('PACK5', utr), /already been submitted/);
    await rejects(api.admin.reviewUpiPayment(id, true), /Admins only/);
    let acc = await api.student.account();
    eq(acc.entitlement.credits, before, 'no credits before approval');
    eq(acc.payments.find((p) => p.id === id).status, 'pending');
    const rejUtr = `${utr.slice(0, 11)}${(Number(utr.slice(-1)) + 1) % 10}`;
    const rejId = await api.student.submitUpiPayment('PACK5', rejUtr);

    await api.auth.signOut();
    await api.auth.signIn('admin@demo.local', 'Admin@2027');
    const list = await api.admin.listPayments();
    eq(list.find((p) => p.id === id).utr, utr);
    await api.admin.reviewUpiPayment(id, true, 'seen in bank');
    await rejects(api.admin.reviewUpiPayment(id, true), /already paid/);
    await api.admin.reviewUpiPayment(rejId, false, 'UTR not found');
    assert((await api.admin.auditLog()).some((l) => l.action === 'upi_approved'), 'audit entry');
    await api.auth.signOut();
    await api.auth.signIn(email, 'Testing@123');

    acc = await api.student.account();
    eq(acc.entitlement.credits, before + 5, 'approved plan adds 5 credits');
    eq(acc.payments.find((p) => p.id === rejId).status, 'rejected');
    eq(acc.payments.find((p) => p.id === rejId).review_note, 'UTR not found');
  });
  test('UPI link and QR code are built for the configured UPI ID', async () => {
    const { upiLink, qrSvg, UPI_ID, UPI_ENABLED } = await import('../js/lib/upi.js');
    assert(UPI_ENABLED, 'UPI ID in js/config.js looks invalid');
    const link = upiLink({ amountPaise: 10000, note: 'JEE27 PACK5 JEE27-S00001' });
    const q = new URLSearchParams(link.split('?')[1]);
    eq(link.startsWith('upi://pay?'), true); eq(q.get('pa'), UPI_ID); eq(q.get('am'), '100.00'); eq(q.get('cu'), 'INR');
    eq(q.get('tn'), 'JEE27 PACK5 JEE27-S00001');
    const svg = await qrSvg(link);
    assert(svg.querySelector('path').getAttribute('d').length > 500, 'QR drawn');
  });
  test('₹500 Unlimited plan: papers no longer use credits', async () => {
    await api.student.demoPay('UNLIMITED', true);
    const before = (await api.student.account()).entitlement;
    eq(before.unlimited, true);
    const e3 = (await api.student.myExams()).find((e) => e.paper_code === 'JEE27-077');
    await api.student.startExam(e3.id);
    eq((await api.student.account()).entitlement.credits, before.credits);
    await rejects(api.student.demoPay('PACK5', true), /already have/);
  });
  test('disabled student cannot sign in', async () => {
    await api.auth.signOut();
    await api.auth.signIn('admin@demo.local', 'Admin@2027');
    const s = (await api.admin.listStudents()).find((x) => x.email === email);
    await api.admin.setStudentDisabled(s.id, true);
    const log = await api.admin.auditLog();
    assert(log.some((l) => l.action === 'disable'), 'audit entry');
    await api.auth.signOut();
    await rejects(api.auth.signIn(email, 'Testing@123'), /disabled/);
  });
  test('cleanup: restore your own demo data', () => {
    if (backupDb === null) localStorage.removeItem(DB_KEY); else localStorage.setItem(DB_KEY, backupDb);
    if (backupSession === null) sessionStorage.removeItem('jee2027-demo-session'); else sessionStorage.setItem('jee2027-demo-session', backupSession);
  });
});

suite('Help guide chatbot', (test) => {
  test('reads paper codes in many forms', () => {
    eq(parsePaperNo('where is JEE27-014'), 14);
    eq(parsePaperNo('jee 27 7'), 7);
    eq(parsePaperNo('open paper 100'), 100);
    eq(parsePaperNo('set no. 3 please'), 3);
    eq(parsePaperNo('paper 0'), null);
    eq(parsePaperNo('paper 101'), null);
    eq(parsePaperNo('I scored 250 marks'), null);
    eq(codeOf(5), 'JEE27-005');
  });
  test('understands common student questions', () => {
    const cases = {
      'where is my test': 'find', 'help me find my test': 'find', 'i cant locate my paper': 'find',
      'I am new, how do I start': 'newbie', 'how to register': 'newbie',
      'how do I pay': 'pay', 'payment pending since morning': 'pay', 'where do I enter UTR number': 'pay', 'what is the price': 'pay',
      'my internet went off during the exam': 'resume', 'resume my test': 'resume',
      'negative marking?': 'pattern', 'keyboard shortcuts': 'palette', 'how to mark for review': 'palette',
      'answer key': 'results', 'when will result come': 'results', 'show my history': 'results',
      'how much time do I get': 'timer', 'I want to talk to Namit': 'contact', 'phone number': 'contact',
      'forgot password': 'login', 'hello': 'greet', 'hi where is my test': 'find', 'thanks': 'thanks',
      'who made this site': 'about', 'JEE27-020': 'code', 'asdfgh': 'unknown',
    };
    for (const [q, want] of Object.entries(cases)) eq(intentOf(q), want, `"${q}"`);
  });
  test('visitors are told to sign in; students get a lookup of their own papers', () => {
    const anon = reply('where is my test', { role: null });
    assert(!anon.lookup, 'no lookup for visitors');
    assert(anon.actions.some((a) => a.route === '/login'), 'offers sign in');
    const stu = reply('where is my test', { role: 'student' });
    eq(stu.lookup, { type: 'mine' });
    eq(reply('paper 14', { role: 'student' }).lookup, { type: 'code', no: 14 });
    assert(!reply('paper 14', { role: null }).lookup, 'no lookup for visitors by code');
  });
  test('contact reply carries the owner\'s phone and email', () => {
    const r = reply('contact', {});
    assert(r.lines.join(' ').includes(OWNER.phoneDisplay), 'phone shown');
    assert(r.lines.join(' ').includes(OWNER.email), 'email shown');
    eq(OWNER.phone, '9325735442'); eq(OWNER.email, 'namitshukla008@gmail.com');
    eq(telLink(), 'tel:+919325735442');
    eq(mailLink('A&B', 'x y'), 'mailto:namitshukla008@gmail.com?subject=A%26B&body=x%20y');
  });
  test('every reply has text, and button routes are real pages', () => {
    const known = /^\/(about|contact|login|register|forgot|student(\/(plans|papers|history))?|admin\/(exams|answers(\/JEE27-\d{3})?))$/;
    for (const q of ['hi', 'find', 'new', 'pay', 'resume', 'result', 'timer', 'palette', 'pattern', 'contact', 'about this', 'password', 'zzz', 'paper 9'])
      for (const role of [null, 'student', 'admin']) {
        const r = reply(q, { role });
        assert(r.lines.length > 0, `${q}/${role} has text`);
        for (const a of r.actions) assert(a.ask || a.href || known.test(a.route), `${q}/${role} route ${a.route}`);
      }
  });
  test('describeMine: resume, start, no credits, completed, missing', () => {
    const stateOf = (e) => e._st;
    const mk = (n, st, extra = {}) => ({ id: 'e' + n, paper_code: codeOf(n), is_paid: true, unlocked: false, _st: st, attempt: st === 'available' ? null : { id: 'a' + n }, results_published: false, ...extra });
    const exams = [mk(1, 'in_progress'), mk(2, 'completed', { results_published: true }), mk(3, 'available'), mk(4, 'completed')];
    const credits = { entitlement: { credits: 2, unlimited: false } };
    const none = { entitlement: { credits: 0, unlimited: false } };
    const all = describeMine(exams, credits, { stateOf });
    assert(all.actions[0].route === '/attempt/a1', 'resume first');
    assert(all.lines.join(' ').includes('JEE27-001'), 'names in-progress paper');
    eq(describeMine(exams, credits, { stateOf, no: 1 }).actions[0].route, '/attempt/a1');
    eq(describeMine(exams, credits, { stateOf, no: 2 }).actions[0].route, '/student/result/a2');
    eq(describeMine(exams, credits, { stateOf, no: 4 }).actions[0].route, '/student/summary/a4');
    eq(describeMine(exams, credits, { stateOf, no: 3 }).actions[0].route, '/student/exam/e3');
    eq(describeMine(exams, none, { stateOf, no: 3 }).actions[0].route, '/student/plans');
    eq(describeMine(exams, credits, { stateOf, no: 50 }).actions[0].route, '/student/papers');
  });
  test('describeMine on real demo data only sees the signed-in student\'s papers', async () => {
    const { createDemoApi } = await import('../js/api/demo.js');
    const api = createDemoApi();
    const prevSession = sessionStorage.getItem('jee2027-demo-session');
    const { examState } = await import('../js/views/student/home.js');
    await api.auth.signIn('student1@demo.local', 'Student@2027');
    const exams = await api.student.myExams();
    const r = describeMine(exams, await api.student.account(), { stateOf: examState });
    assert(r.lines.length >= 2 && r.actions.some((a) => a.route === '/student/papers'), 'summary + papers button');
    const one = describeMine(exams, await api.student.account(), { stateOf: examState, no: 1 });
    assert(one.actions.length === 1, 'one action for JEE27-001');
    await api.auth.signOut();
    if (prevSession) sessionStorage.setItem('jee2027-demo-session', prevSession);
  });
});

// =====================================================================
// Phase 1: language choice and study details (board, class, subjects ...)
// =====================================================================
const L = SEED_LOOKUPS;
const GOOD = { preferred_language: 'en', country_code: 'IN', state_code: 'UP', board_code: 'CBSE', class_level: 12, subject_combo: 'PCM', study_medium: 'en', academic_year: '2026-27' };
const waitFor = async (cond, ms = 3000) => { const t0 = Date.now(); while (!cond()) { if (Date.now() - t0 > ms) throw new AssertionError('timed out waiting'); await new Promise((r) => setTimeout(r, 20)); } };
const pick = (sel, value) => { sel.value = String(value); sel.dispatchEvent(new Event('change', { bubbles: true })); };
const optionValues = (sel) => [...sel.options].map((o) => o.value).filter(Boolean);
const LANG_KEY = 'app-lang';

suite('Phase 1: English / Hindi text', (test) => {
  test('every text key exists in both languages and none is empty', () => {
    eq(LANGS, ['en', 'hi']);
    const en = Object.keys(TEXT.en).sort(), hi = Object.keys(TEXT.hi).sort();
    eq(hi, en, 'same keys');
    for (const l of LANGS) for (const k of en) assert(String(TEXT[l][k]).trim().length > 0, `${l}:${k} empty`);
    for (const k of en) if (k.startsWith('err.') || k.startsWith('hub.') || k.startsWith('reg.')) {
      // Hindi text must really be Hindi (Devanagari letters), not a copy of the English.
      if (!['lang.change'].includes(k)) assert(/[\u0900-\u097F]/.test(TEXT.hi[k]), `hi:${k} is not in Hindi`);
    }
  });
  test('every study-rule error has English and Hindi text', () => {
    for (const code of Object.keys(STUDY_ERRORS)) { assert(TEXT.en[`err.${code}`], code); assert(TEXT.hi[`err.${code}`], code); eq(TEXT.en[`err.${code}`], STUDY_ERRORS[code], `same words as the database for ${code}`); }
  });
  test('t() fills {values}, falls back to English, then to the key', () => {
    eq(t('hub.hello', { name: 'Asha' }, 'en'), 'Hello, Asha');
    eq(t('hub.hello', { name: 'Asha' }, 'hi'), 'नमस्ते, Asha');
    eq(t('hub.hello', { name: 'Asha' }, 'fr'), 'Hello, Asha');
    eq(t('no.such.key', {}, 'hi'), 'no.such.key');
  });
  test('setLang saves the choice on this device and sets <html lang>; unknown codes become English', () => {
    const before = localStorage.getItem(LANG_KEY);
    try {
      localStorage.removeItem(LANG_KEY); eq(storedLang(), null);
      eq(setLang('hi'), 'hi'); eq(storedLang(), 'hi'); eq(document.documentElement.lang, 'hi'); eq(getLang(), 'hi');
      eq(setLang('xx'), 'en'); eq(storedLang(), 'en');
    } finally { if (before) setLang(before); else { localStorage.removeItem(LANG_KEY); setLang('en'); localStorage.removeItem(LANG_KEY); } }
  });
  test('nameOf picks the Hindi name only for Hindi', () => {
    const cbse = L.education_boards.find((b) => b.code === 'CBSE');
    eq(nameOf(cbse, 'en'), cbse.name_en); eq(nameOf(cbse, 'hi'), cbse.name_hi); eq(nameOf(null, 'hi'), '');
  });
});

suite('Phase 1: study details rules', (test) => {
  test('lookup lists are clean: unique codes, Hindi names, CBSE is the only pilot board, one current year', () => {
    for (const [name, list] of Object.entries(L)) {
      const codes = list.map((x) => x.code);
      eq(new Set(codes).size, codes.length, `${name} codes unique`);
    }
    eq(L.states.length, 36, '28 states + 8 union territories');
    for (const r of [...L.states, ...L.education_boards, ...L.subject_combinations]) assert(/[\u0900-\u097F]/.test(r.name_hi) || /^[A-Z/ ()]+$/.test(r.name_hi), `${r.code} Hindi name`);
    for (const b of L.education_boards) if (b.state_code) assert(L.states.some((s) => s.code === b.state_code), `${b.code} state exists`);
    eq(L.education_boards.filter((b) => b.content_status === 'pilot').map((b) => b.code), ['CBSE']);
    eq(L.academic_years.filter((y) => y.is_current).length, 1);
    for (const c of L.subject_combinations) assert(c.subjects.length && c.class_levels.length, c.code);
  });
  test('a full CBSE Class 12 PCM profile passes and comes back clean', () => {
    const r = validateStudyProfile({ ...GOOD, class_level: '12', state_code: ' UP ' }, L);
    assert(r.ok, r.message); eq(r.value, { ...GOOD });
    assert(isStudyProfileComplete(r.value)); assert(!isStudyProfileComplete({ ...r.value, board_code: null }));
  });
  test('subject group must fit the class (Class 10 = Science and Maths; 11/12 = PCM, PCB, PCMB)', () => {
    eq(validateStudyProfile({ ...GOOD, class_level: 10, subject_combo: 'PCM' }, L).code, 'combo');
    eq(validateStudyProfile({ ...GOOD, class_level: 11, subject_combo: 'SCI10' }, L).code, 'combo');
    assert(validateStudyProfile({ ...GOOD, class_level: 10, subject_combo: 'SCI10' }, L).ok);
    for (const c of ['PCM', 'PCB', 'PCMB']) assert(validateStudyProfile({ ...GOOD, class_level: 11, subject_combo: c }, L).ok, c);
    eq(combosForClass(L, 10).map((c) => c.code), ['SCI10']);
    eq(combosForClass(L, '12').map((c) => c.code), ['PCM', 'PCB', 'PCMB']);
  });
  test('a state board must match the state; national boards and "Other State Board" fit any state', () => {
    eq(validateStudyProfile({ ...GOOD, board_code: 'MH_SB' }, L).code, 'board_state');
    assert(validateStudyProfile({ ...GOOD, board_code: 'MH_SB', state_code: 'MH' }, L).ok);
    for (const b of ['CBSE', 'CISCE', 'NIOS', 'OTHER_SB']) assert(validateStudyProfile({ ...GOOD, board_code: b, state_code: 'KL' }, L).ok, b);
    const up = boardsForState(L, 'UP').map((b) => b.code);
    assert(up.includes('UP_SB') && up.includes('CBSE') && up.includes('OTHER_SB') && !up.includes('MH_SB'), up.join());
  });
  test('each missing or wrong field gives its own error', () => {
    const cases = [['state_code', '', 'state'], ['state_code', 'XX', 'state'], ['board_code', '', 'board'], ['board_code', 'NOPE', 'board'],
      ['class_level', '9', 'class'], ['class_level', '', 'class'], ['subject_combo', '', 'combo'], ['study_medium', 'fr', 'medium'],
      ['study_medium', '', 'medium'], ['academic_year', '1999-00', 'year'], ['preferred_language', 'fr', 'lang'], ['country_code', 'US', 'country']];
    for (const [f, v, code] of cases) eq(validateStudyProfile({ ...GOOD, [f]: v }, L).code, code, `${f}=${v}`);
    assert(!validateStudyProfile({}, L).ok);
  });
  test('an inactive board or year is refused', () => {
    const L2 = { ...L, education_boards: L.education_boards.map((b) => (b.code === 'CBSE' ? { ...b, is_active: false } : b)) };
    eq(validateStudyProfile(GOOD, L2).code, 'board');
    const L3 = { ...L, academic_years: L.academic_years.map((y) => ({ ...y, is_active: false })) };
    eq(validateStudyProfile(GOOD, L3).code, 'year');
  });
  test('hasStudyInput tells an old JEE-only sign-up apart', () => {
    assert(!hasStudyInput({ country_code: 'IN', preferred_language: 'hi' })); assert(hasStudyInput({ board_code: 'CBSE' }));
  });
});

suite('Phase 1: demo backend applies the same rules', async (test) => {
  const { createDemoApi } = await import('../js/api/demo.js');
  const api = createDemoApi();
  const prevSession = sessionStorage.getItem('jee2027-demo-session');
  const mail = () => `p1-${Math.random().toString(36).slice(2, 9)}@demo.local`;
  test('lookups can be read before sign-in', async () => {
    await api.auth.signOut();
    const lk = await api.lookups.academic();
    eq(lk.states.length, 36); eq(lk.education_boards[0].code, 'CBSE'); eq(lk.subject_combinations.map((c) => c.code), ['SCI10', 'PCM', 'PCB', 'PCMB']);
  });
  test('registration saves language and study details', async () => {
    const email = mail();
    await api.auth.register({ email, password: 'Secret@123', full_name: 'Phase One', ...GOOD, preferred_language: 'hi', board_code: 'UP_SB', subject_combo: 'PCB' });
    const p = await api.auth.signIn(email, 'Secret@123');
    eq([p.preferred_language, p.state_code, p.board_code, p.class_level, p.subject_combo, p.study_medium, p.academic_year, p.role],
      ['hi', 'UP', 'UP_SB', 12, 'PCB', 'en', '2026-27', 'student']);
    assert(p.study_profile_updated_at, 'time saved'); assert(!('password' in p), 'no password in profile');
    await api.auth.signOut();
  });
  test('registration with a wrong subject group is refused by the backend and creates no account', async () => {
    const email = mail();
    await rejects(api.auth.register({ email, password: 'Secret@123', full_name: 'Bad Combo', ...GOOD, class_level: 10, subject_combo: 'PCM' }), /subject group/);
    await rejects(api.auth.signIn(email, 'Secret@123'), /Invalid/);
    await rejects(api.auth.register({ email, password: 'Secret@123', full_name: 'Bad Board', ...GOOD, board_code: 'MH_SB' }), /another state/);
    await rejects(api.auth.register({ email, password: 'Secret@123', full_name: 'Bad Lang', preferred_language: 'fr' }), /English or Hindi/);
  });
  test('old JEE-only registration (no study details) still works; Board Study then asks for details', async () => {
    const email = mail();
    await api.auth.register({ email, password: 'Secret@123', full_name: 'JEE Only' });
    const p = await api.auth.signIn(email, 'Secret@123');
    eq([p.preferred_language, p.country_code, p.board_code, p.class_level], ['en', 'IN', null, null]);
    assert(!isStudyProfileComplete(p));
    const exams = await api.student.myExams();
    assert(exams.some((e) => e.paper_code === 'JEE27-001'), 'JEE papers still listed');
    await api.auth.signOut();
  });
  test('a student can change their own study details; wrong ones are refused and nothing changes', async () => {
    await rejects(api.student.updateStudyProfile(GOOD), /Not signed in/);
    await api.auth.signIn('student2@demo.local', 'Student@2027');
    const before = await api.auth.currentProfile();
    assert(!isStudyProfileComplete(before), 'student2 starts without study details');
    await rejects(api.student.updateStudyProfile({ ...GOOD, class_level: 13 }), /Class 10, 11 or 12/);
    eq((await api.auth.currentProfile()).class_level, null, 'unchanged after refusal');
    const after = await api.student.updateStudyProfile({ ...GOOD, board_code: 'CISCE', class_level: 11, subject_combo: 'PCMB', role: 'admin', student_code: 'HACK', compensatory_time: false });
    eq([after.board_code, after.class_level, after.subject_combo], ['CISCE', 11, 'PCMB']);
    eq([after.role, after.student_code, after.compensatory_time], ['student', before.student_code, true], 'protected fields untouched');
    await api.auth.signOut();
  });
  test('language can be saved on the profile; only en or hi', async () => {
    await api.auth.signIn('student1@demo.local', 'Student@2027');
    eq((await api.student.setLanguage('hi')).preferred_language, 'hi');
    await rejects(api.student.setLanguage('ta'), /English or Hindi/);
    eq((await api.student.setLanguage('en')).preferred_language, 'en');
    const p = await api.auth.currentProfile();
    assert(isStudyProfileComplete(p) && p.board_code === 'CBSE' && p.class_level === 12, 'demo student1 has sample CBSE Class 12 details');
    await api.auth.signOut();
    if (prevSession) sessionStorage.setItem('jee2027-demo-session', prevSession);
  });
});

// Screen tests drive the real pages (language screen, registration, student home,
// study details) with the in-browser demo backend. They are skipped when Supabase
// is configured, so they never create accounts in the real database.
suite('Phase 1: screens, end to end (demo mode)', async (test) => {
  const { api, IS_DEMO } = await import('../js/api/index.js');
  if (!IS_DEMO) {
    out.append(Object.assign(document.createElement('div'), { className: 't', textContent: 'SKIPPED: screen tests need demo mode (Supabase is set in js/config.js).' }));
    return;
  }
  const box = () => { const d = document.createElement('div'); document.body.append(d); return d; };
  const prevLang = localStorage.getItem(LANG_KEY);
  const prevSession = sessionStorage.getItem('jee2027-demo-session');
  const restore = async () => {
    await api.auth.signOut();
    if (prevLang) setLang(prevLang); else { setLang('en'); localStorage.removeItem(LANG_KEY); }
    if (prevSession) sessionStorage.setItem('jee2027-demo-session', prevSession);
  };

  test('language screen: choosing Hindi previews it, saves it and goes to the page the visitor wanted', async () => {
    const { default: languageScreen, AFTER_LANG_KEY } = await import('../js/views/language.js');
    localStorage.removeItem(LANG_KEY);
    sessionStorage.setItem(AFTER_LANG_KEY, '/register');
    const root = box(); let went = null;
    await languageScreen(root, { profile: null, navigate: (p) => { went = p; } });
    const [en, hi] = root.querySelectorAll('.lang-btn');
    eq(en.getAttribute('aria-pressed'), 'true', 'English is the default');
    hi.click();
    eq(hi.getAttribute('aria-pressed'), 'true'); eq(root.querySelector('h1').textContent, 'अपनी भाषा चुनें');
    assert(storedLang() === null, 'nothing saved before Continue');
    root.querySelector('.btn-accent').click();
    await waitFor(() => went);
    eq(went, '/register'); eq(storedLang(), 'hi'); eq(document.documentElement.lang, 'hi');
    eq(sessionStorage.getItem(AFTER_LANG_KEY), null, 'one-time redirect cleared');
    root.remove(); await restore();
  });

  test('registration in Hindi: lists follow state and class, wrong input is stopped, and the account gets every detail', async () => {
    const { register } = await import('../js/views/auth.js');
    setLang('hi');
    const root = box();
    await register(root);
    const form = root.querySelector('form');
    eq(form.querySelector('h1').textContent, 'अपना विद्यार्थी खाता बनाएँ');
    const $ = (n) => form.querySelector(`[name="${n}"]`);
    const email = `ui-${Math.random().toString(36).slice(2, 9)}@demo.local`;
    $('full_name').value = 'Screen Test'; $('email').value = email; $('password').value = 'Secret@123'; $('confirm').value = 'Secret@123';
    // Board list follows the state: Maharashtra's board leaves when the state is Uttar Pradesh.
    pick($('state_code'), 'MH'); pick($('board_code'), 'MH_SB');
    pick($('state_code'), 'UP');
    eq($('board_code').value, '', 'Maharashtra board cleared for Uttar Pradesh');
    assert(!optionValues($('board_code')).includes('MH_SB') && optionValues($('board_code')).includes('UP_SB'));
    pick($('board_code'), 'CBSE');
    // Subject list follows the class.
    pick($('class_level'), 10); eq(optionValues($('subject_combo')), ['SCI10']); eq($('subject_combo').value, 'SCI10', 'Class 10 group chosen for the student');
    pick($('class_level'), 12); eq(optionValues($('subject_combo')), ['PCM', 'PCB', 'PCMB']); eq($('subject_combo').value, '', 'Class 10 group cleared');
    eq($('study_medium').value, 'hi', 'medium starts as the chosen language'); eq($('academic_year').value, '2026-27', 'current year preselected');
    const err = form.querySelector('.form-error');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.click();
    eq(err.hidden, false); eq(err.textContent, TEXT.hi['err.combo'], 'subject group is required');
    pick($('subject_combo'), 'PCB');
    submitBtn.click();
    eq(err.textContent, TEXT.hi['err.agree'], 'fair-use box is required');
    form.querySelector('[name="agree"]').checked = true;
    let signedIn = false; const onIn = () => { signedIn = true; };
    document.addEventListener('app:signed-in', onIn);
    submitBtn.click();
    await waitFor(() => signedIn);
    document.removeEventListener('app:signed-in', onIn);
    const p = await api.auth.currentProfile();
    eq([p.email, p.preferred_language, p.state_code, p.board_code, p.class_level, p.subject_combo, p.study_medium, p.academic_year],
      [email, 'hi', 'UP', 'CBSE', 12, 'PCB', 'hi', '2026-27']);
    root.remove(); await restore();
  });

  test('student home: CBSE student sees every section and a link to Board Study; a student without details is asked for them', async () => {
    const { default: hub } = await import('../js/views/student/hub.js');
    setLang('en');
    await api.auth.signIn('student1@demo.local', 'Student@2027');
    let root = box();
    await hub(root, { profile: await api.auth.currentProfile(), navigate: () => {} });
    eq([...root.querySelectorAll('[data-section]')].map((s) => s.dataset.section), ['board', 'jee', 'neet', 'nda', 'exams', 'tests', 'classes', 'results']);
    eq(root.querySelector('[data-test="open-board"]').getAttribute('href'), '#/board', 'CBSE student can open Board Study');
    eq(root.querySelector('[data-test="open-jee"]').getAttribute('href'), '#/student', 'JEE Main dashboard link unchanged');
    eq(root.querySelector('[data-test="open-neet"]').getAttribute('href'), '#/student/neet');
    eq(root.querySelector('[data-test="open-nda"]').getAttribute('href'), '#/student/nda');
    eq(root.querySelector('[data-test="open-exams"]').getAttribute('href'), '#/exams');
    assert(root.textContent.includes('Class 12') && root.textContent.includes('PCM'), 'summary shows class and subjects');
    root.remove();
    await api.auth.signOut();
    const email2 = `hub-${Math.random().toString(36).slice(2, 9)}@demo.local`;
    await api.auth.register({ email: email2, password: 'Secret@123', full_name: 'No Details' });
    await api.auth.signIn(email2, 'Secret@123');
    root = box();
    await hub(root, { profile: await api.auth.currentProfile(), navigate: () => {} });
    assert(root.querySelector('[data-test="add-profile"]'), 'asks for study details');
    assert(!root.querySelector('[data-test="board-note"]'), 'no board note yet');
    root.remove(); await restore();
  });

  test('study details page: student adds board details and switches to Hindi; home then shows them', async () => {
    const { studyDetails, default: hub } = await import('../js/views/student/hub.js');
    setLang('en');
    const email = `sd-${Math.random().toString(36).slice(2, 9)}@demo.local`;
    await api.auth.register({ email, password: 'Secret@123', full_name: 'Study Details' });
    await api.auth.signIn(email, 'Secret@123');
    const root = box(); let went = null; let refreshed = 0;
    await studyDetails(root, { profile: await api.auth.currentProfile(), refreshProfile: async () => { refreshed++; }, navigate: (p) => { went = p; } });
    const $ = (n) => root.querySelector(`[name="${n}"]`);
    const submitBtn = root.querySelector('button[type="submit"]');
    submitBtn.click();
    eq(root.querySelector('.form-error').textContent, TEXT.en['err.state'], 'empty form is stopped');
    pick($('preferred_language'), 'hi'); pick($('state_code'), 'RJ'); pick($('board_code'), 'RJ_SB'); pick($('class_level'), 10);
    pick($('study_medium'), 'hi');
    submitBtn.click();
    await waitFor(() => went);
    eq(went, '/home'); eq(refreshed, 1); eq(storedLang(), 'hi');
    const p = await api.auth.currentProfile();
    eq([p.preferred_language, p.state_code, p.board_code, p.class_level, p.subject_combo, p.study_medium], ['hi', 'RJ', 'RJ_SB', 10, 'SCI10', 'hi']);
    root.remove();
    const home = box();
    await hub(home, { profile: p, navigate: () => {} });
    assert(home.querySelector('[data-section="board"] h2').textContent === 'बोर्ड की पढ़ाई', 'home in Hindi');
    assert(home.querySelector('[data-test="board-note"]').textContent.includes('CBSE के बाद'), 'non-pilot board note');
    assert(!home.querySelector('[data-test="open-board"]'), 'no Board Study link for a board without content');
    home.remove(); await restore();
  });
});

// The official CBSE 2026-27 numbers, typed separately from the content files so a slip in one is caught.
const CBSE_2026 = { 'science-10': [13, 80], 'mathematics-10': [15, 80], 'physics-11': [14, 70], 'chemistry-11': [9, 70], 'mathematics-11': [14, 80],
  'biology-11': [19, 70], 'physics-12': [14, 70], 'chemistry-12': [10, 70], 'mathematics-12': [13, 80], 'biology-12': [13, 70] };
const courseOf = (key) => { const [s, c] = key.split('-'); return loadCourse('CBSE', s, Number(c)); };

suite('Phase 2: CBSE study content', (test) => {
  test('all 10 courses load with the official number of chapters, and their marks add up to the paper total', async () => {
    eq([...COURSE_KEYS].sort(), Object.keys(CBSE_2026).sort());
    for (const key of COURSE_KEYS) {
      const c = await courseOf(key);
      eq(`${c.subject}-${c.class_level}`, key);
      eq([chaptersOf(c).length, c.total], CBSE_2026[key], key);
      eq(c.marks.reduce((a, [, m]) => a + m, 0), c.total, `${key} marks`);
    }
  });
  test('every chapter has a number, a name, topics and at least 4 key points; names are not repeated', async () => {
    for (const key of COURSE_KEYS) {
      const list = chaptersOf(await courseOf(key));
      eq(list.map((c) => c.no), list.map((_, i) => i + 1), key);
      eq(new Set(list.map((c) => c.name)).size, list.length, `${key} names`);
      for (const c of list) assert(c.name && c.topics.length && c.notes.length >= 4, `${key} ${c.no}`);
    }
  });
  test('every formula has a label, a value and closed $ signs; notes hold no HTML', async () => {
    for (const key of COURSE_KEYS) for (const c of chaptersOf(await courseOf(key))) {
      for (const f of c.formulas) {
        assert(f.label && f.tex, `${key} ${c.no}: ${f.label}`);
        for (const s of [f.label, f.tex]) eq((s.match(/\$/g) || []).length % 2, 0, `${key} ${c.no}: ${s}`);
      }
      assert(!/<\/?[a-z]+[ >]/i.test([...c.notes, ...c.topics].join(' ')), `${key} ${c.no} HTML`);
    }
  });
  test('every course links to the official CBSE document and its session', async () => {
    for (const key of COURSE_KEYS) {
      const { source } = await courseOf(key);
      assert(source.url.startsWith('https://cbseacademic.nic.in/') && source.url.endsWith('.pdf'), key); eq(source.session, '2026-27');
    }
  });
  test('the four Class 10 Science names not listed by CBSE, and unclear points, are marked', async () => {
    const list = chaptersOf(await courseOf('science-10'));
    for (const n of [9, 10, 11, 12]) eq(list[n - 1].name_source, 'ncert', list[n - 1].name);
    assert(list.find((c) => c.name === 'Heredity').check, 'Heredity exam note');
  });
  test('content exists only for CBSE and known subjects', async () => {
    assert(hasContent('CBSE') && !hasContent('UP_SB') && !hasContent('constructor') && !hasContent(null));
    eq(await loadCourse('UP_SB', 'physics', 12), null); eq(await loadCourse('CBSE', 'physics', 10), null); eq(await loadCourse('CBSE', 'history', 12), null);
  });
  test('subjects follow the student group; state tells what is missing', () => {
    eq(subjectsOf({ subject_combo: 'PCB' }, L), ['physics', 'chemistry', 'biology']); eq(subjectsOf({ subject_combo: 'SCI10' }, L), ['science', 'mathematics']); eq(subjectsOf(null, L), []);
    eq(boardStudyState(GOOD), 'ok'); eq(boardStudyState({ ...GOOD, board_code: 'CISCE' }), 'board'); eq(boardStudyState({}), 'profile'); eq(boardStudyState(null), 'profile');
  });
  test('findChapter gives neighbours and refuses wrong numbers', async () => {
    const c = await courseOf('physics-12');
    const first = findChapter(c, '1'), last = findChapter(c, 14);
    eq([first.prev, first.next.no, last.prev.no, last.next], [null, 2, 13, null]);
    for (const bad of ['0', '15', '-1', '1.5', 'abc', '', undefined]) eq(findChapter(c, bad), null, String(bad));
  });
});

suite('Phase 2: Board Study screens', async (test) => {
  const board = await import('../js/views/student/board.js');
  const { IS_DEMO } = await import('../js/api/index.js');
  if (!IS_DEMO) return;
  const prevLang = localStorage.getItem(LANG_KEY);
  const show = async (view, profile, params = {}, lang = 'en') => {
    setLang(lang);
    const root = document.createElement('div');
    await view(root, { profile, params, navigate: () => {} });
    if (prevLang) setLang(prevLang); else { setLang('en'); localStorage.removeItem(LANG_KEY); }
    return root;
  };
  test('subjects page shows only the subjects of the class and group', async () => {
    const subs = (r) => [...r.querySelectorAll('[data-subject]')].map((x) => x.dataset.subject);
    eq(subs(await show(board.default, { ...GOOD, subject_combo: 'PCM' })), ['physics', 'chemistry', 'mathematics']);
    eq(subs(await show(board.default, { ...GOOD, class_level: 11, subject_combo: 'PCMB' })), ['physics', 'chemistry', 'mathematics', 'biology']);
    eq(subs(await show(board.default, { ...GOOD, class_level: 10, subject_combo: 'SCI10' })), ['science', 'mathematics']);
  });
  test('chapter list links to every chapter and names the CBSE source', async () => {
    const root = await show(board.chapters, { ...GOOD, subject_combo: 'PCM' }, { subject: 'physics' });
    eq(root.querySelectorAll('[data-chapter]').length, 14);
    eq(root.querySelector('[data-chapter="14"]').getAttribute('href'), '#/board/physics/14');
    assert(root.querySelector('[data-test="source"] a').href.includes('Physics_SecP2_2026-27.pdf'));
  });
  test('chapter page shows topics, notes, formulas, the draft warning and next / previous', async () => {
    const root = await show(board.chapter, { ...GOOD, subject_combo: 'PCM' }, { subject: 'physics', no: '3' });
    eq(root.querySelector('h1').textContent, '3. Current Electricity');
    assert(root.querySelectorAll('.bs-notes li').length >= 4 && root.querySelectorAll('.bs-formula').length >= 3);
    assert(root.querySelector('[data-test="draft-note"]').textContent.includes('teacher has not checked'));
    eq([...root.querySelectorAll('.bs-steps a')].map((a) => a.getAttribute('href')), ['#/board/physics/2', '#/board/physics/4']);
  });
  test('a subject outside the group, or a wrong chapter, shows "not found"', async () => {
    const pcm = { ...GOOD, subject_combo: 'PCM' };
    assert((await show(board.chapters, pcm, { subject: 'biology' })).querySelector('[data-test="not-found"]'));
    assert((await show(board.chapter, pcm, { subject: 'biology', no: '1' })).querySelector('[data-test="not-found"]'));
    assert((await show(board.chapter, pcm, { subject: 'physics', no: '99' })).querySelector('[data-test="not-found"]'));
  });
  test('no study details, or another board: a clear message and no chapters', async () => {
    assert((await show(board.default, { full_name: 'x' })).querySelector('[data-test="blocked-profile"]'));
    for (const v of [board.default, board.chapters, board.chapter]) {
      const root = await show(v, { ...GOOD, board_code: 'CISCE' }, { subject: 'physics', no: '1' });
      assert(root.querySelector('[data-test="blocked-board"]') && !root.querySelector('[data-chapter], .bs-notes'));
    }
  });
  test('Hindi students are told notes are in English; 2027-28 students are told the syllabus is 2026-27', async () => {
    const plain = await show(board.default, GOOD);
    assert(!plain.querySelector('[data-test="english-note"]') && !plain.querySelector('[data-test="year-note"]'));
    const root = await show(board.default, { ...GOOD, academic_year: '2027-28' }, {}, 'hi');
    eq(root.querySelector('h1').textContent, 'बोर्ड की पढ़ाई');
    assert(root.querySelector('[data-test="english-note"]') && root.querySelector('[data-test="year-note"]').textContent.includes('2026-27'));
  });
});

suite('Phase 3: chapter tests', (test) => {
  test('every Class 10 and 12 chapter has 5 complete questions, each with 4 different options', async () => {
    eq([...TEST_KEYS].sort(), COURSE_KEYS.filter((k) => !k.endsWith('-11')).sort());
    let count = 0;
    for (const key of TEST_KEYS) {
      const [subject, cls] = key.split('-');
      const sets = await loadTests(subject, Number(cls));
      eq(Object.keys(sets).map(Number), chaptersOf(await courseOf(key)).map((c) => c.no), key);
      for (const [no, list] of Object.entries(sets)) {
        eq(list.length, 5, `${key} ${no}`);
        for (const x of list) {
          count++;
          eq([x.parts, new Set(x.options).size], [6, 4], `${key} ${no}: ${x.q}`);
          for (const s of [x.q, ...x.options, x.why]) assert(s && (s.match(/\$/g) || []).length % 2 === 0, `${key} ${no}: ${s}`);
        }
      }
    }
    eq(count, 390);
  });
  test('Class 11 and unknown subjects have no tests', async () => {
    eq([await loadTests('physics', 11), await loadTests('history', 12), await loadTests('constructor', 12)], [null, null, null]);
  });
  test('shuffling moves the options but keeps the right answer', async () => {
    const list = (await loadTests('physics', 12))[3];
    const places = new Set();
    for (let n = 0; n < 40; n++) makeSheet(list).forEach((x, i) => {
      eq(x.options[x.correct], list[i].options[0]); eq([...x.options].sort(), [...list[i].options].sort()); places.add(x.correct);
    });
    eq(places.size, 4, 'the answer appears in all four places');
  });
  test('marking: 1 for correct, 0 for wrong or blank', () => {
    const sheet = [{ correct: 0 }, { correct: 1 }, { correct: 2 }];
    eq(markSheet(sheet, [0, 3, null]), { score: 1, max: 3, skipped: 1, wrong: 1 });
    eq(markSheet(sheet, [0, 1, 2]).score, 3); eq(markSheet(sheet, [null, null, null]).skipped, 3);
  });
  test('"New" lasts 14 days and never shows before the date', () => {
    const at = (d) => Date.parse(d);
    eq([isNew('2026-12-29', at('2026-12-30')), isNew('2026-12-29', at('2027-01-13')), isNew('2026-12-29', at('2026-12-01'))], [true, false, false]);
  });
  test('attempts and best score are kept for each student separately', () => {
    const old = localStorage.getItem('jee2027-practice');
    savePractice('t-a', 'physics-12-1', { score: 4, max: 5 }); savePractice('t-a', 'physics-12-1', { score: 2, max: 5 });
    eq(myPractice('t-a')['physics-12-1'], { attempts: 2, best: 4, max: 5 }); eq(myPractice('t-b'), {});
    if (old === null) localStorage.removeItem('jee2027-practice'); else localStorage.setItem('jee2027-practice', old);
  });
  test('video links go only to the NCERT channel; chapters without a lesson have none', async () => {
    let none = 0;
    for (const key of COURSE_KEYS) {
      const [subject, cls] = key.split('-');
      for (const c of chaptersOf(await courseOf(key))) {
        const link = videoLink(subject, Number(cls), c);
        if (link === null) none++; else assert(link.startsWith('https://www.youtube.com/channel/UCT0s92hGjqLX6p7qY9BBrSA/search?query='), link);
      }
    }
    eq(none, 2);
  });
});

suite('Phase 3: Boards and Tests screens', async (test) => {
  const { IS_DEMO, api } = await import('../js/api/index.js');
  if (!IS_DEMO) return;
  const board = await import('../js/views/student/board.js');
  const tests = await import('../js/views/student/tests.js');
  const practice = (await import('../js/views/student/practice.js')).default;
  const me = { ...GOOD, id: 't-screen', subject_combo: 'PCM' };
  const show = async (view, params = {}, profile = me) => {
    const prev = localStorage.getItem(LANG_KEY);
    setLang('en');
    const root = document.createElement('div');
    root.stop = await view(root, { profile, params, navigate: () => {} });
    if (prev) setLang(prev); else localStorage.removeItem(LANG_KEY);
    return root;
  };
  test('Boards shows Class 10 and Class 12 to every student, even without study details', async () => {
    const root = await show(board.boards, {}, { id: 'x' });
    eq([...root.querySelectorAll('[data-class]')].map((s) => [s.dataset.class, s.querySelectorAll('[data-subject]').length]), [['10', 2], ['12', 4]]);
    const ch = await show(board.chapter, { cls: '10', subject: 'science', no: '5' }, { id: 'x' });
    eq(ch.querySelector('h1').textContent, '5. Life Processes');
    eq(ch.querySelector('[data-test="chapter-test"] a').getAttribute('href'), '#/boards/10/science/5/test');
    assert(ch.querySelector('[data-test="video"] a').rel.includes('noopener'));
  });
  test('Boards refuses other classes and wrong subjects', async () => {
    for (const p of [{ cls: '11', subject: 'physics' }, { cls: '10', subject: 'physics' }, { cls: 'constructor', subject: 'name' }]) {
      assert((await show(board.chapters, p)).querySelector('[data-test="not-found"]'), JSON.stringify(p));
      assert((await show(practice, { ...p, no: '1' })).querySelector('[data-test="not-found"]'), JSON.stringify(p));
    }
  });
  test('a Class 11 chapter says that its test is not added yet', async () => {
    const root = await show(board.chapter, { subject: 'physics', no: '1' }, { ...me, class_level: 11 });
    const box = root.querySelector('[data-test="chapter-test"]');
    assert(!box.querySelector('a') && box.textContent.includes('not added yet'));
  });
  test('taking a test: instructions, 5 questions, submit once, then score and answers', async () => {
    const old = localStorage.getItem('jee2027-practice');
    localStorage.removeItem('jee2027-practice');
    const root = await show(practice, { cls: '12', subject: 'physics', no: '3' });
    document.body.append(root); // radios only send 'change' when they are on the page
    assert(root.querySelector('[data-test="practice-intro"]') && !root.querySelector('[data-question]'), 'instructions come first');
    root.querySelector('[data-test="practice-start"]').click();
    eq(root.querySelectorAll('[data-question]').length, 5); eq(root.querySelectorAll('input[type=radio]').length, 20);
    const list = (await loadTests('physics', 12))[3];
    assert(!root.textContent.includes(list[0].why), 'no answers during the test');
    const first = root.querySelector('[data-question="1"]');
    [...first.querySelectorAll('.pt-opt')].find((o) => o.textContent === list[0].options[0]).querySelector('input').click();
    const second = root.querySelector('[data-question="2"]');
    [...second.querySelectorAll('.pt-opt')].find((o) => o.textContent !== list[1].options[0]).querySelector('input').click();
    const submit = root.querySelector('[data-test="practice-submit"]');
    submit.click(); submit.click();
    eq([...root.querySelectorAll('[data-state]')].map((x) => x.dataset.state), ['right', 'wrong', 'skipped', 'skipped', 'skipped']);
    assert(root.querySelector('[data-test="practice-result"]') && root.textContent.includes(list[4].why));
    eq(myPractice('t-screen')['physics-12-3'], { attempts: 1, best: 1, max: 5 }, 'saved once');
    root.stop(); root.remove();
    if (old === null) localStorage.removeItem('jee2027-practice'); else localStorage.setItem('jee2027-practice', old);
  });
  test('Tests page: upcoming exams link to official sites, and categories open exam pages', async () => {
    const root = await show(tests.default);
    eq([...root.querySelectorAll('.strip-name')].map((a) => a.getAttribute('href')), ['#/tests/jee-main', '#/tests/neet', '#/tests/nda-maths', '#/tests/nda-gat', '#/tests/cuet', '#/tests/class-10', '#/tests/class-12']);
    eq([...root.querySelectorAll('[data-test="upcoming"] a[target]')].map((a) => new URL(a.href).host), ['jeemain.nta.nic.in', 'neet.nta.nic.in', 'www.upsc.gov.in', 'www.upsc.gov.in', 'cuet.nta.nic.in', 'www.cbse.gov.in', 'www.cbse.gov.in']);
    eq(root.querySelectorAll('[data-category]').length, 5);
  });
  test('JEE cards show questions, marks, time and Attempt; 12 at a time', async () => {
    await api.auth.signIn('student1@demo.local', 'Student@2027');
    const root = await show(tests.examTests, { exam: 'jee-main' });
    eq(root.querySelectorAll('.test-card').length, 12);
    const card = [...root.querySelectorAll('.test-card')].find((c) => c.querySelector('h3').textContent === 'Mock Test 5');
    eq([...card.querySelectorAll('dd')].map((d) => d.textContent), ['75', '300', '180 min']);
    root.querySelector('.test-more button').click();
    eq(root.querySelectorAll('.test-card').length, 24);
    await api.auth.signOut();
  });
  test('Class 12 cards: one per chapter, opening that chapter test', async () => {
    const root = await show(tests.examTests, { exam: 'class-12' });
    eq([...root.querySelectorAll('[data-tab]')].map((b) => b.dataset.tab), ['physics', 'chemistry', 'mathematics', 'biology']);
    eq(root.querySelector('.test-card a').getAttribute('href'), '#/boards/12/physics/1/test');
    assert((await show(tests.examTests, { exam: 'nope' })).querySelector('.empty'));
  });
});

// =====================================================================
suite('NEET paper sets (100 sets × 180 questions)', (test) => {
  const check = (p) => {
    const by = (s) => p.questions.filter((q) => q.subject === s).length;
    eq([p.questions.length, by('physics'), by('chemistry'), by('biology')], [180, 45, 45, 90], p.code);
    eq(new Set(p.questions.map((q) => q.content)).size, 180, `${p.code} repeats a question`);
    for (const q of p.questions) {
      assert(q.qtype === 'mcq' && q.options.length === 4 && new Set(q.options).size === 4, `${p.code}: options`);
      assert(q.correct_option >= 0 && q.correct_option < 4 && q.solution, `${p.code}: key and method`);
      assert(!/NaN|undefined|Infinity/.test(q.content + q.options.join() + q.solution), `${p.code}: bad number`);
    }
  };
  test('all 100 demo-key sets are valid', () => { for (let n = 1; n <= 100; n++) check(generateNeetPaper(n, { salt: DEMO_SALT })); });
  test('all 100 sets are also valid with a different secret key', () => { for (let n = 1; n <= 100; n++) check(generateNeetPaper(n, { salt: 'another-secret-key-2027' })); });
  test('same key gives the same paper; another key gives another paper', () => {
    const sig = (salt) => JSON.stringify(generateNeetPaper(7, { salt }).questions.map((q) => [q.content, q.correct_option]));
    eq(sig('a-key-of-16-chars'), sig('a-key-of-16-chars')); assert(sig('a-key-of-16-chars') !== sig('b-key-of-16-chars'));
  });
  test('codes find the right series and paper', () => {
    eq([codeIn(SERIES.neet, 7), numberIn(SERIES.neet, 'neet27-007'), numberIn(SERIES.jee, 'NEET27-007')], ['NEET27-007', 7, null]);
    for (const c of ['NEET27-000', 'NEET27-101', 'NEET27-1', '', null]) eq(seriesOf(c), null, String(c));
    eq(paperByCode('NEET27-003').questions.length, 180); eq(paperByCode('JEE27-003').questions.length, 75);
    eq(seriesOfExam({ name: 'JEE Main demo' }).id, 'jee'); eq(seriesOfExam({ name: 'NEET practice' }).id, 'neet');
  });
  test('the pattern is not called official', () => {
    const text = setInstructions(SERIES.neet);
    assert(/not published yet/.test(text) && !/official/i.test(text));
  });
  test('help guide understands NEET codes', () => {
    eq(parsePaperNo('where is NEET27-014'), 14); eq(codeOf(14, 'neet'), 'NEET27-014');
    eq(reply('NEET27-014', { role: 'student' }).lookup, { type: 'code', no: 14, series: 'neet' });
    assert(reply('neet exam pattern').lines.join(' ').includes('180 MCQs'));
  });
});

suite('Paper key strength', (test) => {
  test('our SHA-256 matches the browser\'s own, for short, long and Hindi text', async () => {
    for (const text of ['', 'abc', 'a'.repeat(55), 'b'.repeat(56), 'c'.repeat(64), 'd'.repeat(300), 'गुप्त कुंजी|jee|7']) {
      const own = sha256(text).map((x) => x.toString(16).padStart(8, '0')).join('');
      const real = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map((x) => x.toString(16).padStart(2, '0')).join('');
      eq(own, real, text.slice(0, 10));
    }
  });
  test('JEE: same key gives the same paper; a key differing by one letter gives another', () => {
    const sig = (salt) => JSON.stringify(generatePaper(7, { salt }).questions.map((q) => [q.content, q.correct_option, q.correct_numeric]));
    eq(sig('a-key-of-16-chars'), sig('a-key-of-16-chars')); assert(sig('a-key-of-16-chars') !== sig('a-key-of-16-charz'));
  });
});

suite('NEET in the app (demo backend)', (test) => {
  test('a student takes a NEET set: no keys in the paper, subject order, score out of 720', async () => {
    const DB = 'jee2027-demo-db-v6', SES = 'jee2027-demo-session';
    const oldDb = localStorage.getItem(DB), oldSes = sessionStorage.getItem(SES);
    localStorage.removeItem(DB);
    try {
      const { createDemoApi } = await import('../js/api/demo.js');
      const api = createDemoApi();
      const email = `neet${Date.now()}@demo.local`;
      await api.auth.register({ email, password: 'Testing@123', full_name: 'Neet Student' });
      await api.auth.signIn('admin@demo.local', 'Admin@2027');
      const keys = await api.admin.paperAnswers('NEET27-002');
      await api.auth.signIn(email, 'Testing@123');
      await rejects(api.admin.paperAnswers('NEET27-002'), /Admins only/);
      const exams = await api.student.myExams();
      const sets = exams.filter((e) => seriesOf(e.paper_code) === SERIES.neet);
      eq(sets.length, 100);
      const e = sets.find((x) => x.paper_code === 'NEET27-002');
      eq(e.question_count, 180);
      await rejects(api.student.startExam(e.id), /NO_CREDITS/);
      await api.student.demoPay('PACK5', true);
      const id = (await api.student.startExam(e.id)).attempt_id;
      const paper = await api.student.getPaper(id);
      eq(paper.questions.length, 180);
      eq([...new Set(paper.questions.map((q) => q.subject))], ['physics', 'chemistry', 'biology'], 'order');
      for (const q of paper.questions) assert(!('correct_option' in q) && !('solution' in q), 'key leaked');
      const keyFor = (q) => keys.find((k) => k.content === q.content).correct_option;
      const bio = paper.questions.filter((q) => q.subject === 'biology').slice(0, 3);
      for (const [i, q] of bio.entries()) await api.student.saveResponse(id, q.id, { selected_option: i < 2 ? keyFor(q) : (keyFor(q) + 1) % 4 });
      await api.student.submit(id);
      const r = await api.student.myResult(id);
      eq([r.score, r.max_score, r.correct, r.incorrect, r.unanswered], [7, 720, 2, 1, 177]);
      eq([r.subject_scores.biology.score, r.subject_scores.biology.max], [7, 360]);
    } finally {
      if (oldDb === null) localStorage.removeItem(DB); else localStorage.setItem(DB, oldDb);
      if (oldSes === null) sessionStorage.removeItem(SES); else sessionStorage.setItem(SES, oldSes);
    }
  });
});

suite('NDA and CUET paper sets (100 NDA Maths, 100 NDA GAT, 100 CUET)', (test) => {
  const GAT = { physics: 25, chemistry: 15, english: 50, general_science: 10, history: 20, geography: 20, general_awareness: 10 };
  const wanted = (id, n) => (id === 'ndam' ? { mathematics: 120 } : id === 'ndag' ? GAT : { [cuetSubject(n)]: 50 });
  // The value of an option that is only a number, a fraction, a root or a multiple of pi; otherwise null.
  const value = (s) => {
    const js = String(s).replace(/\$|\s/g, '').replace(/\\d?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, '(($1)/($2))').replace(/\\d?frac(\d)(\d)/g, '($1/$2)')
      .replace(/\\sqrt\{?(\d+)\}?/g, '*Math.sqrt($1)').replace(/\\pi/g, '*Math.PI').replace(/(^|[(+\-/])\*/g, '$1');
    if (!/^[-+*/().\d]*$/.test(js.replace(/Math\.(sqrt|PI)/g, ''))) return null;
    try { const v = Function(`return ${js}`)(); return typeof v === 'number' ? v : null; } catch { return null; }
  };
  const check = (id, salt) => {
    for (let n = 1; n <= 100; n++) {
      const p = generateExamSet(id, n, { salt }), s = SERIES[id], count = {};
      const last = {};
      for (const q of p.questions) {
        count[q.subject] = (count[q.subject] || 0) + 1;
        assert(q.qtype === 'mcq' && q.options.length === 4 && new Set(q.options).size === 4, `${p.code}: options of ${q.content}`);
        assert(q.correct_option >= 0 && q.correct_option < 4 && q.solution, `${p.code}: key and method`);
        assert(!/NaN|undefined|Infinity|\$\{|\[object/.test(q.content + q.options.join() + q.solution), `${p.code}: broken text in ${q.content}`);
        eq([q.marks_correct, q.marks_incorrect], [s.plus, s.minus], p.code);
        const right = value(q.options[q.correct_option]);
        if (right !== null) q.options.forEach((o, i) => { const v = value(o); assert(i === q.correct_option || v === null || Math.abs(v - right) > 1e-9, `${p.code}: two equal options in ${q.content}`); });
        // The database sorts Physics, Chemistry and Mathematics by name and all other subjects by position alone.
        const group = ['physics', 'chemistry', 'mathematics'].includes(q.subject) ? q.subject : 'other';
        assert(q.position === (last[group] || 0) + 1, `${p.code}: positions of ${q.subject}`); last[group] = q.position;
      }
      eq(count, wanted(id, n), p.code);
      eq(new Set(p.questions.map((q) => q.content)).size, s.questions, `${p.code} repeats a question`);
      eq(p.questions.length * s.plus, s.marks, 'total marks');
    }
  };
  for (const id of ['ndam', 'ndag', 'cuet']) {
    test(`${id}: all 100 papers are valid with the demo key`, () => check(id, DEMO_SALT));
    test(`${id}: all 100 papers are valid with another secret key`, () => check(id, 'another-secret-key-2027'));
  }
  test('every formula in 60 papers renders without an error', () => {
    const bad = [];
    for (const [id, ns] of [['ndam', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49]], ['ndag', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], ['cuet', [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80]]]) {
      for (const n of ns) for (const q of generateExamSet(id, n).questions) for (const text of [q.content, q.solution, ...q.options]) {
        const bits = text.split('$');
        if (bits.length % 2 === 0) { bad.push(`${id} ${n}: open $ in ${text}`); continue; }
        bits.forEach((x, i) => {
          if (i % 2) { try { window.katex.renderToString(x, { throwOnError: true, strict: false }); } catch (e) { bad.push(`${id} ${n}: ${x} — ${e.message.slice(0, 80)}`); } }
          else if (/\\[a-z]/i.test(x)) bad.push(`${id} ${n}: LaTeX outside a formula: ${x.slice(0, 80)}`);
        });
      }
    }
    eq(bad.slice(0, 5), []);
  });
  test('same key gives the same paper; another key and another set give another paper', () => {
    for (const id of ['ndam', 'ndag', 'cuet']) {
      const sig = (salt, n = 7) => JSON.stringify(paperByCode(codeIn(SERIES[id], n), { salt }).questions.map((q) => [q.content, q.correct_option]));
      eq(sig('a-key-of-16-chars'), sig('a-key-of-16-chars'));
      assert(sig('a-key-of-16-chars') !== sig('a-key-of-16-charz') && sig('a-key-of-16-chars') !== sig('a-key-of-16-chars', 8), id);
    }
  });
  test('codes, names, subjects and time', () => {
    eq(['NDA27-M001', 'nda27-g100', 'CUET27-041'].map((c) => seriesOf(c).id), ['ndam', 'ndag', 'cuet']);
    for (const c of ['NDA27-001', 'NDA27-M000', 'NDA27-G101', 'CUET27-101', 'CUET27-M01']) eq(seriesOf(c), null, c);
    eq(CUET_PLAN.reduce((n, x) => n + x[1], 0), 100);
    eq([1, 20, 21, 41, 56, 71, 86, 100].map(cuetSubject), ['english', 'english', 'general_test', 'physics', 'chemistry', 'mathematics', 'biology', 'biology']);
    for (const s of Object.values(SERIES)) eq(seriesOfExam({ name: setName(s, codeIn(s, 1)) }).id, s.id, 'found from the name alone, as on the result page');
    assert(setName(SERIES.cuet, 'CUET27-041').includes('Physics'));
    eq(Object.values(SERIES).map(compensatoryMinutes), [240, 240, 200, 200, 80]);
  });
  test('instructions give the right marks and do not call the pattern official', () => {
    for (const [id, marks] of [['ndam', '+2.5 for a correct answer, −0.83'], ['ndag', '+4 for a correct answer, −1.33'], ['cuet', '+5 for a correct answer, −1 ']]) {
      const text = setInstructions(SERIES[id]);
      assert(text.includes(marks), `${id}: ${marks}`); assert(!/official/i.test(text), id);
    }
    assert(/not published yet/.test(setInstructions(SERIES.cuet)) && /could not check/.test(setInstructions(SERIES.ndag)));
  });
  test('scores with 2.5, 0.83 and 1.33 marks have at most two decimals', () => {
    const q = (id) => ({ id, subject: 'mathematics', qtype: 'mcq', correct_option: 0, marks_correct: 2.5, marks_incorrect: -0.83 });
    const qs = ['a', 'b', 'c', 'd'].map(q);
    const r = scoreAttempt(qs, { a: { selected_option: 0 }, b: { selected_option: 1 }, c: { selected_option: 1 }, d: { selected_option: 1 } });
    eq([r.score, r.subject_scores.mathematics.score, r.max_score], [0.01, 0.01, 10]);
  });
  test('help guide understands NDA and CUET', () => {
    eq(['NDA27-M014', 'nda27 g014', 'CUET27-014'].map((x) => reply(x, { role: 'student' }).lookup), [{ type: 'code', no: 14, series: 'ndam' }, { type: 'code', no: 14, series: 'ndag' }, { type: 'code', no: 14, series: 'cuet' }]);
    assert(reply('nda exam pattern').lines[0].includes('120 MCQs')); assert(reply('cuet marking scheme').lines[0].includes('50 MCQs'));
  });
});

suite('Site name', (test) => {
  test('the tab title matches BRAND, and no page still shows the old name', async () => {
    const { BRAND } = await import('../js/lib/site-info.js');
    eq([BRAND.name, BRAND.tagline], ['Direct To Career', 'Mentorship For Future Growth']);
    const page = await (await fetch('../index.html')).text();
    assert(page.includes(`<title>${BRAND.name} | ${BRAND.tagline}</title>`), 'tab title');
    for (const f of ['app.js', 'views/auth.js', 'views/language.js', 'views/public.js', 'views/admin/dashboard.js']) assert(!/Design to Cost/i.test(await (await fetch(`../js/${f}`)).text()), f);
  });
});

suite('NDA and CUET in the app (demo backend)', async (test) => {
  const DB = 'jee2027-demo-db-v6', SES = 'jee2027-demo-session';
  const oldDb = localStorage.getItem(DB), oldSes = sessionStorage.getItem(SES);
  localStorage.removeItem(DB);
  const { createDemoApi } = await import('../js/api/demo.js');
  const api = createDemoApi();
  const email = `nda${Date.now()}@demo.local`;
  test('a student takes a GAT and a CUET paper: keys hidden, subject order, exact marks', async () => {
    await api.auth.register({ email, password: 'Testing@123', full_name: 'Nda Student' });
    const wantOrder = { 'NDA27-G002': SERIES.ndag.subjects, 'CUET27-057': ['chemistry'] };
    for (const [code, order] of Object.entries(wantOrder)) {
      await api.auth.signIn('admin@demo.local', 'Admin@2027');
      const keys = await api.admin.paperAnswers(code);
      await api.auth.signIn(email, 'Testing@123');
      await rejects(api.admin.paperAnswers(code), /Admins only/);
      const e = (await api.student.myExams()).find((x) => x.paper_code === code), s = seriesOf(code);
      eq([e.question_count, e.duration_minutes], [s.questions, s.minutes]);
      if (code.startsWith('NDA')) { await rejects(api.student.startExam(e.id), /NO_CREDITS/); await api.student.demoPay('PACK5', true); }
      const id = (await api.student.startExam(e.id)).attempt_id;
      const paper = await api.student.getPaper(id);
      eq([...new Set(paper.questions.map((q) => q.subject))], order, code);
      eq(paper.questions.map((q) => q.content), keys.map((q) => q.content), 'same order as the answer page');
      for (const q of paper.questions) assert(!('correct_option' in q) && !('solution' in q), 'key leaked');
      for (const [i, q] of paper.questions.slice(-3).entries()) {
        const key = keys.find((k) => k.content === q.content).correct_option;
        await api.student.saveResponse(id, q.id, { selected_option: i < 2 ? key : (key + 1) % 4 });
      }
      await api.student.submit(id);
      const r = await api.student.myResult(id);
      eq([r.score, r.max_score, r.correct, r.incorrect], [Math.round((2 * s.plus + s.minus) * 100) / 100, s.marks, 2, 1], code);
    }
    eq((await api.student.account()).entitlement.credits, 3, 'one credit for each paper');
  });
  test('syllabus pages: pattern, warning, official link, and what is not covered', async () => {
    const { syllabus, default: exams } = await import('../js/views/student/exams.js');
    const root = document.createElement('div');
    await syllabus(root, { params: { exam: 'nda' } });
    assert(/could not read the official UPSC notice/.test(root.textContent) && /teacher has not checked/.test(root.textContent));
    assert(root.querySelector('a[href="https://www.upsc.gov.in/"][rel="noopener noreferrer"]') && root.querySelectorAll('[data-syllabus]').length === 3);
    await syllabus(root, { params: { exam: 'cuet' } });
    assert(/2027 bulletin/.test(root.textContent) && /do not have papers here yet/.test(root.textContent) && root.querySelectorAll('[data-syllabus]').length === 6);
    await syllabus(root, { params: { exam: 'constructor' } });
    eq(root.querySelectorAll('[data-syllabus]').length, 0, 'unknown exam');
    await exams(root);
    eq([...root.querySelectorAll('[data-exam="cuet"] a')].map((a) => a.getAttribute('href')), ['#/student/cuet', '#/syllabus/cuet', '#/student/papers/cuet']);
  });
  test('put the demo data back', () => {
    if (oldDb === null) localStorage.removeItem(DB); else localStorage.setItem(DB, oldDb);
    if (oldSes === null) sessionStorage.removeItem(SES); else sessionStorage.setItem(SES, oldSes);
  });
});

suite('Full chapter notes', (test) => {
  test('every chapter has full notes with headings, an example and a picture in words', async () => {
    let n = 0;
    for (const key of COURSE_KEYS) {
      const [subject, cls] = key.split('-');
      const [course, full] = [await loadCourse('CBSE', subject, cls), await loadNotes(subject, cls)];
      const all = chaptersOf(course);
      eq(Object.keys(full).map(Number), all.map((c) => c.no), key);
      for (const c of all) {
        n++;
        const parts = full[c.no], where = `${key} chapter ${c.no}`;
        assert(parts.length >= 3, `${where}: ${parts.length} parts`);
        assert(parts.every((p) => p.title && p.text.length), `${where}: empty part`);
        assert(parts.some((p) => p.examples.length), `${where}: no example`);
        assert(parts.some((p) => p.pictures.length), `${where}: no picture`);
        const words = parts.flatMap((p) => [...p.text, ...p.examples, ...p.pictures]).join(' ').split(/\s+/).length;
        assert(words >= 180, `${where}: only ${words} words`);
      }
    }
    eq(n, 134);
  });
  test('formulas are closed and render without errors; no HTML in the text', async () => {
    const bad = [];
    for (const key of COURSE_KEYS) {
      const full = await loadNotes(...key.split('-'));
      for (const [no, parts] of Object.entries(full)) for (const line of parts.flatMap((p) => [p.title, ...p.text, ...p.examples, ...p.pictures])) {
        if ((line.match(/\$/g) || []).length % 2 || /<\/?[a-z]/i.test(line)) bad.push(`${key} ${no}: ${line.slice(0, 60)}`);
        const bits = line.split('$');
        bits.forEach((x, i) => {
          if (i % 2) { try { window.katex.renderToString(x, { throwOnError: true, strict: false }); } catch (e) { bad.push(`${key} ${no}: ${x} — ${e.message.slice(0, 80)}`); } }
          else if (/\\[a-z]/i.test(x)) bad.push(`${key} ${no}: LaTeX outside a formula: ${x.slice(0, 60)}`);
        });
      }
    }
    eq(bad, []);
  });
});

suite('Home page: chapter of the day', (test) => {
  test('stays the same for a day, changes the next day, and copes with no subjects', async () => {
    const courses = [await loadCourse('CBSE', 'physics', 12), await loadCourse('CBSE', 'chemistry', 12)];
    eq(chapterOfTheDay(courses, 100), chapterOfTheDay(courses, 100));
    assert(chapterOfTheDay(courses, 100).name !== chapterOfTheDay(courses, 101).name);
    eq(chapterOfTheDay([], 100), null);
  });
});

run();
