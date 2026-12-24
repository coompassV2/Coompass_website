import type { SiteLocale } from "@/i18n/locale";
import { getResearchPrompts, promptSize } from "@/ask-ai/prompts";
import type { AskAiPlacement, ResearchPrompt, ResearchProvider } from "@/ask-ai/types";

export function promptForProvider(provider: ResearchProvider, locale: SiteLocale): ResearchPrompt {
  const prompts = getResearchPrompts(locale);
  if (provider.handoffMethod === "url_submit") {
    return prompts.search;
  }
  if (provider.handoffMethod === "url_prefill") {
    const preferred = provider.useCompactPrompt ? prompts.compact : prompts.full;
    if (
      provider.maxEncodedPromptLength &&
      promptSize(preferred.text).encodedLength > provider.maxEncodedPromptLength
    ) {
      return prompts.compact;
    }
    return preferred;
  }
  return prompts.full;
}

export function destinationFor(provider: ResearchProvider, prompt: ResearchPrompt): string {
  if (
    provider.promptUrlBuilder &&
    (provider.handoffMethod === "url_prefill" || provider.handoffMethod === "url_submit")
  ) {
    const url = provider.promptUrlBuilder(prompt.text);
    if (
      provider.maxEncodedPromptLength &&
      promptSize(prompt.text).encodedLength > provider.maxEncodedPromptLength
    ) {
      return provider.officialUrl;
    }
    return url;
  }
  return provider.officialUrl;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && window.isSecureContext && typeof navigator.clipboard?.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the manual selection copy path.
  }

  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "0";
    field.style.left = "0";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.focus();
    field.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(field);
    return copied;
  } catch {
    return false;
  }
}

export function openExternal(url: string): Window | null {
  return window.open(url, "_blank", "noopener,noreferrer");
}

export function eventParams(
  placement: AskAiPlacement,
  locale: SiteLocale,
  prompt: ResearchPrompt,
  provider?: ResearchProvider,
) {
  return {
    placement,
    locale,
    prompt_id: prompt.id,
    prompt_version: prompt.version,
    ...(provider
      ? {
          provider: provider.id,
          handoff_method: provider.handoffMethod,
        }
      : {}),
  };
}
