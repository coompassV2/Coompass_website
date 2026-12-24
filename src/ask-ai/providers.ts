import type { HandoffGroup, ResearchProvider } from "@/ask-ai/types";

const ICON_BASE = "/images/ask-ai/v1";
const VERIFIED_ON = "2026-12-24";

export function encodePrompt(prompt: string): string {
  return encodeURIComponent(prompt);
}

export function withPromptQuery(base: string, prompt: string, param = "q"): string {
  const url = new URL(base);
  if (url.protocol !== "https:") {
    throw new Error("Research destinations must use HTTPS.");
  }
  url.searchParams.set(param, prompt);
  return url.toString();
}

export const providers: ResearchProvider[] = [
  {
    id: "chatgpt",
    displayName: "ChatGPT",
    officialUrl: "https://chatgpt.com/",
    iconSrc: `${ICON_BASE}/openai.svg`,
    handoffMethod: "url_prefill",
    group: "opens_with_prompt",
    promptUrlBuilder: (prompt) => withPromptQuery("https://chatgpt.com/", prompt),
    useCompactPrompt: true,
    maxEncodedPromptLength: 7000,
    enabled: true,
    verificationStatus: "partially_verified",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
  {
    id: "mistral",
    displayName: "Mistral Le Chat",
    officialUrl: "https://chat.mistral.ai/chat",
    iconSrc: `${ICON_BASE}/mistralai.svg`,
    handoffMethod: "clipboard",
    group: "copy_then_paste",
    promptUrlBuilder: null,
    useCompactPrompt: false,
    maxEncodedPromptLength: null,
    enabled: true,
    verificationStatus: "clipboard_fallback",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
  {
    id: "perplexity",
    displayName: "Perplexity",
    officialUrl: "https://www.perplexity.ai/",
    iconSrc: `${ICON_BASE}/perplexity.svg`,
    handoffMethod: "url_submit",
    group: "starts_search",
    promptUrlBuilder: (prompt) => withPromptQuery("https://www.perplexity.ai/search", prompt),
    useCompactPrompt: false,
    maxEncodedPromptLength: 2000,
    enabled: true,
    verificationStatus: "partially_verified",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: true,
  },
  {
    id: "google_ai_mode",
    displayName: "Google AI Mode",
    officialUrl: "https://www.google.com/",
    iconSrc: `${ICON_BASE}/google.svg`,
    handoffMethod: "url_submit",
    group: "starts_search",
    promptUrlBuilder: (prompt) => withPromptQuery("https://www.google.com/search?udm=50", prompt),
    useCompactPrompt: false,
    maxEncodedPromptLength: 2000,
    enabled: true,
    verificationStatus: "partially_verified",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: true,
  },
  {
    id: "gemini",
    displayName: "Gemini",
    officialUrl: "https://gemini.google.com/app",
    iconSrc: `${ICON_BASE}/googlegemini.svg`,
    handoffMethod: "clipboard",
    group: "copy_then_paste",
    promptUrlBuilder: null,
    useCompactPrompt: false,
    maxEncodedPromptLength: null,
    enabled: true,
    verificationStatus: "clipboard_fallback",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
  {
    id: "claude",
    displayName: "Claude",
    officialUrl: "https://claude.ai/new",
    iconSrc: `${ICON_BASE}/claude.svg`,
    handoffMethod: "clipboard",
    group: "copy_then_paste",
    promptUrlBuilder: null,
    useCompactPrompt: false,
    maxEncodedPromptLength: null,
    enabled: true,
    verificationStatus: "clipboard_fallback",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
  {
    id: "grok",
    displayName: "Grok",
    officialUrl: "https://grok.com/",
    iconSrc: `${ICON_BASE}/grok.svg`,
    handoffMethod: "clipboard",
    group: "copy_then_paste",
    promptUrlBuilder: null,
    useCompactPrompt: false,
    maxEncodedPromptLength: null,
    enabled: true,
    verificationStatus: "clipboard_fallback",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
  {
    id: "copilot",
    displayName: "Microsoft Copilot",
    officialUrl: "https://copilot.com/",
    iconSrc: `${ICON_BASE}/microsoft-copilot.svg`,
    handoffMethod: "clipboard",
    group: "copy_then_paste",
    promptUrlBuilder: null,
    useCompactPrompt: false,
    maxEncodedPromptLength: null,
    enabled: true,
    verificationStatus: "clipboard_fallback",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
  {
    id: "deepseek",
    displayName: "DeepSeek",
    officialUrl: "https://chat.deepseek.com/",
    iconSrc: `${ICON_BASE}/deepseek.svg`,
    handoffMethod: "clipboard",
    group: "copy_then_paste",
    promptUrlBuilder: null,
    useCompactPrompt: false,
    maxEncodedPromptLength: null,
    enabled: true,
    verificationStatus: "clipboard_fallback",
    lastVerifiedAt: VERIFIED_ON,
    submitsOnOpen: false,
  },
];

export const HANDOFF_GROUP_ORDER: HandoffGroup[] = [
  "opens_with_prompt",
  "starts_search",
  "copy_then_paste",
];

export function getEnabledProviders(): ResearchProvider[] {
  return providers.filter((provider) => provider.enabled);
}

export function getProvider(id: string): ResearchProvider | undefined {
  return providers.find((provider) => provider.id === id);
}

export function providersByGroup(group: HandoffGroup): ResearchProvider[] {
  return getEnabledProviders().filter((provider) => provider.group === group);
}
