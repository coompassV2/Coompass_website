import { useState } from "react";
import { trackEvent } from "@/analytics/track";
import { copyText, destinationFor, eventParams, openExternal, promptForProvider } from "@/ask-ai/handoff";
import { getResearchPrompts } from "@/ask-ai/prompts";
import type { AskAiPlacement, ResearchProvider } from "@/ask-ai/types";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

export function useAskAiActions(placement: AskAiPlacement, onPreviewOpen?: () => void) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const [status, setStatus] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);

  const copyFullPrompt = async (fromPreview: boolean) => {
    const prompt = getResearchPrompts(locale).full;
    const copied = await copyText(prompt.text);
    if (copied) {
      setStatus(copy.askAiCopySuccess);
      trackEvent("ask_ai_prompt_copy", {
        ...eventParams(fromPreview ? "prompt_preview" : placement, locale, prompt),
        cta_id: `${fromPreview ? "prompt_preview" : placement}:ask_ai_prompt_copy`,
      });
      return true;
    }
    setStatus(copy.askAiCopyFailure);
    setManualCopy(true);
    onPreviewOpen?.();
    setPreviewOpen(true);
    return false;
  };

  const chooseProvider = async (provider: ResearchProvider) => {
    const prompt = promptForProvider(provider, locale);
    const destination = destinationFor(provider, prompt);
    trackEvent("ask_ai_provider_click", {
      ...eventParams(placement, locale, prompt, provider),
      cta_id: `${placement}:ask_ai_provider_click:${provider.id}`,
    });

    if (provider.handoffMethod === "clipboard") {
      openExternal(destination);
      const copied = await copyText(prompt.text);
      if (copied) {
        setStatus(copy.askAiCopySuccess);
        trackEvent("ask_ai_prompt_copy", {
          ...eventParams(placement, locale, prompt, provider),
          cta_id: `${placement}:ask_ai_prompt_copy:${provider.id}`,
        });
        return;
      }
      setStatus(copy.askAiCopyFailure);
      setManualCopy(true);
      onPreviewOpen?.();
      setPreviewOpen(true);
      return;
    }

    openExternal(destination);
  };

  const openPreview = () => {
    setManualCopy(false);
    onPreviewOpen?.();
    setPreviewOpen(true);
  };

  return {
    locale,
    copy,
    status,
    previewOpen,
    setPreviewOpen,
    manualCopy,
    copyFullPrompt,
    chooseProvider,
    openPreview,
  };
}
