import type { SiteLocale } from "@/i18n/locale";

export type AskAiPlacement = "header" | "header_mobile" | "footer" | "prompt_preview";

export type HandoffMethod = "url_prefill" | "url_submit" | "clipboard";

export type HandoffGroup = "opens_with_prompt" | "starts_search" | "copy_then_paste";

export type VerificationStatus = "verified" | "partially_verified" | "unverified" | "clipboard_fallback";

export type PromptId =
  | "coompass_product_research"
  | "coompass_product_research_compact"
  | "coompass_product_search";

export type ResearchContextType =
  | "product"
  | "solution"
  | "persona"
  | "customer_story"
  | "article";

export interface ResearchPrompt {
  id: PromptId;
  version: string;
  locale: SiteLocale;
  text: string;
}

export interface ResearchProvider {
  id: string;
  displayName: string;
  officialUrl: string;
  iconSrc: string;
  handoffMethod: HandoffMethod;
  group: HandoffGroup;
  promptUrlBuilder: ((prompt: string) => string) | null;
  useCompactPrompt: boolean;
  maxEncodedPromptLength: number | null;
  enabled: boolean;
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string;
  submitsOnOpen: boolean;
}

export interface ResearchContext {
  type: ResearchContextType;
  id: string;
}
