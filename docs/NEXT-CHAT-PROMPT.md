# Prompt for the next chat

Open Claude Code (desktop app → Code tab), choose the folder **N:\JEE Exam 2027**, then paste this:

---

Continue my project "JEE Main 2027 Examination Portal (DTC)" in N:\JEE Exam 2027
(GitHub: https://github.com/namit0101/JEE-Test-2027, branch main).

Before doing anything, read these files in this order:
1. CLAUDE.md — project rules
2. HANDOFF.md — current status, environment, demo logins, what is not verified
3. docs/ROADMAP.md — phases and the next steps
4. docs/SECURITY.md — security design (do not weaken it)

Then tell me in 5 lines what state the project is in and what the next step on the roadmap is.

Rules:
- Actually make the change, test it (start the local server with start.bat or serve.ps1, then open
  http://127.0.0.1:5500/tests/ — all tests must pass), and tell me exactly what passed and what did not.
- Never put a Supabase service key or any secret in the frontend.
- Do not claim the exam pattern is the official NTA JEE Main 2027 pattern unless NTA has published it.
- Ask me before pushing to GitHub (the repo is public).
- At the end of the chat, run the update-memory skill so HANDOFF.md, ROADMAP.md and memory are up to date.

Today's task: <write what you want here, for example "Phase 1: help me set up Supabase step by step">

---

Tip: if the chat is getting long or tokens are low, say "run update-memory and give me the next-chat prompt".
