# Security design

## Who can do what
| Data | Student | Admin |
|---|---|---|
| Question bank, answer keys, solutions | never directly; answers and methods only after results are published (and only if "show solutions" is on) | full |
| Exams | published exams assigned to them, all-student exams, and paid paper sets | full |
| Responses / attempts | only their own, only through server functions | read all |
| Other students' data | never | full |
| Payments / credits | their own, read only | read all, can grant credits |
| Audit log | never | read only |

The database enforces all of this with **Row Level Security**. Hiding a button in the website is never the protection.
- Students cannot read the `questions`, `exam_questions` or `responses` tables at all.
- They work through `SECURITY DEFINER` functions (`start_exam`, `get_attempt_paper`, `save_response`, `submit_attempt`, `my_result`, `my_attempt_summary` …). Each one checks the caller, the attempt owner and the time, and returns only what is allowed. For example, `get_attempt_paper` never returns `correct_option`, `correct_numeric` or `solution`.

## Keys and secrets
- The website holds only the Supabase **anon** key. The app refuses to start if a `service_role` key is put in `js/config.js`.
- The service-role key and the Razorpay secrets live only as Supabase **Edge Function secrets**.
- Admin actions on login accounts (create, disable, password reset) run in the `admin-users` Edge Function. That function first checks that the caller is an enabled admin. The admin never sees or sets a student's password: a reset link is emailed to the student.
- A trigger (`guard_profile_update`) stops a non-admin from changing their own role, disabled flag, compensatory time, student ID or email. Sign-up data can never create an admin.

## Exam integrity
- **Timer:** the start time and end time (`expires_at`) are set by the database clock. The browser only displays the countdown, corrected to server time, so refreshing or changing the PC clock does nothing.
- **Saving after the deadline:** saves are refused once the deadline passes (with 30 s grace for network delay). An expired attempt is finalized automatically.
- **One submission only:** `submit_attempt` locks the row (`FOR UPDATE`) and does nothing if the attempt is already submitted. One attempt per student per exam is enforced by a unique key.
- **Grading:** done only on the server.

## Board Study content
The chapter notes in `js/content/` are free study text in public files, so anyone can read them without signing in. Never put paid content, exam answer keys or private solutions there.

One planned exception: the free **chapter tests** (`js/content/tests/`) contain their own answers, because the student sees them right after submitting. They are self-practice, give no rank and cost nothing. They are marked in the browser and never use questions from the question bank. Paid and ranked papers are still marked only on the server.

## Paper sets
The generator code is public, so each set is salted with a secret **paper key** that the admin types in when importing. The key is never saved anywhere. Without it, the public code cannot reproduce your answer keys. The demo uses a fixed public key, so **demo papers are not secret**.

NEET sets (`js/lib/neet/`) and NDA and CUET papers (`js/lib/exam-sets.js`, `js/lib/bank/`) work the same way and use the same admin-only answer page and row-level security. For all series the random numbers start from a SHA-256 hash of the paper key and the set number (`js/lib/strong-rng.js`), so seeing one paper does not reveal the key or another paper. A short or common key could still be guessed: use a long random paper key, and never reuse the demo key.

## Payments
- The amount comes from the `plans` table on the server, never from the browser.
- Payments are verified with Razorpay's HMAC-SHA256 signature using a constant-time comparison, both on the checkout callback and on the webhook.
- `_apply_payment` can only be called by the service role, and is idempotent, so a payment can never be counted twice.

## UPI payments (manual approval)
- A student's UTR only creates a payment marked **pending**. Credits are added only when an admin approves it through `admin_review_upi_payment`, which is admin-only, locks the row, works once per payment, and is audited.
- Each UTR is unique across all payments, so one bank payment cannot be claimed twice. A student can have at most 3 pending payments.
- The QR code library is loaded with a Subresource Integrity checksum, so a changed copy of it cannot display a different UPI ID.
- The UPI ID is public by design (it is shown to every student). It cannot be used to take money out of the account.

## Other protections
- All user text is inserted as text, never as HTML, which prevents script injection. Maths is rendered by KaTeX.
- CSV exports neutralise spreadsheet formulas (`=`, `+`, `-`, `@` …).
- Question images go to a private storage bucket and are shown via short-lived signed links. Uploads are limited to images up to 2 MB.
- `vercel.json` sets a strict Content Security Policy, plus `X-Frame-Options: DENY`, HSTS, `nosniff` and a referrer policy.
- An audit log records changes to questions, exams, assignments, profiles and payments. Answer keys are left out of the log.

## Limits to know
- Demo mode (no Supabase configured) stores everything in the browser and is **not secure**. Use it only to try the screens.
- A web page cannot stop screenshots, second devices or tab switching. This is a practice platform, not a proctored exam.
- Before going live: turn on email confirmation, use Razorpay live keys only after testing, set `ALLOWED_ORIGINS`, and enable leaked-password protection and rate limits in Supabase Auth.
