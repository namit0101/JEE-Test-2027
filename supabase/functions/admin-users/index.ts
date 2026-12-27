// Supabase Edge Function: admin-users
// Privileged student-account operations. The service-role key lives ONLY here,
// as a Supabase secret, and never reaches the browser.
//
// Actions (POST JSON { action, ... }):
//   create_student   { email, password, full_name, student_code, phone?, date_of_birth?, compensatory_time? }
//   update_student   { id, full_name?, student_code?, phone?, date_of_birth?, compensatory_time? }
//   set_disabled     { id, disabled }
//   reset_password   { id, redirect_to }   -> sends the student a secure reset email
//
// Every call verifies that the caller's JWT belongs to an enabled admin.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
const ALLOWED_ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "*").split(",").map((s) => s.trim());

function cors(origin: string | null) {
  const allow = ALLOWED_ORIGINS.includes("*") ? "*" : (origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]);
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function json(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json" },
  });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : undefined);

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

  const authHeader = req.headers.get("Authorization") ?? "";
  const token = authHeader.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Not signed in" }, 401, origin);

  const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false } });

  // 1. Who is calling, and are they an enabled admin?
  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  if (userErr || !userData?.user) return json({ error: "Invalid session" }, 401, origin);
  const caller = userData.user;
  const { data: callerProfile } = await admin.from("profiles").select("role,is_disabled,email").eq("id", caller.id).single();
  if (!callerProfile || callerProfile.role !== "admin" || callerProfile.is_disabled) {
    return json({ error: "Admins only" }, 403, origin);
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }

  const audit = (action: string, entityId: string | null, details: unknown) =>
    admin.from("audit_log").insert({
      actor_id: caller.id, actor_email: callerProfile.email, action, entity: "student_account",
      entity_id: entityId, details,
    });

  // Guard: the target of update/disable/reset must be a student, not another admin.
  const loadStudent = async (id: unknown) => {
    if (typeof id !== "string") return null;
    const { data } = await admin.from("profiles").select("id,email,role").eq("id", id).single();
    return data && data.role === "student" ? data : null;
  };

  try {
    switch (body.action) {
      case "create_student": {
        const email = clean(body.email)?.toLowerCase();
        const password = typeof body.password === "string" ? body.password : "";
        const full_name = clean(body.full_name) ?? "";
        const student_code = clean(body.student_code, 40) || null;
        if (!email || !EMAIL_RE.test(email)) return json({ error: "Valid email required" }, 400, origin);
        if (password.length < 8) return json({ error: "Password must be at least 8 characters" }, 400, origin);
        if (!full_name) return json({ error: "Full name required" }, 400, origin);

        const { data, error } = await admin.auth.admin.createUser({
          email, password, email_confirm: true,
          user_metadata: { full_name, student_code },
        });
        if (error) return json({ error: error.message }, 400, origin);

        const id = data.user!.id;
        const { error: pErr } = await admin.from("profiles").upsert({
          id, email, full_name, student_code, role: "student",
          phone: clean(body.phone, 30) || null,
          date_of_birth: clean(body.date_of_birth, 10) || null,
          compensatory_time: body.compensatory_time === true,
        });
        if (pErr) {
          await admin.auth.admin.deleteUser(id);
          return json({ error: pErr.message }, 400, origin);
        }
        await audit("create", id, { email, full_name, student_code });
        return json({ ok: true, id }, 200, origin);
      }

      case "update_student": {
        const target = await loadStudent(body.id);
        if (!target) return json({ error: "Student not found" }, 404, origin);
        const patch: Record<string, unknown> = {};
        if (body.full_name !== undefined) patch.full_name = clean(body.full_name) ?? "";
        if (body.student_code !== undefined) patch.student_code = clean(body.student_code, 40) || null;
        if (body.phone !== undefined) patch.phone = clean(body.phone, 30) || null;
        if (body.date_of_birth !== undefined) patch.date_of_birth = clean(body.date_of_birth, 10) || null;
        if (body.compensatory_time !== undefined) patch.compensatory_time = body.compensatory_time === true;
        const { error } = await admin.from("profiles").update(patch).eq("id", target.id);
        if (error) return json({ error: error.message }, 400, origin);
        await audit("update", target.id, patch);
        return json({ ok: true }, 200, origin);
      }

      case "set_disabled": {
        const target = await loadStudent(body.id);
        if (!target) return json({ error: "Student not found" }, 404, origin);
        const disabled = body.disabled === true;
        // Ban in Auth (blocks new sign-ins and token refresh) and flag the profile (blocks RPCs at once).
        const { error: aErr } = await admin.auth.admin.updateUserById(target.id, {
          ban_duration: disabled ? "876000h" : "none",
        });
        if (aErr) return json({ error: aErr.message }, 400, origin);
        await admin.from("profiles").update({ is_disabled: disabled }).eq("id", target.id);
        await audit(disabled ? "disable" : "enable", target.id, { email: target.email });
        return json({ ok: true }, 200, origin);
      }

      case "reset_password": {
        const target = await loadStudent(body.id);
        if (!target) return json({ error: "Student not found" }, 404, origin);
        // The student receives a one-time link by email and chooses their own new password.
        // The admin never sees or sets it.
        const anon = createClient(SUPABASE_URL, ANON_KEY, { auth: { persistSession: false } });
        const redirectTo = clean(body.redirect_to, 500);
        const { error } = await anon.auth.resetPasswordForEmail(target.email, redirectTo ? { redirectTo } : undefined);
        if (error) return json({ error: error.message }, 400, origin);
        await audit("password_reset_sent", target.id, { email: target.email });
        return json({ ok: true }, 200, origin);
      }

      default:
        return json({ error: "Unknown action" }, 400, origin);
    }
  } catch (e) {
    console.error(e);
    return json({ error: "Server error" }, 500, origin);
  }
});
