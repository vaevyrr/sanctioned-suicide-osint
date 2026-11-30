const SESSION_DAYS = 7;
const PASSWORD_ITERATIONS = 310000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
});
const clean = (v, max = 160) => typeof v === "string" ? v.trim().slice(0, max) : "";
const MAX_AUTH_BODY_BYTES = 12 * 1024;
export async function readJsonLimited(request) {
  if (!/^application\/json(?:\s*;|\s*$)/i.test(request.headers.get("content-type") || "")) throw new TypeError("Expected application/json");
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_AUTH_BODY_BYTES) throw new RangeError("Request too large");
  if (!request.body) throw new SyntaxError("Missing request body");
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_AUTH_BODY_BYTES) {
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
const hex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
const randomHex = (n = 32) => { const b = new Uint8Array(n); crypto.getRandomValues(b); return hex(b); };
const sha256 = async value => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const fromB64 = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));
// Best-effort byte comparison; JavaScript runtimes do not guarantee constant-time execution.
export function safeEqual(left, right) {
  const a = new TextEncoder().encode(left);
  const b = new TextEncoder().encode(right);
  let difference = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) difference |= (a[i] || 0) ^ (b[i] || 0);
  return difference === 0;
}
function hasAdminKey(request, env) {
  const authorization = request.headers.get("authorization") || "";
  return typeof env.ADMIN === "string" && env.ADMIN.length > 0 &&
    authorization.startsWith("Bearer ") && safeEqual(authorization.slice(7), env.ADMIN);
}

async function derivePassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: fromB64(salt), iterations: PASSWORD_ITERATIONS }, key, 256);
  return b64(bits);
}
async function createSession(env, account, request) {
  await env.DB.prepare("DELETE FROM auth_sessions WHERE expires_at <= ?").bind(new Date().toISOString()).run();
  const token = randomHex(32);
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_DAYS * 86400000).toISOString();
  await env.DB.prepare("INSERT INTO auth_sessions (id, account_id, token_hash, created_at, expires_at, ip_hash) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(crypto.randomUUID(), account.id, await sha256(token), now.toISOString(), expires,
      await sha256((env.RATE_LIMIT_SALT || "session-ip") + ":" + (request.headers.get("CF-Connecting-IP") || "unknown"))).run();
  return { token, expires_at: expires };
}
export async function registerRateLimited(env, request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = await sha256((env.RATE_LIMIT_SALT || "elarumi-auth-rate-limit") + ":registration:" + ip);
  const now = Date.now();
  const row = await env.DB.prepare("SELECT attempts, window_started FROM auth_login_limits WHERE key_hash = ?").bind(key).first();
  if (row && now - Date.parse(row.window_started) < 60 * 60 * 1000 && row.attempts >= 5) return true;
  if (!row || now - Date.parse(row.window_started) >= 60 * 60 * 1000) {
    await env.DB.prepare("INSERT INTO auth_login_limits (key_hash, attempts, window_started) VALUES (?, 1, ?) ON CONFLICT(key_hash) DO UPDATE SET attempts=1, window_started=excluded.window_started")
      .bind(key, new Date(now).toISOString()).run();
  } else {
    await env.DB.prepare("UPDATE auth_login_limits SET attempts=attempts+1 WHERE key_hash=?").bind(key).run();
  }
  return false;
}
export async function getSession(request, env) {
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!/^[a-f0-9]{64}$/i.test(token)) return null;
  const row = await env.DB.prepare(`SELECT a.id, a.email, a.display_name, a.account_type, a.status, a.created_at,
      s.id AS session_id, s.expires_at
    FROM auth_sessions s JOIN accounts a ON a.id = s.account_id
    WHERE s.token_hash = ? AND s.expires_at > ? LIMIT 1`)
    .bind(await sha256(token), new Date().toISOString()).first();
  return row && row.status === "active" ? { ...row, token_hash: await sha256(token) } : null;
}
async function loginRateLimited(env, email, request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = await sha256((env.RATE_LIMIT_SALT || "elarumi-auth-rate-limit") + ":" + email + ":" + ip);
  const now = Date.now();
  const row = await env.DB.prepare("SELECT attempts, window_started FROM auth_login_limits WHERE key_hash = ?").bind(key).first();
  if (row && now - Date.parse(row.window_started) < 15 * 60 * 1000 && row.attempts >= 8) return true;
  if (!row || now - Date.parse(row.window_started) >= 15 * 60 * 1000) {
    await env.DB.prepare("INSERT INTO auth_login_limits (key_hash, attempts, window_started) VALUES (?, 1, ?) ON CONFLICT(key_hash) DO UPDATE SET attempts=1, window_started=excluded.window_started")
      .bind(key, new Date(now).toISOString()).run();
  } else {
    await env.DB.prepare("UPDATE auth_login_limits SET attempts=attempts+1 WHERE key_hash=?").bind(key).run();
  }
  return false;
}
function publicAccount(row) {
  return { id: row.id, email: row.email, display_name: row.display_name, account_type: row.account_type, status: row.status, created_at: row.created_at };
}

export async function handleAuth(request, env, url, cors) {
  const path = url.pathname;
  if (!path.startsWith("/api/auth/") && path !== "/api/my/applications" && !path.startsWith("/api/admin/accounts")) return null;

  if (path === "/api/auth/register" && request.method === "POST") {
    let body;
    try { body = await readJsonLimited(request); }
    catch (error) {
      return json({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400, cors);
    }
    const email = clean(body.email, 254).toLowerCase();
    const displayName = clean(body.display_name, 80);
    const password = typeof body.password === "string" ? body.password : "";
    const accountType = body.account_type === "team" ? "team" : "applicant";
    if (!EMAIL_RE.test(email) || email.length > 254 || !displayName || password.length < 12 || password.length > 128) {
      return json({ error: "Enter a valid email and display name. Passwords must be 12–128 characters." }, 400, cors);
    }
    if (await registerRateLimited(env, request)) return json({ error: "Too many attempts. Try again in one hour." }, 429, cors);
    const id = crypto.randomUUID();
    const saltBytes = new Uint8Array(16); crypto.getRandomValues(saltBytes);
    const salt = b64(saltBytes);
    const hash = await derivePassword(password, salt);
    const now = new Date().toISOString();
    const status = accountType === "team" ? "pending" : "active";
    try {
      await env.DB.prepare("INSERT INTO accounts (id,email,display_name,password_hash,password_salt,account_type,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)")
        .bind(id, email, displayName, hash, salt, accountType, status, now, now).run();
    } catch (error) {
      if (String(error).includes("UNIQUE")) return json({ error: "An account with this email already exists." }, 409, cors);
      console.error("Account registration failed", error);
      return json({ error: "We could not create your account. Please try again later." }, 503, cors);
    }
    if (status === "pending" && env.DISCORD_WEBHOOK_URL) {
      try {
        await fetch(env.DISCORD_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ embeds: [{ title: "New team access request", description: "A team account is awaiting administrator approval. Account ID: " + id, color: 0xbd343c }] }) });
      } catch (_) {}
    }
    if (status === "pending") return json({ ok: true, pending_approval: true, message: "Your team account request has been received. An administrator must approve it before you can sign in." }, 201, cors);
    const account = { id, email, display_name: displayName, account_type: accountType, status, created_at: now };
    const session = await createSession(env, account, request);
    return json({ ok: true, account: publicAccount(account), ...session }, 201, cors);
  }

  if (path === "/api/auth/login" && request.method === "POST") {
    let body;
    try { body = await readJsonLimited(request); }
    catch (error) {
      return json({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400, cors);
    }
    const email = clean(body.email, 254).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    if (!EMAIL_RE.test(email) || !password || password.length > 128) return json({ error: "Invalid email or password." }, 400, cors);
    if (await loginRateLimited(env, email, request)) return json({ error: "Too many sign-in attempts. Try again in 15 minutes." }, 429, cors);
    const account = await env.DB.prepare("SELECT * FROM accounts WHERE email=?").bind(email).first();
    // Run a derivation even for unknown accounts to reduce account-enumeration timing differences.
    const salt = account?.password_salt || "AAAAAAAAAAAAAAAAAAAAAA==";
    const candidate = await derivePassword(password, salt);
    if (!account || !safeEqual(candidate, account.password_hash || "")) return json({ error: "Invalid email or password." }, 401, cors);
    if (account.status === "pending") return json({ error: "Your team account is awaiting administrator approval." }, 403, cors);
    if (account.status !== "active") return json({ error: "This account is not active. Contact the project administrator." }, 403, cors);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    await env.DB.prepare("DELETE FROM auth_login_limits WHERE key_hash = ?").bind(await sha256((env.RATE_LIMIT_SALT || "elarumi-auth-rate-limit") + ":" + email + ":" + ip)).run();
    const session = await createSession(env, account, request);
    return json({ ok: true, account: publicAccount(account), ...session }, 200, cors);
  }

  if (path === "/api/auth/me" && request.method === "GET") {
    const session = await getSession(request, env);
    if (!session) return json({ error: "Please sign in again." }, 401, cors);
    return json({ account: publicAccount(session), expires_at: session.expires_at }, 200, cors);
  }

  if (path === "/api/auth/logout" && request.method === "POST") {
    const session = await getSession(request, env);
    if (session) await env.DB.prepare("DELETE FROM auth_sessions WHERE id=?").bind(session.session_id).run();
    return json({ ok: true }, 200, cors);
  }

  if (path === "/api/my/applications" && request.method === "GET") {
    const session = await getSession(request, env);
    if (!session) return json({ error: "Please sign in again." }, 401, cors);
    const rows = await env.DB.prepare("SELECT reference, submitted_at, updated_at, status FROM applications WHERE account_id=? ORDER BY submitted_at DESC")
      .bind(session.id).all();
    return json({ applications: rows.results || [] }, 200, cors);
  }

  if (path === "/api/admin/accounts" && request.method === "GET") {
    if (!hasAdminKey(request, env)) return json({ error: "Unauthorised." }, 401, cors);
    const rows = await env.DB.prepare("SELECT id,email,display_name,account_type,status,created_at FROM accounts WHERE account_type='team' ORDER BY created_at DESC LIMIT 200").all();
    return json({ accounts: rows.results || [] }, 200, cors);
  }

  const accountMatch = path.match(/^\/api\/admin\/accounts\/([a-f0-9-]+)$/i);
  if (accountMatch && request.method === "PATCH") {
    if (!hasAdminKey(request, env)) return json({ error: "Unauthorised." }, 401, cors);
    let body;
    try { body = await readJsonLimited(request); }
    catch (error) {
      return json({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400, cors);
    }
    const status = clean(body.status, 20);
    if (!["active", "rejected", "suspended"].includes(status)) return json({ error: "Invalid account status." }, 400, cors);
    const now = new Date().toISOString();
    const account = await env.DB.prepare("SELECT id,email,account_type,status FROM accounts WHERE id=?").bind(accountMatch[1]).first();
    if (!account) return json({ error: "Account not found." }, 404, cors);
    if (account.account_type !== "team") return json({ error: "Only team account requests can be approved here." }, 400, cors);
    await env.DB.prepare("UPDATE accounts SET status=?,updated_at=? WHERE id=?").bind(status, now, account.id).run();
    if (status !== "active") await env.DB.prepare("DELETE FROM auth_sessions WHERE account_id=?").bind(account.id).run();
    const action = status === "active" ? "team_account_approved" : status === "rejected" ? "team_account_rejected" : "team_account_suspended";
    await env.DB.prepare("INSERT INTO admin_audit (id, application_reference, action, actor_label, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(crypto.randomUUID(), "TEAM:" + account.id, action, "administrator", now).run();
    return json({ ok: true }, 200, cors);
  }

  return json({ error: "Not found." }, 404, cors);
}
