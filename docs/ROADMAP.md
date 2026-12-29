# Roadmap — JEE Main 2027 Examination Portal (DTC)

Last updated: 2026-12-29. Keep this file current. The `update-memory` skill (`.claude/skills/update-memory/SKILL.md`) refreshes it at the end of every chat.

Status key: ✅ done · 🟡 in progress / partly verified · ⬜ not started

---

## Phase 0 — Build (✅ done, demo mode)

| Item | Status | Notes |
|---|---|---|
| Single-page app (HTML/CSS/JS, `index.html`) with DTC branding | ✅ | Logo `assets/dtc-logo.png`. Colours navy `#0e1a2c`, blue `#1f5fa8`, orange `#e07b1f` |
| Student self-registration and login | ✅ | Demo mode uses localStorage. The Supabase Auth path is written but not yet run |
| CBT exam screen: timer ring, palette (answered / not answered / marked), skip and return, keyboard shortcuts, full screen | ✅ | The timer is set by the server and keeps running while the student is away, as in the real JEE |
| Resume where the student left off, autosave, offline queue | ✅ | |
| Summary after submit, result page, solutions | ✅ | |
| 100 paper sets JEE27-001…100 (Maths, Physics, Chemistry) | ✅ | Generated from templates. The admin "paper key" keeps them private |
| "JEE 2027 Answer" tab (answers and method for each paper code) | ✅ | Admin only, or students after results are published |
| Plans: ₹100 for 5 papers, ₹500 unlimited | ✅ | |
| UPI payment to `namitshukla008@okhdfcbank` with QR, UTR entry and admin approval | ✅ | Migration `20261227000002_upi_payments.sql` |
| Razorpay (optional) | ✅ | Code written, but switched off (`RAZORPAY_ENABLED: false`) |
| Admin: dashboard charts, questions, exams, students, results, answers, payments, audit log | ✅ | |
| Security: row-level security on every table, server functions only, no service key in the frontend, CSV-injection-safe export | ✅ | See `docs/SECURITY.md` |
| Tests at `/tests/` | ✅ | 126/126 passing in a real browser on 2026-12-29 (demo backend) |
| `start.bat` / `update.bat` / `backup.bat` | ✅ | |
| Public About page (by a student, for students), Contact us, help guide chatbot | ✅ | Demo-tested. Owner details in `js/lib/site-info.js` |
| Git and GitHub (`namit0101/JEE-Test-2027`, branch `main`) | ✅ | Phases 1 to 4 pushed 2026-12-29; Phase 5 (NDA, CUET) waits for Amit's OK; see `git log` |

## Science app (Board Study + Competitive Exams), from the master plan of 2026-12-28

Amit chose CBSE first, English first (Hindi next). Phases follow the master plan.

| Phase | Item | Status | Notes |
|---|---|---|---|
| S1 | Language screen, registration with state / board / class / subjects / medium / year, section picker, Study details page | 🟡 | Installed 2026-12-29, 71/71 tests in a real browser (demo mode). Pushed to `main`. Needs migration 000003 run on Supabase |
| S2 | CBSE Classes 10, 11, 12 in English: subjects, chapter lists, marks, chapter pages with notes and formulas | 🟡 | Built 2026-12-29 from the official CBSE 2026-27 PDFs, 85/85 tests. Pushed to `main`. Notes are AI drafts and need a teacher's check |
| S3 | Boards section (Class 10 and 12), NCERT video links, a 5-question test per chapter, Tests section with exam categories and test cards | 🟡 | Built 2026-12-29, 99/99 tests. Pushed to `main`. Questions are AI drafts and need a teacher's check. No Class 11 tests yet |
| S4 | New home page, 100 NEET paper sets, full notes for all 134 chapters | 🟡 | Built 2026-12-29, 111/111 tests. Pushed to `main`. Needs migration 000004, and a teacher's check of the notes and NEET questions |
| S5 | NDA section (100 sets of two papers), Other Competitive Exams with CUET (100 papers, 6 subjects), syllabus pages | 🟡 | Built 2026-12-29, 126/126 tests. Not pushed. Needs migration 000005 and a teacher's check |
| S6–S11 | Hindi notes, other boards, question types, photo answers + AI marking, review, 3D, analytics, admin content, JEE Advanced | ⬜ | See the master plan |

Open questions: who will check the notes (a teacher for each subject); parent consent wording for students under 18; what class a JEE repeater (Class 12 passed) should pick; which CUET subjects to add next.

## Phase 1 — Go live (⬜ next; needs Amit's accounts)

1. ⬜ **Check the UPI QR with a real phone.** Scan it in GPay or PhonePe, check the name and ₹100, then cancel.
2. ⬜ **Create the Supabase project.** Run `supabase/migrations/20261227000001_schema.sql`, then `…000002_upi_payments.sql`, then `20261228000003_study_profile.sql`, then `20261229000004_neet.sql` (on its own), then `20261230000005_nda_cuet.sql` (on its own), in that order.
3. ⬜ Deploy the Edge Functions `admin-users` and `payments`, and set their secrets (the service key stays only in Supabase).
4. ⬜ Fill in `js/config.js` with `SUPABASE_URL` and the **anon** key only. Create the first admin (README §3.3).
5. ⬜ Load the JEE, NEET, NDA Maths, NDA GAT and CUET paper sets (100 each) into the real database (README §3.7). Set a secret paper key.
6. ⬜ Run the full flow end to end on real Supabase: register, pay by UPI, admin approves, take a paper, resume, submit, see the result.
7. ⬜ Deploy to Vercel (README §4). Check the CSP headers and the site on a phone.
8. ⬜ Optional: a custom domain, such as a subdomain of dtcmfg.com.

## Phase 2 — Exam content and accuracy (⬜)

- ⬜ **Check the pattern against the official NTA JEE Main 2027 information bulletin once it is published.** Today's settings are 75 questions (25 per subject, 20 MCQ + 5 numerical), 300 marks, 180 minutes, +4 / −1. They follow earlier years and are **not** claimed as the 2027 pattern. Every number can be changed per exam.
- ⬜ **Check the NEET pattern when NTA publishes the NEET (UG) 2027 bulletin** (180 questions, 720 marks and 180 minutes today).
- ⬜ **Compare the NDA syllabus page and pattern with the official UPSC notice** (upsc.gov.in). It could not be read automatically.
- ⬜ Check the CUET pattern when NTA publishes the 2027 bulletin.
- ⬜ More CUET subjects (Accountancy, Business Studies, Economics, History, Hindi and others), and current-affairs questions that someone updates.
- ⬜ Harder and more varied NEET, NDA and CUET questions, so fewer repeat between sets.
- ⬜ Get the generated questions reviewed by a teacher, or replace them with a hand-made question bank (import via the admin Questions page).
- ⬜ Diagrams and images in questions.
- ⬜ A chapter tag on every question, for chapter-wise analysis.

## Phase 3 — Payments and legal (⬜)

- ⬜ A faster UPI check: match UTRs against the bank statement CSV, or switch on Razorpay or another gateway for automatic confirmation.
- ⬜ Receipts and invoices. Check GST with an accountant.
- ⬜ Terms, Privacy Policy and a Refund Policy page. India's DPDP Act applies because the site collects students' data.
- ⬜ Consent from a parent or guardian for students under 18.

## Phase 4 — Student features (⬜ ideas)

- ⬜ Add Amit's city, school and photo to the About page (`js/lib/site-info.js`) once he shares them.
- ⬜ Optional: a WhatsApp button on Contact (only if 9325735442 is on WhatsApp).
- ⬜ Chapter-wise and topic-wise practice tests.
- ⬜ An estimated percentile and rank (clearly marked as an estimate).
- ⬜ Leaderboard (optional, with privacy controls).
- ⬜ Hindi language option.
- ⬜ Installable mobile app (PWA).
- ⬜ Email or WhatsApp messages: payment approved, results published.

## Phase 5 — Operations (⬜)

- ⬜ Scheduled Supabase backups, plus a monthly restore test.
- ⬜ Error monitoring and uptime checks.
- ⬜ Limits on login and payment attempts. Check Supabase Auth settings: email confirmation, password rules.
- ⬜ A load test before a big mock-test day (many students starting at the same time).
- ⬜ A security review before launch (agent: `security-engineer`).

## Open questions for Amit

- The original specification stopped at section 7 ("Security architecture: role-based access control"). Are there sections 8 and later?
- Should the timer pause when a student closes the tab, or keep running as in the real exam? It keeps running today.
- Who approves UPI payments day to day, and how fast?
