# CLAUDE.md — JEE Main 2027 Examination Portal (DTC)

Read `HANDOFF.md` (status) and `docs/ROADMAP.md` (what next) before starting any work.

## What this is
An online JEE Main mock-exam portal made by Namit Shukla, a student (their name, phone and email are shown publicly on the About and Contact pages from `js/lib/site-info.js`), named **Direct To Career** ("Mentorship For Future Growth"; `BRAND` in `js/lib/site-info.js`). It is plain HTML/CSS/JS in one page,
`index.html` plus `js/` modules, with no build step. The backend is Supabase (Auth, Postgres with row-level security, Edge Functions). Hosting is Vercel. The code is on GitHub at `namit0101/JEE-Test-2027`, branch `main`.
When `js/config.js` has no `SUPABASE_URL`, the app runs in **demo mode** with a localStorage backend (`js/api/demo.js`).

## Hard rules
- Never put a Supabase service-role key, Razorpay secret or any other secret in the frontend, or in any committed file.
- Students must never be able to read the question bank, answer keys before results are published, other students' data, admin pages or private solutions. Enforce this in SQL (RLS and SECURITY DEFINER functions with `set search_path = public`), not only in the UI.
- Never use innerHTML with data. Use the helpers in `js/lib/dom.js`.
- Do not call the exam pattern "official NTA 2027" unless NTA has published it.
- The demo backend (`demo.js`) must apply the same rules as the SQL functions. When you change one, change the other.
- If the demo seed changes, bump `DB_KEY` in `js/api/demo.js` and `tests/tests.js`.
- Ask before `git push` (the repo is public). The commit identity is `namit0101` / `namit0101@users.noreply.github.com`.

## How to run and test
- There is no Node or Python on this PC. `start.bat` (or `serve.ps1`) serves the site on http://127.0.0.1:5500.
- Tests: http://127.0.0.1:5500/tests/. All must pass before you call a change done. Report exact counts.
- `update.bat` commits, pulls and pushes. `backup.bat` zips the folder to `N:\JEE Exam 2027 Backups\`.

## Working style Amit wants
- Build the change yourself, test it, and document it. Don't hand him instructions only.
- Plain, short explanations. Be honest about what was and wasn't verified.
- At the end of a session, run the `update-memory` skill (`.claude/skills/update-memory/SKILL.md`).
