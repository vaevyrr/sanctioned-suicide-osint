import { handleAuth, getSession, safeEqual } from "./auth.js";

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const STATUSES = new Set(["pending", "reviewing", "waitlisted", "accepted", "declined"]);
const ROLES = new Set(["Open-source Research", "Source Verification", "Research Writing", "Technical Research", "Website Development", "Editorial Review", "Community Support"]);

function response(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...headers } });
}
function corsHeaders(origin, env) {
  if (origin !== env.ALLOWED_ORIGIN) return {};
  return { "access-control-allow-origin": env.ALLOWED_ORIGIN, "access-control-allow-methods": "GET,POST,PATCH,DELETE,OPTIONS", "access-control-allow-headers": "content-type,authorization,x-reviewer-label", "vary": "Origin" };
}
function clean(value, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
const MAX_APPLICATION_BODY_BYTES = 12 * 1024;
async function readJsonLimited(request) {
  if (!/^application\/json(?:\s*;|\s*$)/i.test(request.headers.get("content-type") || "")) throw new TypeError("Expected application/json");
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_APPLICATION_BODY_BYTES) throw new RangeError("Request too large");
  if (!request.body) throw new SyntaxError("Missing request body");
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_APPLICATION_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  const parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new SyntaxError("Expected a JSON object");
  return parsed;
}
function validUrl(value) {
  if (!value) return "";
  try { const u = new URL(value); return ["https:", "http:"].includes(u.protocol) ? u.toString().slice(0, 500) : null; }
  catch { return null; }
}
async function admin(request, env) {
  const token = request.headers.get("authorization") || "";
  if (typeof env.ADMIN === "string" && env.ADMIN.length > 0 &&
      token.startsWith("Bearer ") && safeEqual(token.slice(7), env.ADMIN)) return true;
  const session = await getSession(request, env);
  return Boolean(session && session.account_type === "team" && session.status === "active");
}
function makeReference() {
  // 128 bits of randomness makes public reference guessing impractical.
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return "EI-" + Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

// D1 is the source of truth. Sheets is a private convenience copy for reviewers.
async function syncApplicationToSheets(env, application, action = "upsert") {
  if (!env.GOOGLE_SHEETS_URL || !env.GOOGLE_SHEETS_TOKEN) return false;
  try {
    const result = await fetch(env.GOOGLE_SHEETS_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: env.GOOGLE_SHEETS_TOKEN, action, application }),
      redirect: "follow"
    });
    if (!result.ok) return false;
    const body = await result.json();
    return body?.ok === true;
  } catch (_) {
    return false;
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") || "";
    const cors = corsHeaders(origin, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...cors, "access-control-max-age": "86400" } });
    if (origin && origin !== env.ALLOWED_ORIGIN) return response({ error: "Origin not allowed." }, 403);
    const url = new URL(request.url);
    const authResponse = await handleAuth(request, env, url, cors);
    if (authResponse) return authResponse;

    if (url.pathname === "/health" && request.method === "GET") return response({ ok: true, service: "Elarumi Investigates applications" }, 200, cors);

    if (url.pathname === "/api/applications" && request.method === "POST") {
      const applicant = await getSession(request, env);
      if (!applicant || applicant.account_type !== "applicant") return response({ error: "Create an applicant account and sign in before submitting an application." }, 401, cors);
      let body;
      try { body = await readJsonLimited(request); }
      catch (error) {
        return response({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400, cors);
      }
      // Honeypot: quietly accept bots without storing their submission.
      if (clean(body.website, 200)) return response({ ok: true, message: "Application received." }, 200, cors);
      const discord = clean(body.discord_username, 100);
      const intro = clean(body.introduction, 2000);
      const roles = Array.isArray(body.roles) ? [...new Set(body.roles.filter(r => ROLES.has(r)))] : [];
      const availability = clean(body.availability, 80);
      const preferred = clean(body.preferred_name, 100);
      const skills = clean(body.skills, 1500);
      const examples = validUrl(clean(body.examples_url, 500));
      const collaboration = clean(body.collaboration, 500);
      if (!discord || !intro || !roles.length || !availability || examples === null || body.standards_agreed !== true) {
        return response({ error: "Please complete the required fields and agree to the contributor standards." }, 400, cors);
      }
      // Limit repeat submissions without storing raw IP addresses.
      const sourceIp = request.headers.get("CF-Connecting-IP") || "";
      if (sourceIp) {
        const salt = env.RATE_LIMIT_SALT || env.ADMIN || "elarumi-application-rate-limit";
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + ":" + sourceIp));
        const ipHash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
        const day = new Date().toISOString().slice(0, 10);
        await env.DB.prepare("DELETE FROM submission_limits WHERE day < date(?, '-14 days')").bind(day).run();
        const limited = await env.DB.prepare(`INSERT INTO submission_limits (ip_hash, day, count) VALUES (?, ?, 1)
          ON CONFLICT(ip_hash, day) DO UPDATE SET count = count + 1 RETURNING count`).bind(ipHash, day).first();
        if (limited && limited.count > 5) return response({ error: "Submission limit reached. Please try again tomorrow." }, 429, cors);
      }
      const activeApplication = await env.DB.prepare("SELECT reference FROM applications WHERE account_id = ? AND status IN ('pending','reviewing','waitlisted') LIMIT 1").bind(applicant.id).first();
      if (activeApplication) return response({ error: "You already have an application under review (" + activeApplication.reference + "). Please wait for a decision before submitting another." }, 409, cors);
      const now = new Date().toISOString();
      const reference = makeReference();
      const id = crypto.randomUUID();
      const application = {
        id, account_id: applicant.id, reference, submitted_at: now, updated_at: now,
        discord_username: discord, preferred_name: preferred, roles,
        introduction: intro, skills, examples_url: examples || "",
        availability, collaboration, standards_agreed: true, status: "pending"
      };
      try {
        await env.DB.prepare(`INSERT INTO applications
          (id, account_id, reference, submitted_at, updated_at, discord_username, preferred_name, roles, introduction, skills, examples_url, availability, collaboration, standards_agreed, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'pending')`)
          .bind(id, applicant.id, reference, now, now, discord, preferred, JSON.stringify(roles), intro, skills, examples || "", availability, collaboration).run();
      } catch (e) {
        if (String(e).includes("UNIQUE")) return response({ error: "You already have an active application. Please wait for a decision before submitting another." }, 409, cors);
        console.error("Application insert failed", e);
        return response({ error: "We could not save your application. Please try again later." }, 503, cors);
      }

      // Never reject a successfully stored application because the optional Sheets copy is unavailable.
      const sheetsSynced = await syncApplicationToSheets(env, application);
      if (!sheetsSynced && env.GOOGLE_SHEETS_URL && env.GOOGLE_SHEETS_TOKEN) {
        console.warn("Google Sheets sync failed for application reference", reference);
        await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, actor_label, created_at) VALUES (?, ?, ?, ?, ?)")
          .bind(crypto.randomUUID(), reference, "sheets_sync_failed", "system", now).run();
      }

      if (env.DISCORD_WEBHOOK_URL) {
        const note = { content: null, embeds: [{ title: "New Elarumi Investigates application", description: `Reference: **${reference}**\nRoles: ${roles.join(", ")}\nAvailability: ${availability}\nStatus: Pending review\n\nOpen the private recruitment dashboard to review the application.`, color: 0xbd343c }] };
        try { await fetch(env.DISCORD_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(note) }); } catch (_) {}
      }
      return response({ ok: true, reference, message: "Your application has been received." }, 201, cors);
    }

    if (url.pathname === "/api/admin/applications" && request.method === "GET") {
      if (!(await admin(request, env))) return response({ error: "Unauthorised." }, 401, cors);
      const status = url.searchParams.get("status");
      const query = status && STATUSES.has(status)
        ? env.DB.prepare("SELECT * FROM applications WHERE status = ? ORDER BY submitted_at DESC LIMIT 300").bind(status)
        : env.DB.prepare("SELECT * FROM applications ORDER BY submitted_at DESC LIMIT 300");
      const result = await query.all();
      return response({ applications: (result.results || []).map(row => ({ ...row, roles: JSON.parse(row.roles || "[]") })) }, 200, cors);
    }

    if (url.pathname === "/api/admin/audit" && request.method === "GET") {
      if (!(await admin(request, env))) return response({ error: "Unauthorised." }, 401, cors);
      const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 100, 1), 300);
      const result = await env.DB.prepare("SELECT id, application_reference, action, from_status, to_status, actor_label, created_at FROM admin_audit ORDER BY created_at DESC LIMIT ?").bind(limit).all();
      return response({ events: result.results || [] }, 200, cors);
    }

    const syncMatch = url.pathname.match(/^\/api\/admin\/applications\/([a-f0-9-]+)\/sync$/i);
    if (syncMatch && request.method === "POST") {
      if (!(await admin(request, env))) return response({ error: "Unauthorised." }, 401, cors);
      const item = await env.DB.prepare("SELECT * FROM applications WHERE id = ?").bind(syncMatch[1]).first();
      if (!item) return response({ error: "Application not found." }, 404, cors);
      const synced = await syncApplicationToSheets(env, { ...item, roles: JSON.parse(item.roles || "[]"), standards_agreed: Boolean(item.standards_agreed) });
      if (!synced) {
        await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, actor_label, created_at) VALUES (?, ?, ?, ?, ?)")
          .bind(crypto.randomUUID(), item.reference, "sheets_sync_retry_failed", clean(request.headers.get("x-reviewer-label"), 80) || "authorised reviewer", new Date().toISOString()).run();
        return response({ error: "Google Sheets sync failed. The D1 record remains safe; check the receiver URL, secret and Apps Script deployment." }, 503, cors);
      }
      await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, actor_label, created_at) VALUES (?, ?, ?, ?, ?)").bind(crypto.randomUUID(), item.reference, "sheets_sync_retried", clean(request.headers.get("x-reviewer-label"), 80) || "authorised reviewer", new Date().toISOString()).run();
      return response({ ok: true }, 200, cors);
    }

    const match = url.pathname.match(/^\/api\/admin\/applications\/([a-f0-9-]+)$/i);
    if (match && request.method === "DELETE") {
      const authorization = request.headers.get("authorization") || "";
      if (typeof env.ADMIN !== "string" || !env.ADMIN ||
          !authorization.startsWith("Bearer ") || !safeEqual(authorization.slice(7), env.ADMIN)) {
        return response({ error: "Only the administrator can delete applications." }, 403, cors);
      }
      const item = await env.DB.prepare("SELECT id, reference, status FROM applications WHERE id = ?").bind(match[1]).first();
      if (!item) return response({ error: "Application not found." }, 404, cors);
      const now = new Date().toISOString();
      const actor = clean(request.headers.get("x-reviewer-label"), 80) || "authorised reviewer";
      await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, from_status, actor_label, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), item.reference, "application_deleted", item.status, actor, now).run();
      await env.DB.prepare("DELETE FROM applications WHERE id = ?").bind(match[1]).run();
      const sheetDeleted = await syncApplicationToSheets(env, { reference: item.reference }, "delete");
      if (!sheetDeleted && env.GOOGLE_SHEETS_URL && env.GOOGLE_SHEETS_TOKEN) {
        console.warn("Google Sheets deletion sync failed for application reference", item.reference);
        await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, actor_label, created_at) VALUES (?, ?, ?, ?, ?)")
          .bind(crypto.randomUUID(), item.reference, "sheets_delete_sync_failed", "system", new Date().toISOString()).run();
        return response({ ok: true, warning: "Deleted from D1, but the spreadsheet copy could not be confirmed. Remove that row manually." }, 200, cors);
      }
      return response({ ok: true }, 200, cors);
    }

    if (match && request.method === "PATCH") {
      if (!(await admin(request, env))) return response({ error: "Unauthorised." }, 401, cors);
      let body;
      try { body = await readJsonLimited(request); }
      catch (error) {
        return response({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400, cors);
      }
      const status = clean(body.status, 30);
      const notes = clean(body.reviewer_notes, 4000);
      if (!STATUSES.has(status)) return response({ error: "Invalid status." }, 400, cors);
      const before = await env.DB.prepare("SELECT reference, status FROM applications WHERE id = ?").bind(match[1]).first();
      if (!before) return response({ error: "Application not found." }, 404, cors);
      const now = new Date().toISOString();
      const result = await env.DB.prepare("UPDATE applications SET status = ?, reviewer_notes = ?, updated_at = ? WHERE id = ?")
        .bind(status, notes, now, match[1]).run();
      if (!result.meta?.changes) return response({ error: "Application not found." }, 404, cors);
      await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, from_status, to_status, actor_label, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), before.reference, "application_review_updated", before.status, status, clean(request.headers.get("x-reviewer-label"), 80) || "authorised reviewer", now).run();
      const updated = await env.DB.prepare("SELECT * FROM applications WHERE id = ?").bind(match[1]).first();
      if (updated) {
        const sheetsSynced = await syncApplicationToSheets(env, {
          ...updated,
          roles: JSON.parse(updated.roles || "[]"),
          standards_agreed: Boolean(updated.standards_agreed)
        });
        if (!sheetsSynced && env.GOOGLE_SHEETS_URL && env.GOOGLE_SHEETS_TOKEN) {
          console.warn("Google Sheets status sync failed for application reference", updated.reference);
          await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, actor_label, created_at) VALUES (?, ?, ?, ?, ?)")
            .bind(crypto.randomUUID(), updated.reference, "sheets_status_sync_failed", "system", new Date().toISOString()).run();
        }
      }
      return response({ ok: true }, 200, cors);
    }


    // Restricted research directory: active, approved team accounts only.
    if (url.pathname === "/api/research/records" && (request.method === "GET" || request.method === "POST")) {
      const member = await getSession(request, env);
      if (!member || member.account_type !== "team" || member.status !== "active") return response({ error: "Approved research-team access required." }, 401, cors);
      if (request.method === "GET") {
        const rows = await env.DB.prepare("SELECT id, title, category, observed_at, status, confidence, summary, evidence_ref, notes, created_at, updated_at FROM research_records ORDER BY updated_at DESC LIMIT 500").all();
        return response({ records: rows.results || [] }, 200, cors);
      }
      let body;
      try { body = await readJsonLimited(request); }
      catch (error) { return response({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400, cors); }
      const title = clean(body.title, 140);
      const category = clean(body.category, 60);
      const observedAt = clean(body.observed_at, 40);
      const status = clean(body.status, 30);
      const confidence = clean(body.confidence, 30);
      const summary = clean(body.summary, 1800);
      const evidenceRef = clean(body.evidence_ref, 120);
      const notes = clean(body.notes, 1800);
      const combined = [title, category, summary, evidenceRef, notes].join(" ");
      const hasUrl = combined.includes("http://") || combined.includes("https://") || /(?:^|\s)(?:www\.)?[a-z0-9-]+\.(?:onion|com|net|org|xyz|site|forum|io)(?:\b|\/)/i.test(combined);
      if (!title || !category || !summary || hasUrl || !["observed","corroborated","unverified","interpretation"].includes(status) || !["high","medium","low","not-rated"].includes(confidence)) {
        return response({ error: "Complete required fields, use valid evidence labels, and omit direct URLs or hostnames." }, 400, cors);
      }
      const id = crypto.randomUUID();
      const now = new Date().toISOString();
      await env.DB.prepare("INSERT INTO research_records (id,title,category,observed_at,status,confidence,summary,evidence_ref,notes,created_by,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id,title,category,observedAt,status,confidence,summary,evidenceRef,notes,member.email,now,now).run();
      return response({ ok: true, id }, 201, cors);
    }
    const researchMatch = url.pathname.match(/^\/api\/research\/records\/([a-f0-9-]+)$/i);
    if (researchMatch && request.method === "DELETE") {
      const member = await getSession(request, env);
      if (!member || member.account_type !== "team" || member.status !== "active") return response({ error: "Approved research-team access required." }, 401, cors);
      await env.DB.prepare("DELETE FROM research_records WHERE id = ?").bind(researchMatch[1]).run();
      return response({ ok: true }, 200, cors);
    }

    return response({ error: "Not found." }, 404, cors);
  }
};
