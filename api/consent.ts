import {
  isConsentStoreConfigured,
  parseConsentWrite,
  recordConsentEvidence,
} from "./lib/consentEvidence";

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return json(405, { ok: false, error: "method_not_allowed" });
  }

  if (!isConsentStoreConfigured()) {
    return json(503, { ok: false, error: "store_unavailable" });
  }

  let payload: unknown;
  try {
    payload = await request.json();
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
