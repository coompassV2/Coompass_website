import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";

export const CONSENT_POLICY_VERSION = "2026-12-23-4";
export const CONSENT_HISTORY_LIMIT = 12;
export const CONSENT_RETENTION_DAYS = 730;

const CONSENT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type ConsentChoice = "granted" | "denied";

export type ConsentEvidenceEntry = {
  analytics: ConsentChoice;
  recordedAt: string;
  policyVersion: string;
};

export type ConsentEvidenceRecord = {
  consentId: string;
  analytics: ConsentChoice;
  recordedAt: string;
  policyVersion: string;
  history: ConsentEvidenceEntry[];
};

type ConsentWriteInput = {
  consentId: string;
  analytics: ConsentChoice;
  policyVersion: string;
};

function isConsentChoice(value: unknown): value is ConsentChoice {
  return value === "granted" || value === "denied";
}

export function parseConsentWrite(body: unknown): ConsentWriteInput | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;
  if (typeof input.consentId !== "string" || !CONSENT_ID_PATTERN.test(input.consentId)) return null;
  if (!isConsentChoice(input.analytics)) return null;
  if (input.policyVersion !== CONSENT_POLICY_VERSION) return null;
  return {
    consentId: input.consentId.toLowerCase(),
    analytics: input.analytics,
    policyVersion: CONSENT_POLICY_VERSION,
  };
}

function blobPath(consentId: string): string {
  return `consent/${consentId}.json`;
}

function localDir(): string {
  return path.join(process.cwd(), ".consent-evidence");
}

function isVercelPreview(): boolean {
  return Boolean(process.env.VERCEL) && process.env.VERCEL_ENV !== "production";
}

function privateBlobAuth(): { token: string } | null {
  if (isVercelPreview()) return null;
  const token = process.env.CONSENT_READ_WRITE_TOKEN?.trim();
  return token ? { token } : null;
}

function canUseLocalStore(): boolean {
  return !process.env.VERCEL;
}

function retentionLooksValid(expiresAt: Date | undefined): boolean {
  if (!expiresAt) return false;
  const days = (expiresAt.getTime() - Date.now()) / 86_400_000;
  return days >= 728 && days <= 732;
}

async function readExisting(consentId: string): Promise<ConsentEvidenceRecord | null> {
  const auth = privateBlobAuth();
  if (auth) {
    const result = await get(blobPath(consentId), {
      access: "private",
      token: auth.token,
      useCache: false,
    });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as ConsentEvidenceRecord;
  }

  if (!canUseLocalStore()) return null;
  try {
    const raw = await readFile(path.join(localDir(), `${consentId}.json`), "utf8");
    return JSON.parse(raw) as ConsentEvidenceRecord;
  } catch {
    return null;
  }
}

async function writeRecord(record: ConsentEvidenceRecord): Promise<void> {
  const body = JSON.stringify(record);
  const auth = privateBlobAuth();
  if (auth) {
    const blob = await put(blobPath(record.consentId), body, {
      access: "private",
      token: auth.token,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
      ttlDays: CONSENT_RETENTION_DAYS,
    });
    if (!retentionLooksValid(blob.expiresAt)) {
      throw new Error("Consent evidence retention was not applied");
    }
    return;
  }

  if (!canUseLocalStore()) {
    throw new Error("Consent evidence store is not configured");
  }

  await mkdir(localDir(), { recursive: true });
  await writeFile(path.join(localDir(), `${record.consentId}.json`), body, "utf8");
}

export async function recordConsentEvidence(input: ConsentWriteInput): Promise<ConsentEvidenceRecord> {
  const recordedAt = new Date().toISOString();
  const previous = await readExisting(input.consentId);
  const entry: ConsentEvidenceEntry = {
    analytics: input.analytics,
    recordedAt,
    policyVersion: input.policyVersion,
  };
  const record: ConsentEvidenceRecord = {
    consentId: input.consentId,
    analytics: input.analytics,
    recordedAt,
    policyVersion: input.policyVersion,
    history: [...(previous?.history ?? []), entry].slice(-CONSENT_HISTORY_LIMIT),
  };
  await writeRecord(record);
  return record;
}

export function isConsentStoreConfigured(): boolean {
  if (isVercelPreview()) return false;
  return Boolean(privateBlobAuth()) || canUseLocalStore();
}
