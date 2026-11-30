import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigin = "https://vaevyrr.github.io";
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const categories = new Set(["Website issue", "Accessibility", "Suggestion", "Reader experience", "Other"]);

const MAX_BODY_BYTES = 12 * 1024;
async function readJsonLimited(req: Request): Promise<Record<string, unknown>> {
  if (!/^application\/json(?:\s*;|\s*$)/i.test(req.headers.get("content-type") || "")) throw new TypeError("Expected application/json");
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) throw new RangeError("Request too large");
  if (!req.body) throw new SyntaxError("Missing request body");
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  const parsed: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new SyntaxError("Expected a JSON object");
  return parsed as Record<string, unknown>;
}

async function hashRateKey(ip: string, salt: string) {
  const bytes = new TextEncoder().encode(salt + ":" + ip);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    if (origin !== allowedOrigin) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: corsHeaders });
  }
  if (origin !== allowedOrigin) return json({ error: "Origin not allowed." }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  let body: Record<string, unknown>;
  try {
    body = await readJsonLimited(req);
  } catch (error) {
    return json({ error: error instanceof RangeError ? "Request is too large." : "Invalid request." }, error instanceof RangeError ? 413 : 400);
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return json({ ok: true, message: "Thank you. Your request has been received." }, 200);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const rateSalt = Deno.env.get("RATE_LIMIT_SALT");
  if (!supabaseUrl || !serviceKey || !rateSalt) {
    return json({ error: "The submission service is not configured." }, 503);
  }

  const client = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const keyHash = await hashRateKey(forwarded, rateSalt);
  const day = new Date().toISOString().slice(0, 10);
  const { data: allowed, error: rateError } = await client.rpc("consume_public_form_rate_limit", {
    p_key_hash: keyHash, p_day: day, p_limit: 5,
  });
  if (rateError) return json({ error: "The service is temporarily unavailable." }, 503);
  if (!allowed) return json({ error: "Submission limit reached. Please try again tomorrow." }, 429);

  if (body.type === "feedback") {
    const category = body.category;
    const message = body.message;
    const email = body.email;
    if (typeof category !== "string" || !categories.has(category) ||
        typeof message !== "string" || message.trim().length < 1 || message.length > 3000 ||
        body.privacy_acknowledged !== true ||
        (email !== undefined && email !== "" && (typeof email !== "string" || email.length > 254 || !emailPattern.test(email)))) {
      return json({ error: "Please check the form and try again." }, 400);
    }
    const { error } = await client.from("public_feedback").insert({
      category, message: message.trim(), reply_email: email || null,
    });
    if (error) return json({ error: "We could not save your feedback. Please try again later." }, 503);
    return json({ ok: true, message: "Thank you. Your feedback has been received." }, 201);
  }

  if (body.type === "newsletter") {
    const email = body.email;
    if (typeof email !== "string" || email.length > 254 || !emailPattern.test(email) || body.consent !== true) {
      return json({ error: "Please enter a valid email address and confirm consent." }, 400);
    }
    const apiKey = Deno.env.get("BREVO_API_KEY");
    const listId = Number(Deno.env.get("BREVO_LIST_ID"));
    const templateId = Number(Deno.env.get("BREVO_DOI_TEMPLATE_ID"));
    const redirectUrl = Deno.env.get("BREVO_REDIRECT_URL");
    if (!apiKey || !Number.isInteger(listId) || listId < 1 ||
        !Number.isInteger(templateId) || templateId < 1 || !redirectUrl) {
      return json({ error: "Newsletter sign-up is not configured yet." }, 503);
    }

    const response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        includeListIds: [listId],
        templateId,
        redirectionUrl: redirectUrl,
      }),
    });
    if (!response.ok && response.status !== 204) {
      // Avoid logging the address or provider response, which may contain personal data.
      return json({ error: "We could not start email confirmation. Please try again later." }, 502);
    }
    return json({
      ok: true,
      message: "If this address can be subscribed, a confirmation email will be sent. Please check your inbox.",
    }, 200);
  }

  return json({ error: "Unknown form type." }, 400);
});
