# JEE Main 2027 — Examination Portal (Design to Cost)

A browser-based computer-based-test (CBT) platform for JEE Main 2027 Paper 1 practice: Physics, Chemistry and Mathematics, with an **Admin panel** and a **Student portal**.

- Plain HTML / CSS / JavaScript (ES modules). One entry page: `index.html`. No build step.
- **Supabase** for login, the Postgres database (with Row Level Security), file storage and Edge Functions.
- Payments: ₹100 for 5 papers, ₹500 for unlimited papers. **UPI** (QR code / UPI app to `namitshukla008@okhdfcbank`, approved by the admin) and optional **Razorpay** (cards, net banking).
- Hosting on **Vercel** (or any static host).

> The exam pattern used (25 questions per subject = 20 MCQ + 5 numerical, 75 questions, 300 marks, 180 minutes, +4 / −1 / 0) follows the established NTA JEE Main Paper 1 structure. It is **not** claimed to be the official 2027 pattern. Every number is a setting on each examination, so it can be changed if NTA publishes something different.

---

## 1. Features

**Everyone (no sign-in needed)**
- **About** page (`#/about`, the home page for visitors): "made by a student, for students", by Namit Shukla — how it works, features, exam pattern, about the maker.
- **Contact us** page (`#/contact`): phone (tap to call), email, and a message form that opens the visitor's own email app (nothing is stored on the site).
- **Help guide chatbot** (the orange "Need help?" button): answers common questions (finding a test, new students, paying by UPI, resuming, results, timer, palette, pattern, contact). For a signed-in student it looks up their own papers: type "JEE27-014" or "where is my test" and it shows the right Resume / Open / Result button. It runs in the browser with keyword rules, with no AI service, so nothing typed is sent anywhere. It is hidden during the exam and in the admin panel.
- Your name, phone and email are kept in **one file**, `js/lib/site-info.js`. Change them there, and you can also add `city`, `school` and `photo`.

**Student**
- Self-registration, sign in, forgot / reset password, change password.
- 100 JEE Main sets (`JEE27-001` … `JEE27-100`) and 100 NEET sets (`NEET27-001` … `NEET27-100`: 180 MCQs, 720 marks, following the last pattern published by NTA; not claimed as the 2027 pattern), 100 NDA sets of two papers (`NDA27-M001` … Mathematics, `NDA27-G001` … General Ability Test) and 100 CUET papers (`CUET27-001` …, one of 6 subjects each), plus any exams the admin creates.
- Plans: 5 papers for ₹100, or unlimited papers for ₹500. A credit is used only the first time a paper is started.
- Exam screen in the real CBT style: one combined timer taken from the **server clock** (a page refresh or a wrong PC clock does not reset it), a question palette with the 5 standard statuses, Save & Next, Mark for Review, Clear, Previous / Next, numeric keypad, keyboard shortcuts, full screen.
- Answers auto-save. If the internet drops, they wait in the browser and are sent when it returns. Coming back to a paper opens it **at the same question**.
- Auto-submit when the time ends. A paper can only be submitted once.
- After submitting: a summary of every question (attempted, not attempted, marked, not visited), then results, rank, answers and worked methods once the admin publishes them (paper sets publish at once).
- Dashboard with score trend, subject strength and answer breakdown.

**Admin**
- Dashboard with totals, revenue and charts.
- Question bank: add / edit / hide / delete MCQ and numerical questions, with LaTeX maths, images, solution, difficulty, chapter and topic.
- Examinations: dates, duration, compensatory time, pattern counts, instructions, pick or auto-fill questions, assign to all or chosen students, publish / unpublish, publish results, show solutions.
- Students: create, edit, disable / enable, send a password reset link (the admin never sees passwords), give credits or unlimited access, view performance.
- Results: per exam, with ranks, subject scores, each student's responses, CSV export (opens in Excel).
- **JEE 2027 Answer** tab: every question's answer and method by paper code, printable.
- Payments & plans: change prices, see payment history.
- Audit log of every important change.

---

## 2. Try it on your laptop (demo mode, no setup)

When `js/config.js` has no Supabase URL, the app runs in **demo mode**. All data is kept in your browser and payments are simulated. **Demo mode is for trying the screens only. It is not secure.**

Start the small local web server that comes with the project (Windows PowerShell, no Node or Python needed):

```powershell
powershell -ExecutionPolicy Bypass -File "N:\JEE Exam 2027\serve.ps1"
```

Open http://127.0.0.1:5500 and use a demo account button on the sign-in page:

| Account | Email | Password | Notes |
|---|---|---|---|
| Admin | admin@demo.local | Admin@2027 | full admin panel |
| Student | student1@demo.local | Student@2027 | starts with 5 paper credits |
| Student (4 h) | student2@demo.local | Student@2027 | compensatory time, unlimited plan |

Click **Reset demo data** on the yellow banner at any time to start clean.

### Automated tests

With the server running, open http://127.0.0.1:5500/tests/. The page runs 40 tests in the browser:
- scoring
- palette statuses
- the server-anchored timer
- CSV safety
- all 100 paper sets, with two different keys: structure, distinct options, and the answer appearing in the worked method
- independent spot-checks of the answers
- a full student journey on the demo backend: register, pay, start, resume, submit, summary, result, auto-submit on expiry, unlimited plan, and a disabled account

Your own demo data is backed up before the tests run and restored afterwards.

---

## 3. Going live with Supabase

### 3.1 Create the project
1. Create a project at https://supabase.com.
2. In **SQL Editor**, run `supabase/migrations/20261227000001_schema.sql`, then `supabase/migrations/20261227000002_upi_payments.sql`, then `supabase/migrations/20261228000003_study_profile.sql` (in that order). 000003 adds the language and study details (Phase 1 of the science app). It only adds tables and columns, and it is safe to run again. Then run `supabase/migrations/20261229000004_neet.sql` on its own (it adds Biology, for NEET), and last `supabase/migrations/20261230000005_nda_cuet.sql` on its own (it adds the subjects of NDA and CUET).
   With the Supabase CLI you can instead run `supabase link` and then `supabase db push`.
3. **Authentication → URL configuration**: set the Site URL to your live address (for example `https://your-app.vercel.app`). Add `https://your-app.vercel.app/#/reset-password` to the redirect URLs.
4. **Authentication → Providers → Email**: keep "Confirm email" on for real use.

### 3.2 Connect the website
Edit `js/config.js`:

```js
export const CONFIG = {
  SUPABASE_URL: 'https://YOUR-PROJECT.supabase.co',
  SUPABASE_ANON_KEY: 'your anon / publishable key',
  APP_NAME: 'JEE Main 2027 — Examination Portal',
};
```

Only the **anon** key goes here. It is safe in a browser because Row Level Security protects the data. **Never put the `service_role` key in the website.** The app refuses to start if it detects one.

### 3.3 Make the first admin
Register normally through the website, then run this once in the SQL Editor:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

Nobody can make themselves an admin from the website. A database rule blocks it.

### 3.4 Deploy the Edge Functions
```powershell
supabase functions deploy admin-users
```
```powershell
supabase functions deploy payments --no-verify-jwt
```
```powershell
supabase secrets set ALLOWED_ORIGINS=https://your-app.vercel.app
```

- `admin-users` creates, edits, disables and resets students. It uses the service-role key, which only exists inside Supabase.
- `payments` creates Razorpay orders, verifies payments and receives the webhook.

### 3.5 UPI payments (works without Razorpay)
The UPI ID and payee name are set in `js/config.js` (`UPI_ID`, `UPI_PAYEE_NAME`).
1. The student chooses a plan, scans the QR code (or taps "Open UPI app" on a phone) and pays the exact amount.
2. The student enters the 12-digit UTR / UPI reference number. The payment shows as **Awaiting approval**, and no credits are added yet.
3. You check that payment in your bank or UPI app, then open **Admin → Payments & Plans** and click **Approve** (credits are added) or **Reject** (with a reason the student sees).
4. Each UTR can be used only once, a student can have at most 3 payments waiting, and every approval or rejection goes into the audit log.

Only approve after you have seen the money arrive. A UTR typed by a student is not proof of payment.

### 3.6 Razorpay (optional: cards, net banking, automatic confirmation)
Set `RAZORPAY_ENABLED: true` in `js/config.js` after the steps below.
1. Create a Razorpay account. Start in **Test mode**.
2. Store the keys as Supabase secrets, never in the website:
   ```powershell
   supabase secrets set RAZORPAY_KEY_ID=rzp_test_xxx RAZORPAY_KEY_SECRET=xxx RAZORPAY_WEBHOOK_SECRET=choose-a-long-random-string
   ```
3. In Razorpay **Settings → Webhooks**, add `https://YOUR-PROJECT.supabase.co/functions/v1/payments?webhook=1` with the same webhook secret and the events `payment.captured` and `order.paid`.
   The webhook gives the student their credits even if they close the browser right after paying.
4. Prices come from the `plans` table (amounts in paise), so the browser cannot change what is charged. The admin can edit prices under **Payments & Plans**.
5. Switch to live keys only after KYC is approved and you have tested a full payment.

### 3.7 Load the 100 paper sets
Sign in as admin → **JEE 2027 Answer** → choose a tab (**JEE Main**, **NEET**, **NDA Maths**, **NDA GAT** or **CUET**) → **Import paper sets to Supabase** (do each one). Enter a secret **paper key** of at least 12 characters and pick the range (1–100).

The question generator is public code, so **the secret key is what makes your answer keys private**. Without it, nobody can recreate your papers. The key is never stored, so keep it somewhere safe (a password manager). You only need it again to import more sets in exactly the same form.

### 3.8 Expired attempts (optional)
An attempt whose time has ended is auto-submitted the next time anyone opens it, and the admin's **Finalize expired** button does it for all of them. To do it automatically every minute, enable the `pg_cron` extension and remove the comment marks from the last lines of the migration.

---

## 4. Deploy to Vercel
1. Push the folder to GitHub (see section 6).
2. In Vercel, choose **Add New → Project**, import `namit0101/JEE-Test-2027`, set Framework to **Other**, leave the build command empty, and set the output directory to `.` (the project root).
3. `vercel.json` adds security headers, including a Content Security Policy that allows only this site, Supabase, Razorpay and the KaTeX / supabase-js CDNs. `.vercelignore` keeps SQL, functions and tests off the public site.
4. Put the Vercel address into Supabase (3.1 step 3) and into `ALLOWED_ORIGINS` (3.4).

---

## 5. Project layout

```
index.html                 single entry page
css/app.css, css/cbt.css   DTC-branded styles (portal, exam screen)
assets/dtc-logo.png
js/app.js                  router, menus, role guards
js/config.js               Supabase URL + anon key (empty = demo mode)
js/lib/site-info.js        owner details shown on About / Contact (public)
js/lib/guide-bot.js        help guide chatbot (rules + UI)
js/views/public.js         About (overview) and Contact pages
js/api/                    supabase.js (live), demo.js + demo-seed.js (demo)
js/lib/                    scoring, palette, timer, csv, charts, papers (100-set generator), dom helpers
js/views/admin/            dashboard, questions, exams, students, results, answers, payments, audit
js/views/student/          home, plans/profile, instructions, cbt (exam), summary, result
supabase/migrations/       database schema, security rules and server functions
supabase/functions/        admin-users, payments (Edge Functions)
tests/                     browser test runner
serve.ps1                  local static server for Windows
docs/SECURITY.md           security design
```

## 6. Git / GitHub
Git is not installed on this laptop yet. Install it from https://git-scm.com/download/win, then:

```powershell
cd "N:\JEE Exam 2027"
git init -b main
git add .
git commit -m "JEE Main 2027 examination portal"
git remote add origin https://github.com/namit0101/JEE-Test-2027.git
git push -u origin main
```

The repository is **public**. That is fine for this code: it holds no secrets, and the answer keys are protected by the secret paper key. Never commit `.env` files or any key.

## 7. Known limits
- Demo mode keeps data in one browser and is not secure. Use Supabase for real students.
- The timer keeps running while a student is away, as in the real exam.
- Browser tab switching cannot be fully prevented in a web app. Treat this as a practice platform, not a proctored exam.
- The generated paper sets are practice questions built from templates with computed answers. They are not NTA questions.
