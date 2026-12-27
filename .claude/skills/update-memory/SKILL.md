---
name: update-memory
description: Refresh this project's memory files (HANDOFF.md, docs/ROADMAP.md, CLAUDE.md, docs/NEXT-CHAT-PROMPT.md) so the next chat can carry on. Use at the end of a work session, when Amit says "update memory", "save progress", "handoff", "my tokens are about to finish", or asks for a prompt for the next chat.
---

# Update project memory

The goal: a brand-new chat that reads only CLAUDE.md → HANDOFF.md → docs/ROADMAP.md knows exactly where the project stands. Nothing should depend on this chat's history.

## Steps

1. **Collect facts. Check them, don't guess.**
   - `git status --short`, `git log --oneline -10`, and whether `main` is pushed (`git fetch` then `git status -sb`).
   - Test result: run the local server and open `http://127.0.0.1:5500/tests/`. Record the real pass/fail count. If tests were not run in this chat, write "not re-run".
   - What changed in this chat: files, features, fixes, decisions Amit made.

2. **Update `HANDOFF.md`.** Keep its sections:
   - `## Status (YYYY-MM-DD)`: one short paragraph, plus the latest commit and the test count.
   - `## Environment`: tools installed, how to run, git identity, branding.
   - `## Recent changes`: newest first, one line each. Keep at most about 15 lines and fold older ones into a summary.
   - `## Not done / not verified`: be honest. Anything written but not tested against real Supabase, Razorpay, Vercel or a phone goes here.
   - `## Demo logins`. If the demo seed changed, bump `DB_KEY` in `js/api/demo.js` and `tests/tests.js`, and record the new key here.

3. **Update `docs/ROADMAP.md`.** Move items between ⬜ / 🟡 / ✅. Add new ideas Amit mentioned to the right phase. Change the "Last updated" date. Keep "Open questions for Amit" current: delete answered ones and add new ones.

4. **Update `CLAUDE.md`** only if a lasting rule changed (a new constraint, a new tool, a new workflow). Keep it short.

5. **Update `docs/NEXT-CHAT-PROMPT.md`** if the reading order or the rules changed. Then show Amit the prompt text in the reply, ready to copy.

6. **Personal memory** (Claude's own memory folder, if available): save only lasting facts about Amit's preferences or decisions that are not already in the repo files. Never save secrets, keys or payment details beyond the public UPI ID already in `js/config.js`.

7. **Never write secrets** into any of these files: no keys, passwords or tokens. The demo logins are fake and are fine.

8. **Commit** the memory files with a message like `Update handoff and roadmap`. **Ask Amit before pushing** (the repo is public), unless he has already said to push in this chat. Commits end with the Co-Authored-By line from the session instructions.

## Output to Amit

- 3–5 lines: what is saved, the next roadmap step, and anything not verified.
- The next-chat prompt in a copyable block.
