import { useEffect, useState } from "react";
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
  const [previewOpen, setPreviewOpenState] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied || previewOpen) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [copied, previewOpen]);

  const copyFullPrompt = async (fromPreview: boolean) => {
    const prompt = getResearchPrompts(locale).full;
    const didCopy = await copyText(prompt.text);
    if (didCopy) {
      setCopied(true);
      setManualCopy(false);
      setStatus(copy.askAiCopySuccess);
      trackEvent("ask_ai_prompt_copy", {
        ...eventParams(fromPreview ? "prompt_preview" : placement, locale, prompt),
        cta_id: `${fromPreview ? "prompt_preview" : placement}:ask_ai_prompt_copy`,
      });
      return true;
    }
    setCopied(false);
    setStatus(copy.askAiCopyFailure);
    setManualCopy(true);
    onPreviewOpen?.();
    setPreviewOpenState(true);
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
      const didCopy = await copyText(prompt.text);
      if (didCopy) {
        setCopied(true);
        setManualCopy(false);
        setStatus(copy.askAiCopySuccess);
        trackEvent("ask_ai_prompt_copy", {
          ...eventParams(placement, locale, prompt, provider),
          cta_id: `${placement}:ask_ai_prompt_copy:${provider.id}`,
        });
        return;
      }
      setCopied(false);
      setStatus(copy.askAiCopyFailure);
      setManualCopy(true);
      onPreviewOpen?.();
      setPreviewOpenState(true);
      return;
    }

    openExternal(destination);
  };

  const openPreview = () => {
    setManualCopy(false);
    setCopied(false);
    onPreviewOpen?.();
    setPreviewOpenState(true);
  };

  const setPreviewOpen = (open: boolean) => {
    setPreviewOpenState(open);
    if (!open) setCopied(false);
  };

  return {
    locale,
    copy,
    status,
    previewOpen,
    setPreviewOpen,
    manualCopy,
    copied,
    copyFullPrompt,
    chooseProvider,
    openPreview,
  };
}
