// DEMO MODE backend — runs entirely in this browser (localStorage).
// It mirrors the Supabase rules (assignments, server-style timer, one attempt,
// answer keys hidden until publication) so the app can be tried and tested
// before a Supabase project exists. It is NOT secure: anyone with the browser
// can read localStorage. Production must use the Supabase backend.
import { SEED_QUESTIONS, SEED_USERS, SEED_LOOKUPS } from './demo-seed.js';
import { scoreAttempt, gradeResponse, rankResults, percentage, SUBJECTS, ALL_SUBJECTS } from '../lib/scoring.js';
import { DEMO_SALT } from '../lib/papers.js';
import { paperByCode } from '../lib/paper-sets.js';
import { SERIES, codeIn, seriesOf, setName, setDescription, setInstructions, compensatoryMinutes } from '../lib/series.js';
import { validateStudyProfile, hasStudyInput, STUDY_FIELDS, STUDY_ERRORS } from '../lib/study-profile.js';

const DB_KEY = 'jee2027-demo-db-v6';
const PLANS = [
  { code: 'PACK5', name: '5 Question Papers', price_paise: 10000, paper_credits: 5, is_active: true, sort_order: 1 },
  { code: 'UNLIMITED', name: 'Unlimited Question Papers', price_paise: 50000, paper_credits: null, is_active: true, sort_order: 2 },
];
const SESSION_KEY = 'jee2027-demo-session';
const uid = () => crypto.randomUUID();
const nowIso = () => new Date().toISOString();
const clone = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
const fail = (msg) => { throw new Error(msg); };
const delay = (v) => new Promise((r) => setTimeout(() => r(clone(v)), 60));
const SUBJECT_ORDER = (s) => ALL_SUBJECTS.indexOf(s);
// Study details on a profile that has none yet (old JEE-only students).
const EMPTY_STUDY = { preferred_language: 'en', country_code: 'IN', state_code: null, board_code: null, class_level: null,
  subject_combo: null, study_medium: null, academic_year: null, study_profile_updated_at: null };

function seed() {
  const t = nowIso();
  const users = SEED_USERS.map((u) => ({
    id: uid(), phone: null, date_of_birth: null, compensatory_time: false, is_disabled: false,
    credits: 0, unlimited: false, created_at: t, ...EMPTY_STUDY, ...u,
  }));
  const admin = users.find((u) => u.role === 'admin');
  const questions = SEED_QUESTIONS.map((q) => ({
    id: uid(), image_url: null, solution_image_url: null, options: null, correct_option: null,
    correct_numeric: null, tolerance: 0, marks_correct: 4, marks_incorrect: -1, is_active: true,
    created_by: admin.id, created_at: t, updated_at: t, ...q,
  }));
  const day = 86400000;
  const exam = {
    id: uid(), name: 'JEE Main 2027 — Demo Mock Test 1', description: 'Short demo paper (5 MCQ + 2 numerical per subject).',
    instructions: defaultInstructions(), duration_minutes: 180, compensatory_minutes: 240,
    start_at: new Date(Date.now() - day).toISOString(), end_at: new Date(Date.now() + 60 * day).toISOString(),
    is_published: true, results_published: false, show_solutions: true, assign_all: true,
    mcq_per_subject: 5, numerical_per_subject: 2, created_by: admin.id, created_at: t, updated_at: t,
  };
  const exam_questions = [];
  for (const s of SUBJECTS) {
    let a = 0, b = 0;
    for (const q of questions.filter((q) => q.subject === s)) {
      exam_questions.push({ exam_id: exam.id, question_id: q.id, subject: s, section: q.qtype === 'mcq' ? 'A' : 'B', position: q.qtype === 'mcq' ? ++a : ++b });
    }
  }
  // 100 paid paper sets of each series (JEE, NEET, NDA Maths, NDA GAT and CUET). Their questions are generated when first needed,
  // which keeps the browser's storage small.
  const sets = Object.values(SERIES).flatMap((s) => Array.from({ length: s.count }, (_, i) => codeIn(s, i + 1)).map((code) => ({
    id: uid(), name: setName(s, code), paper_code: code,
    description: setDescription(s), instructions: setInstructions(s),
    duration_minutes: s.minutes, compensatory_minutes: compensatoryMinutes(s), start_at: exam.start_at, end_at: new Date(Date.now() + 400 * day).toISOString(),
    is_published: true, results_published: true, show_solutions: true, assign_all: false, is_paid: true,
    mcq_per_subject: s.mcq, numerical_per_subject: s.numerical, created_by: admin.id, created_at: t, updated_at: t,
  })));
  return {
    users, questions, exams: [exam, ...sets], exam_questions, assignments: [], attempts: [], responses: [], audit: [],
    plans: PLANS, payments: [], unlocks: [], seq: users.length, lookups: clone(SEED_LOOKUPS),
  };
}

export function defaultInstructions() {
  return [
    'Total duration: as shown on your dashboard (180 minutes; 240 minutes for candidates entitled to compensatory time).',
    'The paper has three subjects — Physics, Chemistry and Mathematics. Each has Section A (MCQs, one correct option) and Section B (numerical-value answers).',
    'Marking: +4 for a correct answer, −1 for an incorrect answer, 0 for an unanswered question (unless the examination states otherwise).',
    'One combined timer runs for the whole paper. You may move freely between subjects and questions.',
    'Your answers are saved automatically. If your connection drops or the page reloads, your answers and remaining time are restored.',
    'The examination is submitted automatically when the timer reaches zero.',
    'Questions marked "Answered & Marked for Review" WILL be evaluated.',
  ].join('\n');
}

export function createDemoApi() {
  let db = load();
  const listeners = [];

  function load() {
    try { const raw = localStorage.getItem(DB_KEY); if (raw) return JSON.parse(raw); } catch { /* reseed */ }
    const fresh = seed(); localStorage.setItem(DB_KEY, JSON.stringify(fresh)); return fresh;
  }
  const save = () => localStorage.setItem(DB_KEY, JSON.stringify(db));
  const me = () => db.users.find((u) => u.id === sessionStorage.getItem(SESSION_KEY)) || null;
  const publicProfile = (u) => { if (!u) return null; const { password, ...p } = u; return p; };
  const requireUser = () => { const u = me(); if (!u) fail('Not signed in'); if (u.is_disabled) fail('Account disabled'); return u; };
  const requireAdmin = () => { const u = requireUser(); if (u.role !== 'admin') fail('Admins only'); return u; };
  const audit = (action, entity, entity_id, details) => {
    const u = me();
    db.audit.unshift({ id: db.audit.length + 1, actor_id: u?.id, actor_email: u?.email, action, entity, entity_id, details, created_at: nowIso() });
  };

  const examQuestions = (examId) => db.exam_questions.filter((x) => x.exam_id === examId)
    .sort((a, b) => SUBJECT_ORDER(a.subject) - SUBJECT_ORDER(b.subject) || a.section.localeCompare(b.section) || a.position - b.position);
  const canTake = (u, e) => e.is_published && !u.is_disabled && u.role === 'student' &&
    (e.assign_all || e.is_paid || db.assignments.some((a) => a.exam_id === e.id && a.student_id === u.id));

  /** Put a paper set's generated questions into the bank on first use. */
  function ensureSetImported(e) {
    if (!e.paper_code || db.exam_questions.some((x) => x.exam_id === e.id)) return;
    const paper = paperByCode(e.paper_code, { salt: DEMO_SALT });
    for (const q of paper.questions) {
      const row = { id: uid(), image_url: null, solution_image_url: null, is_active: true, created_by: null,
        created_at: nowIso(), updated_at: nowIso(), subject: q.subject, chapter: q.chapter, topic: q.topic,
        difficulty: q.difficulty, qtype: q.qtype, content: q.content, options: q.options, correct_option: q.correct_option,
        correct_numeric: q.correct_numeric, tolerance: q.tolerance, solution: q.solution,
        marks_correct: q.marks_correct ?? 4, marks_incorrect: q.marks_incorrect ?? -1, paper_code: e.paper_code };
      db.questions.push(row);
      db.exam_questions.push({ exam_id: e.id, question_id: row.id, subject: q.subject, section: q.section, position: q.position });
    }
  }

  function finalize(att, auto) {
    if (att.status === 'submitted') return;
    const eqs = examQuestions(att.exam_id);
    const qs = eqs.map((eq) => ({ ...db.questions.find((q) => q.id === eq.question_id), subject: eq.subject }));
    const resp = Object.fromEntries(db.responses.filter((r) => r.attempt_id === att.id).map((r) => [r.question_id, r]));
    for (const q of qs) {
      const r = resp[q.id];
      if (r) { const g = gradeResponse(q, r); r.is_correct = g.is_correct; r.marks_awarded = g.marks; }
    }
    const s = scoreAttempt(qs, resp);
    Object.assign(att, {
      status: 'submitted', submitted_at: new Date(Math.min(Date.now(), Date.parse(att.expires_at))).toISOString(),
      auto_submitted: auto, score: s.score, max_score: s.max_score, correct_count: s.correct,
      incorrect_count: s.incorrect, unanswered_count: s.unanswered, subject_scores: s.subject_scores,
    });
  }
  const expireIfDue = (att) => { if (att.status === 'in_progress' && Date.now() >= Date.parse(att.expires_at)) { finalize(att, true); save(); } };

  const resultRows = (examId) => rankResults(db.attempts.filter((a) => a.exam_id === examId).map((a) => {
    const u = db.users.find((x) => x.id === a.student_id) || {};
    return {
      attempt_id: a.id, student_id: u.id, name: u.full_name, code: u.student_code, email: u.email,
      status: a.status, auto_submitted: a.auto_submitted, started_at: a.started_at, submitted_at: a.submitted_at,
      score: a.score, max_score: a.max_score, percentage: a.status === 'submitted' ? percentage(a.score, a.max_score) : null,
      correct: a.correct_count, incorrect: a.incorrect_count, unanswered: a.unanswered_count, subject_scores: a.subject_scores,
    };
  }));

  const detailRows = (att, withSolutions) => examQuestions(att.exam_id).map((eq) => {
    const q = db.questions.find((x) => x.id === eq.question_id);
    const r = db.responses.find((x) => x.attempt_id === att.id && x.question_id === q.id) || {};
    return {
      subject: eq.subject, section: eq.section, position: eq.position, qtype: q.qtype, content: q.content,
      image_url: q.image_url, options: q.options, selected_option: r.selected_option ?? null,
      numeric_answer: r.numeric_answer ?? null, marked: !!r.marked, is_correct: r.is_correct ?? null,
      marks_awarded: r.marks_awarded ?? 0, correct_option: q.correct_option, correct_numeric: q.correct_numeric,
      solution: withSolutions ? q.solution : null, solution_image_url: withSolutions ? q.solution_image_url : null,
    };
  });

  return {
    mode: 'demo',
    resetDemo() { localStorage.removeItem(DB_KEY); sessionStorage.removeItem(SESSION_KEY); db = load(); },

    auth: {
      async signIn(email, password) {
        const u = db.users.find((x) => x.email.toLowerCase() === String(email).trim().toLowerCase());
        if (!u || u.password !== password) fail('Invalid login credentials');
        if (u.is_disabled) fail('This account has been disabled. Contact the administrator.');
        sessionStorage.setItem(SESSION_KEY, u.id);
        listeners.forEach((cb) => cb('SIGNED_IN'));
        return delay(publicProfile(u));
      },
      async register({ email, password, full_name, phone, ...study }) {
        email = String(email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Enter a valid email address');
        if (!password || password.length < 8) fail('Password must be at least 8 characters');
        if (!String(full_name || '').trim()) fail('Enter your full name');
        if (db.users.some((u) => u.email === email)) fail('An account with this email already exists');
        // Study details are optional as a group (JEE-only sign-ups have none), but if any are given they must all be valid.
        const lang = study.preferred_language || 'en';
        if (!['en', 'hi'].includes(lang)) fail(STUDY_ERRORS.lang);
        let clean = null;
        if (hasStudyInput(study)) {
          const v = validateStudyProfile(study, db.lookups);
          if (!v.ok) fail(v.message);
          clean = { ...v.value, study_profile_updated_at: nowIso() };
        }
        db.seq = (db.seq || 0) + 1;
        const row = { id: uid(), email, password, role: 'student', full_name: full_name.trim(), phone: phone || null,
          student_code: `JEE27-S${String(db.seq).padStart(5, '0')}`, date_of_birth: null, compensatory_time: false,
          is_disabled: false, credits: 0, unlimited: false, created_at: nowIso(), ...EMPTY_STUDY, preferred_language: lang, ...(clean || {}) };
        db.users.push(row);
        db.audit.unshift({ id: db.audit.length + 1, actor_id: row.id, actor_email: email, action: 'register', entity: 'student_account', entity_id: row.id, details: { email, board_code: row.board_code, class_level: row.class_level }, created_at: nowIso() });
        save();
        return { needsConfirmation: false };
      },
      async signOut() { sessionStorage.removeItem(SESSION_KEY); listeners.forEach((cb) => cb('SIGNED_OUT')); },
      async currentProfile() { return clone(publicProfile(me())); },
      onChange(cb) { listeners.push(cb); },
      async requestPasswordReset() { /* demo: nothing is emailed */ },
      async updatePassword(pw) { const u = requireUser(); u.password = pw; save(); },
    },

    serverTime: async () => nowIso(),

    // Public lists for the registration form (states, boards, years, subject groups). Active rows only.
    lookups: {
      async academic() {
        const act = (rows) => clone((rows || []).filter((r) => r.is_active !== false).sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0)));
        const L = db.lookups || {};
        return delay({ states: act(L.states), education_boards: act(L.education_boards), academic_years: act(L.academic_years), subject_combinations: act(L.subject_combinations) });
      },
    },
    resolveImage: async (ref) => ref,

    admin: {
      async dashboard() {
        requireAdmin();
        const now = Date.now();
        const sub = db.attempts.filter((a) => a.status === 'submitted');
        const avg = (xs) => (xs.length ? Math.round((xs.reduce((s, x) => s + x, 0) / xs.length) * 100) / 100 : null);
        const subjectAverage = {};
        for (const s of ALL_SUBJECTS) {
          const vals = sub.map((a) => a.subject_scores?.[s]?.score).filter((v) => v !== undefined);
          if (vals.length) subjectAverage[s] = avg(vals);
        }
        const students = db.users.filter((u) => u.role === 'student');
        const top = students.map((u) => {
          const mine = sub.filter((a) => a.student_id === u.id);
          return { name: u.full_name, code: u.student_code, exams: mine.length, avg_percent: avg(mine.map((a) => percentage(a.score, a.max_score))) };
        }).filter((t) => t.exams).sort((a, b) => b.avg_percent - a.avg_percent).slice(0, 10);
        return delay({
          students: students.length,
          active_students: students.filter((u) => !u.is_disabled).length,
          exams: db.exams.length,
          active_exams: db.exams.filter((e) => e.is_published && now >= Date.parse(e.start_at) && now <= Date.parse(e.end_at)).length,
          completed_exams: db.exams.filter((e) => now > Date.parse(e.end_at)).length,
          questions: db.questions.length,
          attempts: sub.length,
          average_score: avg(sub.map((a) => a.score)),
          average_percent: avg(sub.map((a) => percentage(a.score, a.max_score))),
          subject_average: subjectAverage,
          top_students: top,
        });
      },

      async listQuestions() { requireAdmin(); return delay(db.questions); },
      async saveQuestion(q) {
        const u = requireAdmin();
        validateQuestion(q);
        if (q.id) {
          const i = db.questions.findIndex((x) => x.id === q.id);
          if (i < 0) fail('Question not found');
          db.questions[i] = { ...db.questions[i], ...q, updated_at: nowIso() };
          audit('update', 'questions', q.id, { subject: q.subject, chapter: q.chapter });
          save(); return delay(db.questions[i]);
        }
        const row = { ...q, id: uid(), created_by: u.id, created_at: nowIso(), updated_at: nowIso() };
        db.questions.push(row); audit('insert', 'questions', row.id, { subject: q.subject, chapter: q.chapter });
        save(); return delay(row);
      },
      async deleteQuestion(id) {
        requireAdmin();
        if (db.exam_questions.some((x) => x.question_id === id)) fail('This question is used in an examination. Remove it from the exam first, or hide it instead.');
        db.questions = db.questions.filter((q) => q.id !== id); audit('delete', 'questions', id, null); save();
      },
      async uploadImage(file) {
        requireAdmin();
        if (!/^image\//.test(file.type)) fail('Only image files');
        if (file.size > 400 * 1024) fail('Demo mode stores images in the browser: keep them under 400 KB');
        return new Promise((resolve, reject) => {
          const fr = new FileReader(); fr.onload = () => resolve(fr.result); fr.onerror = reject; fr.readAsDataURL(file);
        });
      },

      async listExams() {
        requireAdmin();
        return delay(db.exams.map((e) => ({
          ...e,
          question_count: db.exam_questions.filter((x) => x.exam_id === e.id).length,
          attempt_count: db.attempts.filter((a) => a.exam_id === e.id).length,
        })).sort((a, b) => b.start_at.localeCompare(a.start_at)));
      },
      async saveExam(e) {
        const u = requireAdmin();
        if (Date.parse(e.end_at) <= Date.parse(e.start_at)) fail('End date must be after start date');
        const clean = { ...e }; delete clean.question_count; delete clean.attempt_count;
        if (clean.id) {
          const i = db.exams.findIndex((x) => x.id === clean.id);
          db.exams[i] = { ...db.exams[i], ...clean, updated_at: nowIso() };
          audit('update', 'exams', clean.id, clean); save(); return delay(db.exams[i]);
        }
        const row = { ...clean, id: uid(), created_by: u.id, created_at: nowIso(), updated_at: nowIso() };
        db.exams.push(row); audit('insert', 'exams', row.id, { name: row.name }); save(); return delay(row);
      },
      async deleteExam(id) {
        requireAdmin();
        const attIds = db.attempts.filter((a) => a.exam_id === id).map((a) => a.id);
        db.responses = db.responses.filter((r) => !attIds.includes(r.attempt_id));
        db.attempts = db.attempts.filter((a) => a.exam_id !== id);
        db.exam_questions = db.exam_questions.filter((x) => x.exam_id !== id);
        db.assignments = db.assignments.filter((x) => x.exam_id !== id);
        db.exams = db.exams.filter((x) => x.id !== id);
        audit('delete', 'exams', id, null); save();
      },
      async getExamQuestions(examId) { requireAdmin(); return delay(examQuestions(examId)); },
      async setExamQuestions(examId, rows) {
        requireAdmin();
        if (db.attempts.some((a) => a.exam_id === examId)) fail('Cannot change questions after students have started');
        db.exam_questions = db.exam_questions.filter((x) => x.exam_id !== examId).concat(rows.map((r) => ({ ...r, exam_id: examId })));
        audit('update', 'exam_questions', examId, { count: rows.length }); save();
      },
      async autofillExam(examId) {
        requireAdmin();
        const e = db.exams.find((x) => x.id === examId);
        const pick = (s, t, n) => db.questions.filter((q) => q.subject === s && q.qtype === t && q.is_active)
          .sort(() => Math.random() - 0.5).slice(0, n);
        const rows = [];
        for (const s of SUBJECTS) {
          pick(s, 'mcq', e.mcq_per_subject).forEach((q, i) => rows.push({ question_id: q.id, subject: s, section: 'A', position: i + 1 }));
          pick(s, 'numerical', e.numerical_per_subject).forEach((q, i) => rows.push({ question_id: q.id, subject: s, section: 'B', position: i + 1 }));
        }
        await this.setExamQuestions(examId, rows);
        return rows.length;
      },
      async getAssignments(examId) { requireAdmin(); return db.assignments.filter((a) => a.exam_id === examId).map((a) => a.student_id); },
      async setAssignments(examId, ids) {
        requireAdmin();
        db.assignments = db.assignments.filter((a) => a.exam_id !== examId).concat(ids.map((id) => ({ exam_id: examId, student_id: id })));
        audit('update', 'exam_assignments', examId, { students: ids.length }); save();
      },

      async listStudents() { requireAdmin(); return delay(db.users.filter((u) => u.role === 'student').map(publicProfile)); },
      async createStudent(s) {
        requireAdmin();
        const email = String(s.email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Valid email required');
        if (db.users.some((u) => u.email === email)) fail('A user with this email already exists');
        if (!s.password || s.password.length < 8) fail('Password must be at least 8 characters');
        if (!String(s.full_name || '').trim()) fail('Full name required');
        if (s.student_code && db.users.some((u) => u.student_code === s.student_code)) fail('Student ID already in use');
        const row = { id: uid(), email, password: s.password, role: 'student', full_name: s.full_name.trim(),
          student_code: s.student_code || null, phone: s.phone || null, date_of_birth: s.date_of_birth || null,
          compensatory_time: !!s.compensatory_time, is_disabled: false, created_at: nowIso() };
        db.users.push(row); audit('create', 'student_account', row.id, { email, full_name: row.full_name }); save();
        return { ok: true, id: row.id };
      },
      async updateStudent(s) {
        requireAdmin();
        const u = db.users.find((x) => x.id === s.id && x.role === 'student') || fail('Student not found');
        if (s.student_code && db.users.some((x) => x.id !== u.id && x.student_code === s.student_code)) fail('Student ID already in use');
        for (const k of ['full_name', 'student_code', 'phone', 'date_of_birth', 'compensatory_time']) if (k in s) u[k] = s[k];
        audit('update', 'student_account', u.id, s); save(); return { ok: true };
      },
      async setStudentDisabled(id, disabled) {
        requireAdmin();
        const u = db.users.find((x) => x.id === id && x.role === 'student') || fail('Student not found');
        u.is_disabled = !!disabled; audit(disabled ? 'disable' : 'enable', 'student_account', id, { email: u.email }); save();
        return { ok: true };
      },
      async resetStudentPassword(id) {
        requireAdmin();
        const u = db.users.find((x) => x.id === id) || fail('Student not found');
        audit('password_reset_sent', 'student_account', id, { email: u.email }); save();
        return { ok: true, demo: true };
      },
      async studentAttempts(studentId) {
        requireAdmin();
        return delay(db.attempts.filter((a) => a.student_id === studentId)
          .map((a) => ({ ...a, exam_name: db.exams.find((e) => e.id === a.exam_id)?.name })));
      },

      async setEntitlement(studentId, credits, unlimited) {
        requireAdmin();
        if (credits < 0) fail('Credits cannot be negative');
        const u = db.users.find((x) => x.id === studentId) || fail('Student not found');
        u.credits = Number(credits) || 0; u.unlimited = !!unlimited;
        audit('set_entitlement', 'entitlements', studentId, { credits: u.credits, unlimited: u.unlimited }); save();
      },
      async entitlements() {
        requireAdmin();
        return db.users.filter((u) => u.role === 'student').map((u) => ({ student_id: u.id, credits: u.credits || 0, unlimited: !!u.unlimited }));
      },
      async listPayments() {
        requireAdmin();
        return delay(db.payments.map((p) => {
          const u = db.users.find((x) => x.id === p.student_id) || {};
          return { ...p, name: u.full_name, email: u.email, code: u.student_code };
        }));
      },
      async reviewUpiPayment(paymentId, approve, note = '') {
        const admin = requireAdmin();
        const pay = db.payments.find((p) => p.id === paymentId) || fail('Payment not found');
        if (pay.method !== 'upi') fail('Only UPI payments are reviewed here');
        if (pay.status !== 'pending') fail(`This payment was already ${pay.status}`);
        Object.assign(pay, { status: approve ? 'paid' : 'rejected', paid_at: approve ? nowIso() : null,
          reviewed_by: admin.id, reviewed_at: nowIso(), review_note: String(note || '').trim() || null });
        if (approve) {
          const u = db.users.find((x) => x.id === pay.student_id);
          const plan = db.plans.find((p) => p.code === pay.plan_code);
          if (u && plan) { if (plan.paper_credits === null) u.unlimited = true; else u.credits = (u.credits || 0) + plan.paper_credits; }
        }
        audit(approve ? 'upi_approved' : 'upi_rejected', 'payments', pay.id,
          { plan: pay.plan_code, amount_paise: pay.amount_paise, utr: pay.utr, note: pay.review_note });
        save();
        return delay({ ok: true });
      },
      async listPlans() { requireAdmin(); return delay(db.plans); },
      async savePlan(p) {
        requireAdmin();
        const pl = db.plans.find((x) => x.code === p.code) || fail('Plan not found');
        if (!(p.price_paise > 0)) fail('Price must be positive');
        Object.assign(pl, { name: p.name, price_paise: p.price_paise, is_active: !!p.is_active });
        audit('update', 'plans', p.code, pl); save(); return delay(pl);
      },
      async paperAnswers(code) {
        requireAdmin();
        return paperByCode(code, { salt: DEMO_SALT }).questions;
      },
      async importedPaperCodes() { requireAdmin(); return db.exams.filter((e) => e.paper_code).map((e) => e.paper_code); },
      async importPaperSets({ series = 'jee', onProgress, from, to }) {
        requireAdmin();
        for (let n = from; n <= to; n++) onProgress?.(n - from + 1, to - from + 1, codeIn(SERIES[series], n), 'skipped');
      },

      async examResults(examId) { requireAdmin(); db.attempts.forEach(expireIfDue); return delay(resultRows(examId)); },
      async attemptDetail(attemptId) {
        requireAdmin();
        const a = db.attempts.find((x) => x.id === attemptId) || fail('Attempt not found');
        return delay(detailRows(a, true));
      },
      async finalizeExpired() {
        requireAdmin();
        const due = db.attempts.filter((a) => a.status === 'in_progress' && Date.now() >= Date.parse(a.expires_at));
        due.forEach((a) => finalize(a, true)); save(); return due.length;
      },
      async auditLog(limit = 300) { requireAdmin(); return delay(db.audit.slice(0, limit)); },
    },

    student: {
      /** Saves the signed-in student's study details (same rules as public.update_my_study_profile). */
      async updateStudyProfile(input) {
        const u = requireUser();
        const v = validateStudyProfile({ preferred_language: u.preferred_language, ...input }, db.lookups);
        if (!v.ok) fail(v.message);
        Object.assign(u, v.value, { study_profile_updated_at: nowIso() });
        audit('update_study_profile', 'profiles', u.id, Object.fromEntries(STUDY_FIELDS.map((f) => [f, u[f]])));
        save();
        return delay(publicProfile(u));
      },
      /** Saves only the app language (same rules as public.set_my_language). */
      async setLanguage(lang) {
        const u = requireUser();
        if (!['en', 'hi'].includes(lang)) fail(STUDY_ERRORS.lang);
        u.preferred_language = lang; save();
        return delay(publicProfile(u));
      },
      async myExams() {
        const u = requireUser();
        return delay(db.exams.filter((e) => canTake(u, e)).map((e) => {
          const a = db.attempts.find((x) => x.exam_id === e.id && x.student_id === u.id);
          if (a) expireIfDue(a);
          return {
            id: e.id, name: e.name, description: e.description, instructions: e.instructions,
            start_at: e.start_at, end_at: e.end_at,
            duration_minutes: u.compensatory_time ? e.compensatory_minutes : e.duration_minutes,
            question_count: seriesOf(e.paper_code)?.questions ?? db.exam_questions.filter((x) => x.exam_id === e.id).length,
            results_published: e.results_published,
            is_paid: !!e.is_paid, paper_code: e.paper_code || null,
            unlocked: db.unlocks.some((x) => x.exam_id === e.id && x.student_id === u.id),
            attempt: a ? { id: a.id, status: a.status, submitted_at: a.submitted_at, expires_at: a.expires_at } : null,
            server_now: nowIso(),
          };
        }).sort((a, b) => (a.is_paid - b.is_paid) || String(a.paper_code || '').localeCompare(String(b.paper_code || '')) || a.start_at.localeCompare(b.start_at)));
      },
      async startExam(examId) {
        const u = requireUser();
        const e = db.exams.find((x) => x.id === examId);
        if (!e || !canTake(u, e)) fail('You are not allowed to take this examination');
        let a = db.attempts.find((x) => x.exam_id === examId && x.student_id === u.id);
        if (a) { expireIfDue(a); return { attempt_id: a.id, status: a.status }; }
        if (Date.now() < Date.parse(e.start_at)) fail('This examination has not started yet');
        if (Date.now() > Date.parse(e.end_at)) fail('This examination window has closed');
        ensureSetImported(e);
        if (!db.exam_questions.some((x) => x.exam_id === examId)) fail('This examination has no questions yet');
        if (e.is_paid && !db.unlocks.some((x) => x.exam_id === examId && x.student_id === u.id)) {
          if (!u.unlimited) {
            if (!(u.credits > 0)) fail('NO_CREDITS: Buy a plan to start this question paper');
            u.credits -= 1;
          }
          db.unlocks.push({ student_id: u.id, exam_id: examId, unlocked_at: nowIso() });
        }
        const mins = u.compensatory_time ? e.compensatory_minutes : e.duration_minutes;
        a = { id: uid(), exam_id: examId, student_id: u.id, started_at: nowIso(),
          expires_at: new Date(Date.now() + mins * 60000).toISOString(), submitted_at: null, status: 'in_progress', auto_submitted: false };
        db.attempts.push(a); save();
        return { attempt_id: a.id, status: a.status };
      },
      async getPaper(attemptId) {
        const u = requireUser();
        const a = db.attempts.find((x) => x.id === attemptId && x.student_id === u.id) || fail('Attempt not found');
        expireIfDue(a);
        const e = db.exams.find((x) => x.id === a.exam_id);
        return delay({
          attempt_id: a.id, status: a.status, started_at: a.started_at, expires_at: a.expires_at, server_now: nowIso(),
          last_question_id: a.last_question_id || null,
          exam: { id: e.id, name: e.name, instructions: e.instructions, paper_code: e.paper_code || null },
          student: { name: u.full_name, code: u.student_code },
          // Answer keys are stripped exactly like the SQL function does.
          questions: a.status === 'submitted' ? [] : examQuestions(e.id).map((eq) => {
            const q = db.questions.find((x) => x.id === eq.question_id);
            return { id: q.id, subject: eq.subject, section: eq.section, position: eq.position, qtype: q.qtype,
              content: q.content, image_url: q.image_url, options: q.options,
              marks_correct: q.marks_correct, marks_incorrect: q.marks_incorrect };
          }),
          responses: db.responses.filter((r) => r.attempt_id === a.id).map(({ question_id, selected_option, numeric_answer, marked, visited }) =>
            ({ question_id, selected_option, numeric_answer, marked, visited })),
        });
      },
      async saveResponse(attemptId, questionId, r) {
        const u = requireUser();
        const a = db.attempts.find((x) => x.id === attemptId && x.student_id === u.id) || fail('Attempt not found');
        if (a.status !== 'in_progress') fail('Examination already submitted');
        if (Date.now() > Date.parse(a.expires_at) + 30000) { finalize(a, true); save(); fail('Time is over'); }
        if (!db.exam_questions.some((x) => x.exam_id === a.exam_id && x.question_id === questionId)) fail('Question is not part of this examination');
        const row = { attempt_id: attemptId, question_id: questionId, selected_option: r.selected_option ?? null,
          numeric_answer: r.numeric_answer === '' ? null : (r.numeric_answer ?? null), marked: !!r.marked,
          visited: r.visited !== false, updated_at: nowIso() };
        const i = db.responses.findIndex((x) => x.attempt_id === attemptId && x.question_id === questionId);
        if (i >= 0) db.responses[i] = { ...db.responses[i], ...row }; else db.responses.push(row);
        a.last_question_id = questionId; // resume point
        save();
        return { ok: true, server_now: nowIso() };
      },
      async submit(attemptId, auto = false) {
        const u = requireUser();
        const a = db.attempts.find((x) => x.id === attemptId && (x.student_id === u.id || u.role === 'admin')) || fail('Attempt not found');
        finalize(a, auto || Date.now() >= Date.parse(a.expires_at)); save();
        return { ok: true, status: 'submitted' };
      },
      async myResult(attemptId) {
        const u = requireUser();
        const a = db.attempts.find((x) => x.id === attemptId && x.student_id === u.id) || fail('Result not found');
        const e = db.exams.find((x) => x.id === a.exam_id);
        if (!e.results_published || a.status !== 'submitted') fail('Result has not been published yet');
        const ranked = resultRows(e.id);
        return delay({
          exam: { id: e.id, name: e.name }, score: a.score, max_score: a.max_score,
          percentage: percentage(a.score, a.max_score), correct: a.correct_count, incorrect: a.incorrect_count,
          unanswered: a.unanswered_count, subject_scores: a.subject_scores,
          rank: ranked.find((r) => r.attempt_id === a.id)?.rank, candidates: ranked.filter((r) => r.status === 'submitted').length,
          submitted_at: a.submitted_at, questions: detailRows(a, e.show_solutions),
        });
      },
      async attemptSummary(attemptId) {
        const u = requireUser();
        const a = db.attempts.find((x) => x.id === attemptId && x.student_id === u.id) || fail('Attempt not found');
        expireIfDue(a);
        if (a.status !== 'submitted') fail('Submit the examination to see the summary');
        const e = db.exams.find((x) => x.id === a.exam_id);
        return delay({
          exam: { id: e.id, name: e.name, paper_code: e.paper_code || null },
          started_at: a.started_at, submitted_at: a.submitted_at, auto_submitted: a.auto_submitted,
          results_published: e.results_published,
          questions: examQuestions(e.id).map((eq) => {
            const q = db.questions.find((x) => x.id === eq.question_id);
            const r = db.responses.find((x) => x.attempt_id === a.id && x.question_id === q.id) || {};
            return { subject: eq.subject, section: eq.section, position: eq.position, qtype: q.qtype, content: q.content,
              options: q.options, visited: !!r.visited, marked: !!r.marked, selected_option: r.selected_option ?? null,
              numeric_answer: r.numeric_answer ?? null, is_correct: e.results_published ? (r.is_correct ?? null) : null };
          }),
        });
      },
      async account() {
        const u = requireUser();
        return delay({
          profile: publicProfile(u),
          entitlement: { credits: u.credits || 0, unlimited: !!u.unlimited },
          plans: db.plans.filter((p) => p.is_active),
          payments: db.payments.filter((p) => p.student_id === u.id).sort((x, y) => y.created_at.localeCompare(x.created_at)),
        });
      },
      /** Reports a UPI payment (UTR). Same rules as the server's submit_upi_payment. */
      async submitUpiPayment(planCode, utr) {
        const u = requireUser();
        if (u.role !== 'student') fail('Students only');
        const plan = db.plans.find((p) => p.code === planCode && p.is_active) || fail('Unknown plan');
        if (u.unlimited) fail('You already have the Unlimited plan');
        const ref = String(utr || '').trim().toUpperCase();
        if (!/^[A-Z0-9]{10,35}$/.test(ref)) fail('Enter the UTR / UPI reference number exactly as shown in your UPI app (12 digits)');
        if (db.payments.some((p) => (p.utr || '').toUpperCase() === ref)) fail('This UTR has already been submitted');
        if (db.payments.filter((p) => p.student_id === u.id && p.status === 'pending').length >= 3) {
          fail('You already have 3 payments waiting for approval. Please wait for them to be checked.');
        }
        const pay = { id: uid(), student_id: u.id, plan_code: plan.code, amount_paise: plan.price_paise, currency: 'INR',
          method: 'upi', utr: ref, status: 'pending', created_at: nowIso(), paid_at: null };
        db.payments.push(pay);
        audit('upi_submitted', 'payments', pay.id, { plan: plan.code, amount_paise: plan.price_paise, utr: ref });
        save();
        return delay(pay.id);
      },
      /** Demo only: simulates a successful Razorpay payment. No money moves. */
      async demoPay(planCode, succeed = true) {
        const u = requireUser();
        const plan = db.plans.find((p) => p.code === planCode && p.is_active) || fail('Unknown plan');
        if (u.unlimited) fail('You already have the Unlimited plan');
        const pay = { id: uid(), student_id: u.id, plan_code: plan.code, amount_paise: plan.price_paise, currency: 'INR', method: 'razorpay',
          razorpay_order_id: `order_demo_${uid().slice(0, 8)}`, razorpay_payment_id: succeed ? `pay_demo_${uid().slice(0, 8)}` : null,
          status: succeed ? 'paid' : 'failed', created_at: nowIso(), paid_at: succeed ? nowIso() : null };
        db.payments.push(pay);
        if (succeed) {
          if (plan.paper_credits === null) u.unlimited = true; else u.credits = (u.credits || 0) + plan.paper_credits;
          audit('payment_paid', 'payments', pay.id, { plan: plan.code, amount_paise: plan.price_paise });
        }
        save();
        if (!succeed) fail('Payment failed (demo)');
        return { ok: true };
      },
    },
  };
}

function validateQuestion(q) {
  if (!ALL_SUBJECTS.includes(q.subject)) fail('Choose a subject');
  if (!String(q.content || '').trim()) fail('Question text is required');
  if (q.qtype === 'mcq') {
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => !String(o).trim())) fail('MCQ needs four options');
    if (!(q.correct_option >= 0 && q.correct_option <= 3)) fail('Choose the correct option');
  } else if (q.qtype === 'numerical') {
    if (q.correct_numeric === null || q.correct_numeric === '' || !Number.isFinite(Number(q.correct_numeric))) fail('Numerical answer is required');
  } else fail('Choose a question type');
}
