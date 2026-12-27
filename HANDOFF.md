# HANDOFF — JEE Main 2027 Examination System

New chat: open Claude Code in `N:\JEE Exam 2027` and paste the prompt from `docs/NEXT-CHAT-PROMPT.md`.
Read in this order: `CLAUDE.md` → this file → `docs/ROADMAP.md` → `docs/SECURITY.md`.

## Status (2026-12-27)
Phase 0 (build) is done and trial-run in demo mode in the browser. The tests at `/tests/` pass 49/49 (after the About / Contact / chatbot work). The latest pushed commit is `5d78b27` (UPI payments),
and GitHub `main` matched the laptop at that point. The next step is **Phase 1, go live** in `docs/ROADMAP.md`.

## Environment
- Folder `N:\JEE Exam 2027` → GitHub `https://github.com/namit0101/JEE-Test-2027` (public), branch `main`.
- Git 2.56 is installed at `C:\Program Files\Git\cmd\git.exe`. The identity is `namit0101` / `namit0101@users.noreply.github.com`,
  which keeps the user's real email private. Git Credential Manager has the GitHub login saved. **Ask before pushing.**
- No Node or Python on this PC. `start.bat` starts `serve.ps1` at http://127.0.0.1:5500 and opens the browser.
  `serve.ps1` refuses to serve `.ps1 .sql .ts .toml .env .bat .cmd .zip` files.
- `update.bat` commits (after asking), pulls with rebase and pushes. `backup.bat` saves a zip to `N:\JEE Exam 2027 Backups\`.
- Branding: DTC (app.dtcmfg.com). Logo in `assets/dtc-logo.png`. Colours: navy `#0e1a2c`, ink `#152238`,
  blue `#1f5fa8`, orange `#e07b1f`. Font: Segoe UI.
- Payments: UPI to `namitshukla008@okhdfcbank` (`js/config.js`: `UPI_ID`, `UPI_PAYEE_NAME`). The student enters the UTR, the
  payment stays pending, and an admin approves or rejects it under Admin → Payments. Razorpay is built but off (`RAZORPAY_ENABLED: false`).
- The QR library (qrcode-generator 1.4.4) loads from jsdelivr with an SRI hash. `vercel.json`'s CSP allows it.

## Recent changes (newest first)
- 2026-12-27: Public **About** page (the landing page for visitors, "by a student, for students", Namit Shukla), a **Contact us** page (9325735442, namitshukla008@gmail.com, a mailto form) and a **help guide chatbot** that finds a student's test. Owner details live in `js/lib/site-info.js`. Also fixed the ☰ menu button showing on wide screens. Tests 49/49.
- 2026-12-27: Added `CLAUDE.md`, `docs/ROADMAP.md`, `docs/NEXT-CHAT-PROMPT.md` and the `.claude/skills/update-memory` skill.
- 2026-12-27: UPI payments with admin approval. New migration `20261227000002_upi_payments.sql` (commit 5d78b27).
- 2026-12-27: `start.bat`, `update.bat`, `backup.bat`, `.gitattributes` (commit c591d1e).
- 2026-12-27: More advanced UI: CBT timer ring, progress bar, keyboard shortcuts, full screen, SVG charts on the student and admin
  dashboards (`js/lib/charts.js`). The demo student1 has 5 credits.
- 2026-12-27: First commit 60f9d54: the whole portal, 100 paper sets, the JEE 2027 Answer tab, registration, plans, resume.

## Not done / not verified
- The Contact form opens the visitor's email app (mailto). Whether it opens correctly on every phone has not been tried. The chatbot was tested in demo mode only.
- Owner details: only the name, phone and email are filled in. `city`, `school` and `photo` in `js/lib/site-info.js` are empty (hidden) until Amit gives them.
- **The UPI QR has not been scanned with a real phone.** Scan it in GPay or PhonePe, check the name and amount, then cancel.
- The Supabase path (`js/api/supabase.js`, both SQL migrations, both Edge Functions) is written but **not run against a real
  Supabase project**. Run the migrations in order, 000001 then 000002.
- Razorpay and Vercel deploys have not been tested (they need Amit's accounts).
- update.bat's "Y, commit my changes" path has not been tried by hand.
- The spec Amit pasted stopped at section 7 ("Security: role-based access control"). Ask whether there is more.
- The exam timer keeps running while a student is away, as in the real JEE. Amit may ask to change this.
- The exam pattern (75 Q, 300 marks, 180 min, +4/−1) follows earlier years. It is **not** confirmed as the 2027 official pattern.

## Demo logins (fake, demo mode only)
- admin@demo.local / Admin@2027
- student1@demo.local / Student@2027 (5 credits)
- student2@demo.local / Student@2027 (4 h compensatory time, unlimited plan)
- The demo database key is `jee2027-demo-db-v3`. Bump it whenever the seed changes.
