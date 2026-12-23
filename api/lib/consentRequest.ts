import {
  isConsentStoreConfigured,
  parseConsentWrite,
  recordConsentEvidence,
} from "./consentEvidence.js";

const MAX_BODY_BYTES = 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 30;
const hits = new Map<string, number[]>();

const ALLOWED_ORIGINS = new Set([
  "https://coompass.org",
  "https://www.coompass.org",
]);

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function originFromReferer(referer: string | null): string | null {
  if (!referer) return null;
  try {
    return new URL(referer).origin;
  } catch {
    return null;
  }
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const url = new URL(origin);
    return (
      (url.hostname === "localhost" || url.hostname === "127.0.0.1") &&
      (url.protocol === "http:" || url.protocol === "https:")
    );
  } catch {
    return false;
  }
}

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function handleConsentRequest(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return json(405, { ok: false, error: "method_not_allowed" });
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(415, { ok: false, error: "unsupported_media_type" });
  }

  const origin = request.headers.get("origin") || originFromReferer(request.headers.get("referer"));
  if (!isAllowedOrigin(origin)) {
    return json(403, { ok: false, error: "forbidden_origin" });
  }

  if (isRateLimited(clientKey(request))) {
    return json(429, { ok: false, error: "rate_limited" });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: "payload_too_large" });
  }

  if (!isConsentStoreConfigured()) {
    return json(503, { ok: false, error: "store_unavailable" });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }

  const input = parseConsentWrite(payload);
  if (!input) {
    return json(400, { ok: false, error: "invalid_consent" });
  }

  try {
    const record = await recordConsentEvidence(input);
    return json(200, {
      ok: true,
      consentId: record.consentId,
      recordedAt: record.recordedAt,
      policyVersion: record.policyVersion,
    });
  } catch {
    return json(503, { ok: false, error: "store_unavailable" });
  }
}
