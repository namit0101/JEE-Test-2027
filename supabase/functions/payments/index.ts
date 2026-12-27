// Supabase Edge Function: payments (Razorpay)
//
// Secrets (set with `supabase secrets set`, never in frontend code):
//   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET (optional)
//
// POST { action: "create_order", plan_code }                    (signed-in student)
//   -> { order_id, amount, currency, key_id, plan }               for Razorpay Checkout
// POST { action: "verify", razorpay_order_id, razorpay_payment_id, razorpay_signature }
//   -> verifies HMAC-SHA256(order_id|payment_id, key_secret), then grants the plan
// POST /payments?webhook=1   (Razorpay webhook "payment.captured", header X-Razorpay-Signature)
//   -> backup path that grants the plan even if the browser closed before verify
//
// The price ALWAYS comes from the `plans` table on the server, never from the browser.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const KEY_ID = Deno.env.get("RAZORPAY_KEY_ID") ?? "";
const KEY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET") ?? "";
const WEBHOOK_SECRET = Deno.env.get("RAZORPAY_WEBHOOK_SECRET") ?? "";
const ALLOWED_ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "*").split(",").map((s) => s.trim());

const cors = (origin: string | null) => ({
  "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes("*") ? "*" : (origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]),
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});
const json = (body: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });

async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
/** Constant-time string comparison. */
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
  if (!KEY_ID || !KEY_SECRET) return json({ error: "Payments are not configured yet" }, 503, origin);

  const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  const url = new URL(req.url);

  // ---------------- Webhook (no user JWT; authenticated by signature) ----------------
  if (url.searchParams.get("webhook") === "1") {
    if (!WEBHOOK_SECRET) return json({ error: "Webhook not configured" }, 503, origin);
    const raw = await req.text();
    const expected = await hmacHex(WEBHOOK_SECRET, raw);
    if (!safeEqual(expected, req.headers.get("X-Razorpay-Signature") ?? "")) return json({ error: "Bad signature" }, 401, origin);
    const event = JSON.parse(raw);
    if (event.event === "payment.captured" || event.event === "order.paid") {
      const p = event.payload?.payment?.entity;
      if (p?.order_id && p?.id) {
        const { error } = await admin.rpc("_apply_payment", { p_order_id: p.order_id, p_payment_id: p.id });
        if (error) console.error(error);
      }
    }
    return json({ ok: true }, 200, origin);
  }

  // ---------------- Signed-in student ----------------
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: u, error: uErr } = await admin.auth.getUser(token);
  if (uErr || !u?.user) return json({ error: "Not signed in" }, 401, origin);
  const userId = u.user.id;
  const { data: prof } = await admin.from("profiles").select("role,is_disabled,email,full_name,phone").eq("id", userId).single();
  if (!prof || prof.is_disabled || prof.role !== "student") return json({ error: "Only active student accounts can buy plans" }, 403, origin);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }

  try {
    if (body.action === "create_order") {
      const { data: plan } = await admin.from("plans").select("*").eq("code", String(body.plan_code ?? "")).eq("is_active", true).single();
      if (!plan) return json({ error: "Unknown plan" }, 400, origin);

      const { data: ent } = await admin.from("entitlements").select("unlimited").eq("student_id", userId).maybeSingle();
      if (ent?.unlimited) return json({ error: "You already have the Unlimited plan" }, 400, origin);

      const receipt = `rcpt_${crypto.randomUUID().slice(0, 20)}`;
      const rp = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Basic " + btoa(`${KEY_ID}:${KEY_SECRET}`) },
        body: JSON.stringify({ amount: plan.price_paise, currency: "INR", receipt, notes: { student_id: userId, plan_code: plan.code } }),
      });
      const order = await rp.json();
      if (!rp.ok) { console.error(order); return json({ error: "Could not create payment order" }, 502, origin); }

      const { error: insErr } = await admin.from("payments").insert({
        student_id: userId, plan_code: plan.code, amount_paise: plan.price_paise, razorpay_order_id: order.id, status: "created",
      });
      if (insErr) return json({ error: insErr.message }, 500, origin);

      return json({
        order_id: order.id, amount: plan.price_paise, currency: "INR", key_id: KEY_ID,
        plan: { code: plan.code, name: plan.name },
        prefill: { name: prof.full_name, email: prof.email, contact: prof.phone ?? "" },
      }, 200, origin);
    }

    if (body.action === "verify") {
      const orderId = String(body.razorpay_order_id ?? "");
      const paymentId = String(body.razorpay_payment_id ?? "");
      const signature = String(body.razorpay_signature ?? "");
      const { data: pay } = await admin.from("payments").select("student_id,status").eq("razorpay_order_id", orderId).single();
      if (!pay || pay.student_id !== userId) return json({ error: "Order not found" }, 404, origin);

      const expected = await hmacHex(KEY_SECRET, `${orderId}|${paymentId}`);
      if (!safeEqual(expected, signature)) {
        await admin.from("payments").update({ status: "failed" }).eq("razorpay_order_id", orderId).neq("status", "paid");
        return json({ error: "Payment could not be verified" }, 400, origin);
      }
      const { data, error } = await admin.rpc("_apply_payment", { p_order_id: orderId, p_payment_id: paymentId });
      if (error) return json({ error: error.message }, 500, origin);
      return json({ ok: true, ...data }, 200, origin);
    }

    return json({ error: "Unknown action" }, 400, origin);
  } catch (e) {
    console.error(e);
    return json({ error: "Server error" }, 500, origin);
  }
});
