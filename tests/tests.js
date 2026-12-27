// Browser test runner + test suites.
import { parseNumeric, gradeResponse, scoreAttempt, percentage, rankResults, isAnswered } from '../js/lib/scoring.js';
import { STATUS, statusOf, countStatuses } from '../js/lib/palette.js';
import { createServerClock, remainingMs, formatHMS } from '../js/lib/timer.js';
import { toCSV } from '../js/lib/csv.js';
import { generatePaper, paperCode, setNoFromCode, SET_COUNT, DEMO_SALT, TEMPLATES, fmt } from '../js/lib/papers.js';
import { parsePaperNo, intentOf, reply, describeMine, codeOf } from '../js/lib/guide-bot.js';
import { OWNER, mailLink, telLink } from '../js/lib/site-info.js';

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
  const DB_KEY = 'jee2027-demo-db-v3';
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
  test('100 paid paper sets are listed; starting without credits is refused', async () => {
    const exams = await api.student.myExams();
    eq(exams.filter((e) => e.is_paid).length, 100);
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

run();
