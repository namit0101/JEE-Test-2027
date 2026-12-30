# HANDOFF — JEE Main 2027 Examination System

New chat: open Claude Code in `N:\JEE Exam 2027` and paste the prompt from `docs/NEXT-CHAT-PROMPT.md`.
Read in this order: `CLAUDE.md` → this file → `docs/ROADMAP.md` → `docs/SECURITY.md`.

## Status (2026-12-29)
The JEE portal, Science app Phase 1 (registration), Phase 2 (CBSE chapters and notes), Phase 3 (Boards section, videos, chapter tests, Tests section) and Phase 4 (new home page, 100 NEET sets, full notes) and Phase 5 (NDA and CUET sections) are built and tested in demo mode in a real browser. Tests at `/tests/` pass 127/127.
Phase 1 is on GitHub `main` (`cc4192e`). Phases 2, 3 and 4 and the stronger paper key were merged to `main` and pushed on 2026-12-29, with Amit's OK. Phase 5 was merged to `main` and pushed on 2026-12-29, with Amit's OK. Ask Amit before the next push.
Next: a teacher checks the notes, chapter tests and the NEET, NDA and CUET questions, and **Phase 1, go live** in `docs/ROADMAP.md`.

## Environment
- Folder `N:\JEE Exam 2027` → GitHub `https://github.com/namit0101/JEE-Test-2027` (public), branch `main`.
- Git 2.56 is installed at `C:\Program Files\Git\cmd\git.exe`. The identity is `namit0101` / `namit0101@users.noreply.github.com`,
  which keeps the user's real email private. Git Credential Manager has the GitHub login saved. **Ask before pushing.**
- No Node or Python on this PC. `start.bat` starts `serve.ps1` at http://127.0.0.1:5500 and opens the browser.
  `serve.ps1` refuses to serve `.ps1 .sql .ts .toml .env .bat .cmd .zip` files.
- `update.bat` commits (after asking), pulls with rebase and pushes. `backup.bat` saves a zip to `N:\JEE Exam 2027 Backups\`.
- Site name: **Direct To Career**, tagline **Mentorship For Future Growth** (`BRAND` in `js/lib/site-info.js`; tab title in `index.html`). Exam names stay "JEE Main 2027". Amit runs the live site at edu.dtcmfg.com through a tunnel to this laptop's main folder (port 5500).
- Branding: DTC. Logo in `assets/dtc-logo.png`. Colours: navy `#0e1a2c`, ink `#152238`,
  blue `#1f5fa8`, orange `#e07b1f`. Font: Segoe UI.
- Payments: UPI to `namitshukla008@okhdfcbank` (`js/config.js`: `UPI_ID`, `UPI_PAYEE_NAME`). The student enters the UTR, the
  payment stays pending, and an admin approves or rejects it under Admin → Payments. Razorpay is built but off (`RAZORPAY_ENABLED: false`).
- The QR library (qrcode-generator 1.4.4) loads from jsdelivr with an SRI hash. `vercel.json`'s CSP allows it.

## Recent changes (newest first)
- 2026-12-30: Site renamed from "JEE Main 2027 · Design to Cost" to "Direct To Career · Mentorship For Future Growth" (Amit's request). The UPI payee name and the .bat window titles still say JEE Main 2027. Tests 127/127.
- 2026-12-29: **Science app Phase 5: NDA and CUET.** (1) NDA section `#/student/nda`: 100 full sets, each with two papers, `NDA27-M001…100` (Mathematics, 120 Q, 300 marks, +2.5/−0.83) and `NDA27-G001…100` (General Ability Test, 150 Q, 600 marks, +4/−1.33), 150 minutes each. A full set uses 2 paper credits. (2) Other Competitive Exams `#/exams`, with CUET `#/student/cuet`: 100 papers `CUET27-001…100`, one subject each (50 Q, 250 marks, 60 min, +5/−1): English 20, General Aptitude Test 20, Physics 15, Chemistry 15, Mathematics 15, Biology 15. (3) Syllabus pages `#/syllabus/nda` and `#/syllabus/cuet` (`js/content/exams/`). Question banks in `js/lib/bank/`, builder `js/lib/exam-sets.js`, series and sections in `js/lib/series.js`. Marks now come from each question in both back ends. New migration `20261230000005_nda_cuet.sql` (six subjects, add-only). Also fixed: about one JEE question (limits of sin/tan) showed `${fn}` instead of sin or tan (already live on `main`), and the exam screen was too wide when a paper has many subjects. Tests 126/126.
- 2026-12-29: **Science app Phase 4: home page, NEET, full notes.** (1) `#/home` (`js/views/student/hub.js`) now looks like the JEE dashboard: greeting, score rings, stat cards, six section cards, chapter of the day, charts; English and Hindi. (2) 100 NEET sets `NEET27-001…100` (180 MCQs: Physics 45, Chemistry 45, Biology 90; 720 marks; 180 min), from `js/lib/neet/`, with the same paper-key method. Codes, names and pattern of both series are in `js/lib/series.js`; `js/lib/paper-sets.js` makes a paper from a code. Pages `#/student/neet`, `#/student/papers/neet`, `#/tests/neet`; the admin Answers page has a NEET tab. New migration `20261229000004_neet.sql` (adds Biology, add-only). Both series now make their seed with SHA-256 (`js/lib/strong-rng.js`), so one seen paper does not lead to others; this changed every JEE paper (Amit agreed, before any real import). (3) Full notes for all 134 chapters in `js/content/notes/` (about 37,000 words): explanations, examples and pictures in words. Also fixed: "Buy papers" was hidden on phones, because a rule in `cbt.css` hit every page. Tests 111/111.
- 2026-12-29: **Science app Phase 3, Boards and Tests sections.** New menu items. `#/boards` shows CBSE Class 10 and 12 to every student (syllabus, notes, videos, test per chapter); `#/board` is still the student's own class. Chapter pages link to NCERT's official YouTube channel, searched for that chapter (`js/lib/videos.js`; links only, nothing embedded or copied). Chapter tests: 390 questions, 5 per chapter for the 78 chapters of Class 10 and 12 (`js/content/tests/`, `js/lib/practice.js`, `js/views/student/practice.js`), marked in the browser, score kept on the device. `#/tests` has upcoming exams, exam categories and test cards (`js/views/student/tests.js`); the layout idea came from mockers.in, with our own design and text. No database change. Tests 99/99.
- 2026-12-29: **Science app Phase 2, Board Study for CBSE** (Classes 10, 11, 12; English). 10 courses, 134 chapters, each with CBSE topics, key points and formulas. Pages: `#/board`, `#/board/:subject`, `#/board/:subject/:no` (`js/views/student/board.js`), rules in `js/lib/board-study.js`, text in `js/content/cbse/`. No database change: the content is public study text in plain files. Chapter lists and marks were read from the official CBSE 2026-27 PDFs on 2026-12-29. Tests 85/85 (71 old + 14 new); all 395 formulas checked in KaTeX.
- 2026-12-28: **Science app Phase 1** (installed from Phase1-files.zip and pushed to `main` on 2026-12-29). First-open language screen (English / Hindi, `js/lib/i18n.js`), registration with state, board, class, subject group, medium and academic year (`js/views/study-form.js`), a student home that offers Board Study and Competitive Exams (`js/views/student/hub.js`, route `#/home`; the JEE dashboard stays at `#/student`), and a Study details page (`#/student/study`). Rules in `js/lib/study-profile.js`, mirrored in `demo.js` and in migration `20261228000003_study_profile.sql` (add-only). Demo DB key became `jee2027-demo-db-v4`; demo student1 has sample CBSE Class 12 PCM details. Tests 71/71 (49 old + 22 new), run in Node with jsdom on Dec 28 and in a real browser on Dec 29. Migration 000003 has not been run on Supabase; run it before the live site uses the new registration page. Board Study content is not built yet (Phase 2). The master plan is in the project files (Science-App-Master-Plan.docx / .pdf).
- 2026-12-27: Public **About** page (the landing page for visitors, "by a student, for students", Namit Shukla), a **Contact us** page (9325735442, namitshukla008@gmail.com, a mailto form) and a **help guide chatbot** that finds a student's test. Owner details live in `js/lib/site-info.js`. Also fixed the ☰ menu button showing on wide screens. Tests 49/49.
- 2026-12-27: Added `CLAUDE.md`, `docs/ROADMAP.md`, `docs/NEXT-CHAT-PROMPT.md` and the `.claude/skills/update-memory` skill.
- 2026-12-27: UPI payments with admin approval. New migration `20261227000002_upi_payments.sql` (commit 5d78b27).
- 2026-12-27: `start.bat`, `update.bat`, `backup.bat`, `.gitattributes` (commit c591d1e).
- 2026-12-27: More advanced UI: CBT timer ring, progress bar, keyboard shortcuts, full screen, SVG charts on the student and admin
  dashboards (`js/lib/charts.js`). The demo student1 has 5 credits.
- 2026-12-27: First commit 60f9d54: the whole portal, 100 paper sets, the JEE 2027 Answer tab, registration, plans, resume.

## Not done / not verified
- **The Board Study notes are AI-written drafts. No teacher has checked them**, and every chapter page says so. The full notes are in English only.
- **The NEET questions are AI-written templates and fact tables. No teacher has checked them.** They are mostly easy to medium, easier than the real exam, and questions repeat between sets (about 6,800 different questions across the 100 demo sets).
- NEET pattern: it follows the last pattern published by NTA. No 2027 bulletin was found on 2026-12-29, and websites disagree on the time (180 or 200 minutes). Check it when NTA publishes.
- **The NDA and CUET questions are AI-written. No teacher has checked them.** They repeat between sets. Different questions in the demo sets: NDA Maths about 4,280 of 12,000; NDA GAT about 5,280 of 15,000 (English 1,458 of 5,000); CUET about 3,080 of 5,000.
- **NDA pattern and syllabus: the official UPSC notice was not read** (the UPSC site refuses automated reading). They come from exam-preparation sites, listed on the syllabus page. Someone must compare them with the notice.
- NDA current events and CUET current affairs are replaced by lasting general awareness questions. The pages say so.
- CUET follows the NTA 2026 bulletin; no 2027 bulletin was found on 2026-12-29. Only 6 of 37 subjects have papers. Applied Mathematics is not covered.
- NEET sets have not been imported into a real Supabase project. Run migration 000004 first, on its own.
- Class 10 Science chapters 9 to 12 use NCERT chapter names from memory, because CBSE lists only their topics (marked on the page). CBSE's document is unclear on whether Heredity is in the Class 10 year-end exam (also marked).
- **The 390 chapter-test questions are AI-written. No teacher has checked them**, and every test says so.
- Chapter tests: none for Class 11, one per chapter (not per single topic), scores stay on one device. Test cards show the student's own attempts, not everyone's: a total would need a new database function.
- Video links search the NCERT channel; the lessons themselves were not watched. None was found for Class 12 Chemistry chapters 8 and 9. For chapter 7 (Alcohols) the match is weak.
- Exam dates are not shown. CBSE's 2027 date sheet PDF (6 Nov 2026) could not be read, so the page links to the official sites.
- Board Study has no Hindi notes, no 2027-28 syllabus, no other boards, and no notes for CBSE's "formative only" topics.
- The Contact form opens the visitor's email app (mailto). Whether it opens correctly on every phone has not been tried. The chatbot was tested in demo mode only.
- Owner details: only the name, phone and email are filled in. `city`, `school` and `photo` in `js/lib/site-info.js` are empty (hidden) until Amit gives them.
- **The UPI QR has not been scanned with a real phone.** Scan it in GPay or PhonePe, check the name and amount, then cancel.
- The Supabase path (`js/api/supabase.js`, both SQL migrations, both Edge Functions) is written but **not run against a real
  Supabase project**. Run the migrations in order, 000001, 000002, 000003, 000004, then 000005 (000004 and 000005 each on their own).
- Razorpay and Vercel deploys have not been tested (they need Amit's accounts).
- update.bat's "Y, commit my changes" path has not been tried by hand.
- The spec Amit pasted stopped at section 7 ("Security: role-based access control"). Ask whether there is more.
- The exam timer keeps running while a student is away, as in the real JEE. Amit may ask to change this.
- The exam pattern (75 Q, 300 marks, 180 min, +4/−1) follows earlier years. It is **not** confirmed as the 2027 official pattern.

## Demo logins (fake, demo mode only)
- admin@demo.local / Admin@2027
- student1@demo.local / Student@2027 (5 credits)
- student2@demo.local / Student@2027 (4 h compensatory time, unlimited plan)
- The demo database key is `jee2027-demo-db-v6`. Bump it whenever the seed changes.
