# HANDOFF — JEE Main 2027 Examination System

Paste this to a new Claude session: "Continue the project in N:\JEE Exam 2027 — read HANDOFF.md first."

## Status (2026-12-27)
All features are built. Demo mode was trial-run in the browser. The test page at `tests/` passes 40/40.
README.md explains running, Supabase setup, Razorpay, Vercel and Git. docs/SECURITY.md covers the security design.
vercel.json, .gitignore and .vercelignore are written.

## Environment
- Folder `N:\JEE Exam 2027` → GitHub `https://github.com/namit0101/JEE-Test-2027` (empty, public).
- **Git is NOT installed yet.** The user was told to install it from https://git-scm.com/download/win
  (winget failed earlier with 0x80072efd).
- Once Git is installed, run `git init -b main` and add the remote. Commit as `namit0101` /
  `namit0101@users.noreply.github.com`, which keeps the user's real email private.
  **Ask the user before pushing** (the repo is public).
- No Node or Python on this PC. Use `serve.ps1` to serve the site at http://127.0.0.1:5500 and open `/tests/` for the tests.
- Branding: DTC (app.dtcmfg.com). Logo in `assets/dtc-logo.png`. Colours: navy `#0e1a2c`, ink `#152238`,
  blue `#1f5fa8`, orange `#e07b1f`. Font: Segoe UI.

## Not done / not verified
- The Supabase path (`js/api/supabase.js`, the SQL migration, both Edge Functions) is written but **not run against a
  real Supabase project**. Next step: the user creates a project, runs the migration, deploys the functions, sets the
  secrets and fills in `js/config.js`. Then test registration, payments in Razorpay test mode, and the paper import.
- Razorpay: the user must create the account and keys themselves.
- The original spec the user pasted stopped at section 7 ("Security: role-based access control"). Ask whether there is more.
- The exam timer keeps running while a student is away, as in the real JEE. The user may ask to change this.

## Demo logins
- admin@demo.local / Admin@2027
- student1@demo.local / Student@2027 (5 credits)
- student2@demo.local / Student@2027 (4 h compensatory time, unlimited plan)
- The demo database key is `jee2027-demo-db-v3`. Bump it whenever the seed changes.
