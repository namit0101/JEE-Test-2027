// Supabase backend. Uses only the anon key + the signed-in user's JWT.
// All privileged work happens in Postgres (RLS + SECURITY DEFINER RPCs)
// or in the admin-users Edge Function.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const BUCKET = 'question-images';
const STORAGE_PREFIX = 'storage:';

export function createSupabaseApi(config) {
  const sb = createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });

  const unwrap = ({ data, error }) => { if (error) throw error; return data; };
  const rpc = async (fn, args) => unwrap(await sb.rpc(fn, args));

  async function profile() {
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return null;
    const p = unwrap(await sb.from('profiles').select('*').eq('id', user.id).single());
    return p;
  }

  async function edge(action, payload) {
    const { data, error } = await sb.functions.invoke('admin-users', { body: { action, ...payload } });
    if (error) {
      let msg = error.message;
      try { msg = (await error.context.json()).error || msg; } catch { /* keep generic */ }
      throw new Error(msg);
    }
    if (data?.error) throw new Error(data.error);
    return data;
  }

  const imageCache = new Map();

  return {
    mode: 'supabase',

    // ---------------- Auth ----------------
    auth: {
      async signIn(email, password) {
        unwrap(await sb.auth.signInWithPassword({ email, password }));
        const p = await profile();
        if (!p) throw new Error('No profile found for this account');
        if (p.is_disabled) { await sb.auth.signOut(); throw new Error('This account has been disabled. Contact the administrator.'); }
        return p;
      },
      signOut: () => sb.auth.signOut(),
      currentProfile: profile,
      onChange(cb) { sb.auth.onAuthStateChange((event) => cb(event)); },
      async register({ email, password, full_name, phone, ...study }) {
        // Study details travel as sign-up metadata. The database trigger checks them again
        // (public._clean_study_profile) and keeps them only if they are valid.
        const { data, error } = await sb.auth.signUp({
          email, password,
          options: { data: { full_name, phone, ...study }, emailRedirectTo: location.origin + location.pathname },
        });
        if (error) throw error;
        // With "Confirm email" on (recommended), there is no session until the student clicks the email link.
        return { needsConfirmation: !data.session };
      },
      async requestPasswordReset(email) {
        unwrap(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname + '#/reset-password' }));
      },
      async updatePassword(password) { unwrap(await sb.auth.updateUser({ password })); },
    },

    serverTime: () => rpc('server_time'),

    // Public lists for the registration form. Row-level security returns active rows only.
    lookups: {
      async academic() {
        const get = async (table) => unwrap(await sb.from(table).select('*').eq('is_active', true).order('sort_order'));
        const [states, education_boards, academic_years, subject_combinations] = await Promise.all(
          ['states', 'education_boards', 'academic_years', 'subject_combinations'].map(get));
        return { states, education_boards, academic_years, subject_combinations };
      },
    },

    async resolveImage(ref) {
      if (!ref) return null;
      if (!ref.startsWith(STORAGE_PREFIX)) return ref;
      if (imageCache.has(ref)) return imageCache.get(ref);
      const path = ref.slice(STORAGE_PREFIX.length);
      const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(path, 60 * 60 * 4);
      if (error) throw error;
      imageCache.set(ref, data.signedUrl);
      return data.signedUrl;
    },

    // ---------------- Admin ----------------
    admin: {
      dashboard: () => rpc('admin_dashboard'),

      async listQuestions() {
        return unwrap(await sb.from('questions').select('*').order('subject').order('chapter').order('created_at'));
      },
      async saveQuestion(q) {
        const row = { ...q };
        delete row.created_at; delete row.updated_at;
        if (row.id) return unwrap(await sb.from('questions').update(row).eq('id', row.id).select().single());
        delete row.id;
        const { data: { user } } = await sb.auth.getUser();
        row.created_by = user.id;
        return unwrap(await sb.from('questions').insert(row).select().single());
      },
      async deleteQuestion(id) { unwrap(await sb.from('questions').delete().eq('id', id)); },
      async uploadImage(file) {
        if (!/^image\/(png|jpeg|gif|webp|svg\+xml)$/.test(file.type)) throw new Error('Only PNG, JPEG, GIF, WebP or SVG images');
        if (file.size > 2 * 1024 * 1024) throw new Error('Image must be under 2 MB');
        const ext = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
        const path = `${crypto.randomUUID()}.${ext}`;
        unwrap(await sb.storage.from(BUCKET).upload(path, file, { contentType: file.type, upsert: false }));
        return STORAGE_PREFIX + path;
      },

      async listExams() {
        const exams = unwrap(await sb.from('exams').select('*, exam_questions(count), attempts(count)').order('start_at', { ascending: false }));
        return exams.map((e) => ({
          ...e,
          question_count: e.exam_questions?.[0]?.count ?? 0,
          attempt_count: e.attempts?.[0]?.count ?? 0,
        }));
      },
      async saveExam(e) {
        const row = { ...e };
        delete row.question_count; delete row.attempt_count; delete row.exam_questions; delete row.attempts;
        delete row.created_at; delete row.updated_at;
        if (row.id) return unwrap(await sb.from('exams').update(row).eq('id', row.id).select().single());
        delete row.id;
        const { data: { user } } = await sb.auth.getUser();
        row.created_by = user.id;
        return unwrap(await sb.from('exams').insert(row).select().single());
      },
      async deleteExam(id) { unwrap(await sb.from('exams').delete().eq('id', id)); },
      async getExamQuestions(examId) {
        return unwrap(await sb.from('exam_questions').select('*').eq('exam_id', examId).order('subject').order('section').order('position'));
      },
      async setExamQuestions(examId, rows) {
        unwrap(await sb.from('exam_questions').delete().eq('exam_id', examId));
        if (rows.length) unwrap(await sb.from('exam_questions').insert(rows.map((r) => ({ ...r, exam_id: examId }))));
      },
      autofillExam: (examId) => rpc('admin_autofill_exam', { p_exam: examId }),
      async getAssignments(examId) {
        return unwrap(await sb.from('exam_assignments').select('student_id').eq('exam_id', examId)).map((r) => r.student_id);
      },
      async setAssignments(examId, studentIds) {
        unwrap(await sb.from('exam_assignments').delete().eq('exam_id', examId));
        if (studentIds.length) unwrap(await sb.from('exam_assignments').insert(studentIds.map((id) => ({ exam_id: examId, student_id: id }))));
      },

      async listStudents() {
        return unwrap(await sb.from('profiles').select('*').eq('role', 'student').order('full_name'));
      },
      createStudent: (s) => edge('create_student', s),
      updateStudent: (s) => edge('update_student', s),
      setStudentDisabled: (id, disabled) => edge('set_disabled', { id, disabled }),
      resetStudentPassword: (id) => edge('reset_password', { id, redirect_to: location.origin + location.pathname + '#/reset-password' }),
      async studentAttempts(studentId) {
        return unwrap(await sb.from('attempts').select('*, exams(name)').eq('student_id', studentId).order('started_at', { ascending: false }))
          .map((a) => ({ ...a, exam_name: a.exams?.name }));
      },

      setEntitlement: (studentId, credits, unlimited) =>
        rpc('admin_set_entitlement', { p_student: studentId, p_credits: credits, p_unlimited: unlimited }),
      async entitlements() {
        return unwrap(await sb.from('entitlements').select('*'));
      },
      async listPayments() {
        return unwrap(await sb.from('payments').select('*, profiles(full_name, email, student_code)').order('created_at', { ascending: false }).limit(500))
          .map((p) => ({ ...p, name: p.profiles?.full_name, email: p.profiles?.email, code: p.profiles?.student_code }));
      },
      reviewUpiPayment: (paymentId, approve, note = '') =>
        rpc('admin_review_upi_payment', { p_payment: paymentId, p_approve: !!approve, p_note: note || null }),
      async listPlans() { return unwrap(await sb.from('plans').select('*').order('sort_order')); },
      async savePlan(p) { return unwrap(await sb.from('plans').update({ name: p.name, price_paise: p.price_paise, is_active: p.is_active }).eq('code', p.code).select().single()); },

      /** Answer key for a paper code, read from the database (admins only by RLS). */
      async paperAnswers(code) {
        const rows = unwrap(await sb.from('questions').select('*').eq('paper_code', code));
        const eqs = rows.length ? unwrap(await sb.from('exams').select('id, exam_questions(question_id, subject, section, position)').eq('paper_code', code).maybeSingle()) : null;
        const pos = new Map((eqs?.exam_questions || []).map((x) => [x.question_id, x]));
        return rows.map((q) => ({ ...q, section: pos.get(q.id)?.section ?? (q.qtype === 'mcq' ? 'A' : 'B'), position: pos.get(q.id)?.position ?? 0 }));
      },
      async importedPaperCodes() {
        return unwrap(await sb.from('exams').select('paper_code').not('paper_code', 'is', null)).map((e) => e.paper_code);
      },
      /**
       * Generate sets [from..to] with the admin's secret paper key and store them:
       * questions (tagged with paper_code) + one paid exam per set. Skips sets already imported.
       */
      async importPaperSets({ series = 'jee', salt, from, to, publish, onProgress }) {
        const [{ paperByCode }, { SERIES, codeIn, setName, setDescription, setInstructions, compensatoryMinutes }] = await Promise.all([import('../lib/paper-sets.js'), import('../lib/series.js')]);
        const s = SERIES[series];
        const { data: { user } } = await sb.auth.getUser();
        const existing = new Set(await this.importedPaperCodes());
        let done = 0;
        for (let n = from; n <= to; n++) {
          const code = codeIn(s, n);
          if (existing.has(code)) { onProgress?.(++done, to - from + 1, code, 'skipped'); continue; }
          const paper = paperByCode(code, { salt });
          const qRows = paper.questions.map((q) => ({
            subject: q.subject, chapter: q.chapter, topic: q.topic, difficulty: q.difficulty, qtype: q.qtype,
            content: q.content, options: q.options, correct_option: q.correct_option, correct_numeric: q.correct_numeric,
            tolerance: q.tolerance, solution: q.solution, marks_correct: q.marks_correct ?? 4, marks_incorrect: q.marks_incorrect ?? -1, is_active: true,
            paper_code: code, created_by: user.id,
          }));
          const inserted = unwrap(await sb.from('questions').insert(qRows).select('id'));
          const start = new Date(); start.setHours(0, 0, 0, 0);
          const exam = unwrap(await sb.from('exams').insert({
            name: setName(s, code), paper_code: code, description: setDescription(s),
            instructions: s.id === 'jee' ? DEFAULT_INSTRUCTIONS : setInstructions(s), duration_minutes: s.minutes, compensatory_minutes: compensatoryMinutes(s),
            start_at: start.toISOString(), end_at: new Date(start.getTime() + 400 * 86400000).toISOString(),
            is_published: !!publish, is_paid: true, results_published: true, show_solutions: true,
            mcq_per_subject: s.mcq, numerical_per_subject: s.numerical, created_by: user.id,
          }).select('id').single());
          unwrap(await sb.from('exam_questions').insert(paper.questions.map((q, i) => ({
            exam_id: exam.id, question_id: inserted[i].id, subject: q.subject, section: q.section, position: q.position,
          }))));
          onProgress?.(++done, to - from + 1, code, 'imported');
        }
      },

      examResults: (examId) => rpc('admin_exam_results', { p_exam: examId }),
      attemptDetail: (attemptId) => rpc('admin_attempt_detail', { p_attempt: attemptId }),
      finalizeExpired: () => rpc('finalize_expired_attempts'),
      async auditLog(limit = 300) {
        return unwrap(await sb.from('audit_log').select('*').order('created_at', { ascending: false }).limit(limit));
      },
    },

    // ---------------- Student ----------------
    student: {
      updateStudyProfile: (input) => rpc('update_my_study_profile', { p: input }),
      setLanguage: (lang) => rpc('set_my_language', { p_lang: lang }),
      myExams: () => rpc('my_exams'),
      startExam: (examId) => rpc('start_exam', { p_exam: examId }),
      getPaper: (attemptId) => rpc('get_attempt_paper', { p_attempt: attemptId }),
      saveResponse: (attemptId, questionId, r) => rpc('save_response', {
        p_attempt: attemptId, p_question: questionId,
        p_selected: r.selected_option ?? null, p_numeric: r.numeric_answer ?? null,
        p_marked: !!r.marked, p_visited: r.visited !== false,
      }),
      submit: (attemptId, auto = false) => rpc('submit_attempt', { p_attempt: attemptId, p_auto: auto }),
      myResult: (attemptId) => rpc('my_result', { p_attempt: attemptId }),
      attemptSummary: (attemptId) => rpc('my_attempt_summary', { p_attempt: attemptId }),
      account: () => rpc('my_account'),
      /** Reports a UPI payment (UTR). Credits are added only after an admin approves it. */
      submitUpiPayment: (planCode, utr) => rpc('submit_upi_payment', { p_plan: planCode, p_utr: utr }),

      /** Opens Razorpay Checkout; resolves after the server has verified the payment. */
      async buyPlan(planCode) {
        const { data: order, error } = await sb.functions.invoke('payments', { body: { action: 'create_order', plan_code: planCode } });
        if (error) throw new Error(await edgeError(error));
        if (order?.error) throw new Error(order.error);
        await loadScript('https://checkout.razorpay.com/v1/checkout.js');
        return new Promise((resolve, reject) => {
          const rzp = new window.Razorpay({
            key: order.key_id, order_id: order.order_id, amount: order.amount, currency: order.currency,
            name: 'JEE Main 2027 Portal', description: order.plan.name, prefill: order.prefill,
            theme: { color: '#1f5fa8' },
            handler: async (resp) => {
              const { data, error: vErr } = await sb.functions.invoke('payments', { body: { action: 'verify', ...resp } });
              if (vErr) reject(new Error(await edgeError(vErr)));
              else if (data?.error) reject(new Error(data.error));
              else resolve(data);
            },
            modal: { ondismiss: () => reject(new Error('Payment cancelled')) },
          });
          rzp.on('payment.failed', (e) => reject(new Error(e?.error?.description || 'Payment failed')));
          rzp.open();
        });
      },
    },
  };
}

async function edgeError(error) {
  try { return (await error.context.json()).error || error.message; } catch { return error.message; }
}

function loadScript(src) {
  if (document.querySelector(`script[src="${src}"]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('Could not load the payment window. Check your internet connection.'));
    document.head.append(s);
  });
}

const DEFAULT_INSTRUCTIONS = [
  'Total duration: 180 minutes (240 minutes for candidates entitled to compensatory time).',
  'Physics, Chemistry and Mathematics — each with Section A (20 MCQs) and Section B (5 numerical-value questions).',
  'Marking: +4 for a correct answer, −1 for an incorrect answer, 0 for an unanswered question.',
  'One combined timer runs for the whole paper. Move freely between subjects and questions.',
  'Answers are saved automatically. If you leave or lose connection, you resume at the same question; the timer keeps running.',
  'The paper is submitted automatically when the timer reaches zero.',
  'Questions marked "Answered & Marked for Review" WILL be evaluated.',
].join('\n');
