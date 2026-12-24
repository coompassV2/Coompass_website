import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronDown, Sparkles } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { trackEvent } from "@/analytics/track";
import { eventParams } from "@/ask-ai/handoff";
import { getResearchPrompts } from "@/ask-ai/prompts";
import { HANDOFF_GROUP_ORDER, providersByGroup } from "@/ask-ai/providers";
import type { AskAiPlacement, HandoffGroup, ResearchProvider } from "@/ask-ai/types";
import { useAskAiActions } from "@/components/ask-ai/useAskAiActions";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

function groupLabel(group: HandoffGroup, copy: ReturnType<typeof getUiCopy>): string {
  if (group === "opens_with_prompt") return copy.askAiOpensWithPrompt;
  if (group === "starts_search") return copy.askAiStartsSearch;
  return copy.askAiCopyThenPaste;
}

function ProviderMark({ provider }: { provider: ResearchProvider }) {
  return <img src={provider.iconSrc} alt="" width={20} height={20} className="h-5 w-5 shrink-0" />;
}

function ProviderButton({
  provider,
  tone,
  layout,
  onSelect,
}: {
  provider: ResearchProvider;
  tone: Tone;
  layout: "stack" | "mega";
  onSelect: () => void;
}) {
  const isDark = tone === "dark";

  if (layout === "mega") {
    return (
      <button
        type="button"
        onClick={onSelect}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5f4d] focus-visible:ring-offset-2"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f8f0]">
          <ProviderMark provider={provider} />
        </span>
        <span className="block whitespace-nowrap text-sm font-medium leading-none text-slate-900">{provider.displayName}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isDark
          ? "text-white hover:bg-white/10 focus-visible:ring-[#93eac1] focus-visible:ring-offset-[#10241f]"
          : "text-slate-800 hover:bg-slate-50 focus-visible:ring-[#0f5f4d] focus-visible:ring-offset-white",
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
        <ProviderMark provider={provider} />
      </span>
      <span>{provider.displayName}</span>
    </button>
  );
}

function CopyPromptButton({
  copied,
  onCopy,
  variant,
  tone = "light",
}: {
  copied: boolean;
  onCopy: () => void;
  variant: "solid" | "text" | "small";
  tone?: Tone;
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const label = copied ? copy.askAiCopied : copy.askAiCopyPrompt;

  if (variant === "solid" || variant === "small") {
    const compact = variant === "small";
    return (
      <button
        type="button"
        onClick={onCopy}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
          copied
            ? "bg-[#93eac1] text-[#10241f] hover:bg-[#b4f3d4] focus-visible:ring-[#0f5f4d]"
            : compact
              ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-[#0f5f4d]"
              : "bg-[#10241f] text-white hover:bg-[#0f5f4d] focus-visible:ring-[#0f5f4d]",
        )}
      >
        {copied ? <Check className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" /> : null}
        {label}
      </button>
    );
  }

  const isDark = tone === "dark";
  return (
    <button
      type="button"
      onClick={onCopy}
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        copied
          ? isDark
            ? "font-medium text-[#93eac1] focus-visible:ring-[#93eac1] focus-visible:ring-offset-[#10241f]"
            : "font-medium text-[#0f5f4d] focus-visible:ring-[#0f5f4d]"
          : isDark
            ? "text-white/80 hover:text-white focus-visible:ring-[#93eac1] focus-visible:ring-offset-[#10241f]"
            : "text-slate-600 hover:text-[#10241f] focus-visible:ring-[#0f5f4d]",
      )}
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
      {label}
    </button>
  );
}

function PromptPreviewBody({
  manualCopy,
  copied,
  status,
  onCopy,
  compact = false,
  showCopy = true,
}: {
  manualCopy: boolean;
  copied: boolean;
  status: string;
  onCopy: () => void;
  compact?: boolean;
  showCopy?: boolean;
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const prompt = getResearchPrompts(locale).full;

  return (
    <>
      <p className={cn("leading-relaxed text-slate-600", compact ? "mt-2 text-xs" : "mt-2 text-sm")}>
        {manualCopy ? copy.askAiCopyFailure : copy.askAiPromptNote}
      </p>
      <pre
        className={cn(
          "mt-3 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-[#f7f8f6] text-left leading-relaxed text-slate-800",
          compact ? "max-h-56 p-3 text-xs" : "mt-4 min-h-0 flex-1 p-4 text-sm",
        )}
      >
        {prompt.text}
      </pre>
      {showCopy ? (
        <div className={cn("flex flex-wrap items-center gap-3", compact ? "mt-3" : "mt-4")}>
          <CopyPromptButton copied={copied} onCopy={onCopy} variant={compact ? "small" : "solid"} />
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
    </>
  );
}

function PromptDialog({
  open,
  onOpenChange,
  manualCopy,
  copied,
  status,
  onCopy,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  manualCopy: boolean;
  copied: boolean;
  status: string;
  onCopy: () => void;
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const prompt = getResearchPrompts(locale).full;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="z-[70] bg-black/60" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[70] flex max-h-[min(90vh,44rem)] w-[min(calc(100vw-1.5rem),40rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl outline-none">
          <DialogTitle className="pr-8 text-lg font-semibold text-[#10241f]">{copy.askAiPromptTitle}</DialogTitle>
          <DialogDescription className="sr-only">
            {manualCopy ? copy.askAiCopyFailure : copy.askAiPromptNote}
          </DialogDescription>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {manualCopy ? copy.askAiCopyFailure : copy.askAiPromptNote}
          </p>
          <pre className="mt-4 min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-[#f7f8f6] p-4 text-left text-sm leading-relaxed text-slate-800">
            {prompt.text}
          </pre>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <CopyPromptButton copied={copied} onCopy={onCopy} variant="solid" />
            <DialogClose asChild>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5f4d] focus-visible:ring-offset-2"
              >
                {copy.askAiClose}
              </button>
            </DialogClose>
          </div>
          <p className="sr-only" aria-live="polite">
            {status}
          </p>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

function PromptPanelView({
  manualCopy,
  copied,
  status,
  onCopy,
  onBack,
}: {
  manualCopy: boolean;
  copied: boolean;
  status: string;
  onCopy: () => void;
  onBack: () => void;
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const backRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    backRef.current?.focus();
  }, []);

  return (
    <div className="px-3 pb-4 pt-3">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <button
            ref={backRef}
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-[#10241f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5f4d] focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.askAiBack}
          </button>
          <h2 className="mt-2 text-sm font-medium text-[#10241f]">{copy.askAiPromptTitle}</h2>
        </div>
        <div className="shrink-0 pt-0.5">
          <CopyPromptButton copied={copied} onCopy={onCopy} variant="small" />
        </div>
      </div>
      <PromptPreviewBody
        manualCopy={manualCopy}
        copied={copied}
        status={status}
        onCopy={onCopy}
        compact
        showCopy={false}
      />
    </div>
  );
}

export function AskAiPanel({
  placement,
  tone,
  showMenuCopy = true,
  onPreviewOpen,
  hideDialog = false,
  layout = "stack",
  actions: externalActions,
}: {
  placement: AskAiPlacement;
  tone: Tone;
  showMenuCopy?: boolean;
  onPreviewOpen?: () => void;
  hideDialog?: boolean;
  layout?: "stack" | "mega";
  actions?: ReturnType<typeof useAskAiActions>;
}) {
  const internalActions = useAskAiActions(placement, onPreviewOpen);
  const actions = externalActions ?? internalActions;
  const { copy, status, previewOpen, setPreviewOpen, manualCopy, copied } = actions;
  const viewPromptRef = useRef<HTMLButtonElement | null>(null);
  const restoreViewFocus = useRef(false);
  const isDark = tone === "dark";
  const isMega = layout === "mega";

  useEffect(() => {
    if (!isMega || previewOpen || !restoreViewFocus.current) return;
    restoreViewFocus.current = false;
    viewPromptRef.current?.focus();
  }, [isMega, previewOpen]);

  if (isMega && previewOpen) {
    return (
      <PromptPanelView
        manualCopy={manualCopy}
        copied={copied}
        status={status}
        onCopy={() => void actions.copyFullPrompt(true)}
        onBack={() => {
          restoreViewFocus.current = true;
          setPreviewOpen(false);
        }}
      />
    );
  }

  const notices = (
    <>
      <p className={cn("text-xs leading-relaxed", isMega ? "text-slate-500" : isDark ? "text-white/60" : "text-slate-500")}>
        {copy.askAiChatGptNotice}
      </p>
      <p className={cn("mt-1 text-xs leading-relaxed", isMega ? "text-slate-500" : isDark ? "text-white/60" : "text-slate-500")}>
        {copy.askAiSearchNotice}
      </p>
      <p className={cn("mt-1 text-xs leading-relaxed", isMega ? "text-slate-500" : isDark ? "text-white/55" : "text-slate-500")}>
        {copy.askAiExternalNotice}
      </p>
    </>
  );

  const promptActions = (
    <div className={cn("flex flex-wrap gap-2", isMega ? "shrink-0 pt-0.5" : "mt-4 gap-x-4")}>
      <button
        ref={viewPromptRef}
        type="button"
        onClick={() => {
          actions.openPreview();
        }}
        className={cn(
          "whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          isMega
            ? "inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:ring-[#0f5f4d]"
            : cn(
                "text-sm underline-offset-4 hover:underline",
                isDark
                  ? "text-white/80 hover:text-white focus-visible:ring-[#93eac1] focus-visible:ring-offset-[#10241f]"
                  : "text-slate-600 hover:text-[#10241f] focus-visible:ring-[#0f5f4d]",
              ),
        )}
      >
        {copy.askAiViewPrompt}
      </button>
      <CopyPromptButton
        copied={copied}
        onCopy={() => void actions.copyFullPrompt(false)}
        variant={isMega ? "small" : "text"}
        tone={tone}
      />
    </div>
  );

  return (
    <div className="min-w-0">
      {showMenuCopy ? (
        <div className={cn(isMega ? "flex items-start justify-between gap-4 px-3 pt-3" : "")}>
          <div className="min-w-0">
            <h2
              className={cn(
                isMega ? "text-sm font-medium" : "text-base font-semibold",
                isDark ? "text-white" : "text-[#10241f]",
              )}
            >
              {placement === "footer" ? copy.askAiFooterHeading : copy.askAiMenuHeading}
            </h2>
            <p
              className={cn(
                "mt-1 leading-relaxed",
                isMega ? "text-xs text-slate-500" : "text-sm",
                !isMega && (isDark ? "text-white/70" : "text-slate-600"),
              )}
            >
              {placement === "footer" ? copy.askAiFooterBody : copy.askAiMenuBody}
            </p>
          </div>
          {isMega ? promptActions : null}
        </div>
      ) : null}

      {isMega ? (
        <div className="grid gap-2 p-3">
          <div className="grid gap-2 md:grid-cols-3">
            {HANDOFF_GROUP_ORDER.filter((group) => group !== "copy_then_paste").map((group) => {
              const groupProviders = providersByGroup(group);
              if (!groupProviders.length) return null;
              return (
                <div key={group} className={group === "starts_search" ? "md:col-span-2" : ""}>
                  <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {groupLabel(group, copy)}
                  </p>
                  <div className={group === "starts_search" ? "grid gap-1 md:grid-cols-2" : "grid gap-1"}>
                    {groupProviders.map((provider) => (
                      <ProviderButton
                        key={provider.id}
                        provider={provider}
                        tone={tone}
                        layout={layout}
                        onSelect={() => void actions.chooseProvider(provider)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div>
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {copy.askAiCopyThenPaste}
            </p>
            <div className="grid gap-1 md:grid-cols-3">
              {providersByGroup("copy_then_paste").map((provider) => (
                <ProviderButton
                  key={provider.id}
                  provider={provider}
                  tone={tone}
                  layout={layout}
                  onSelect={() => void actions.chooseProvider(provider)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className={cn("space-y-4", showMenuCopy ? "mt-4" : "")}>
          {HANDOFF_GROUP_ORDER.map((group) => {
            const groupProviders = providersByGroup(group);
            if (!groupProviders.length) return null;
            return (
              <div key={group}>
                <p
                  className={cn(
                    "text-[11px] font-semibold uppercase tracking-[0.14em]",
                    isDark ? "text-[#93eac1]" : "text-slate-500",
                  )}
                >
                  {groupLabel(group, copy)}
                </p>
                {group === "opens_with_prompt" ? (
                  <p className={cn("mt-1 text-xs leading-relaxed", isDark ? "text-white/60" : "text-slate-500")}>
                    {copy.askAiChatGptNotice}
                  </p>
                ) : null}
                <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {groupProviders.map((provider) => (
                    <ProviderButton
                      key={provider.id}
                      provider={provider}
                      tone={tone}
                      layout={layout}
                      onSelect={() => void actions.chooseProvider(provider)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isMega ? (
        <div className="border-t border-slate-100 px-6 py-3">{notices}</div>
      ) : (
        <>
          <p className={cn("mt-3 text-xs leading-relaxed", isDark ? "text-white/60" : "text-slate-500")}>
            {copy.askAiSearchNotice}
          </p>
          {promptActions}
          <p className={cn("mt-3 text-xs leading-relaxed", isDark ? "text-white/55" : "text-slate-500")}>
            {copy.askAiExternalNotice}
          </p>
        </>
      )}

      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {status === copy.askAiCopyFailure && !previewOpen ? (
        <p className={cn("mt-2 text-xs", isMega ? "px-3 pb-3" : "", isDark ? "text-[#93eac1]" : "text-[#0f5f4d]")} role="status">
          {status}
        </p>
      ) : null}

      {hideDialog || isMega ? null : (
        <PromptDialog
          open={previewOpen}
          onOpenChange={(open) => {
            setPreviewOpen(open);
            if (!open) viewPromptRef.current?.focus();
          }}
          manualCopy={manualCopy}
          copied={copied}
          status={status}
          onCopy={() => void actions.copyFullPrompt(true)}
        />
      )}
    </div>
  );
}

export function AskAiFooter() {
  const actions = useAskAiActions("footer");
  const { copy, status, previewOpen, setPreviewOpen, manualCopy, copied } = actions;
  const providers = providersByGroup("opens_with_prompt").concat(
    providersByGroup("starts_search"),
    providersByGroup("copy_then_paste"),
  );

  return (
    <div className="mt-10 border-t border-white/10 pt-8">
      <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93eac1]">{copy.askAiFooterHeading}</h2>
      <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-white/65">{copy.askAiFooterBody}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {providers.map((provider) => (
          <Tooltip key={provider.id}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => void actions.chooseProvider(provider)}
                aria-label={`${copy.askAiOpenProvider} ${provider.displayName}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93eac1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10241f]"
              >
                <ProviderMark provider={provider} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top">{provider.displayName}</TooltipContent>
          </Tooltip>
        ))}
      </div>
      <p className="mt-3 max-w-2xl text-xs font-light leading-relaxed text-white/50">{copy.askAiChatGptNotice}</p>
      <p className="mt-2 max-w-2xl text-xs font-light leading-relaxed text-white/50">{copy.askAiSearchNotice}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={actions.openPreview}
          className="text-sm font-light text-white/70 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93eac1]"
        >
          {copy.askAiViewPrompt}
        </button>
        <CopyPromptButton
          copied={copied}
          onCopy={() => void actions.copyFullPrompt(false)}
          variant="text"
          tone="dark"
        />
      </div>
      <p className="mt-3 max-w-2xl text-xs font-light leading-relaxed text-white/50">{copy.askAiExternalNotice}</p>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {status === copy.askAiCopyFailure && !previewOpen ? (
        <p className="mt-2 text-xs text-[#93eac1]" role="status">
          {status}
        </p>
      ) : null}
      <PromptDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        manualCopy={manualCopy}
        copied={copied}
        status={status}
        onCopy={() => void actions.copyFullPrompt(true)}
      />
    </div>
  );
}

export function AskAiHeaderButton({
  isLight,
  open,
  onOpenChange,
}: {
  isLight: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);

  return (
    <button
      type="button"
      className={cn(
        "hidden items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors duration-200 lg:inline-flex",
        isLight
          ? "text-gray-900 hover:text-[#0f5f4d]"
          : "text-white/85 hover:text-white",
      )}
      aria-haspopup="true"
      aria-expanded={open}
      onClick={() => onOpenChange(true)}
    >
      {copy.askAi}
      <ChevronDown className={cn("h-4 w-4 transition", open ? "rotate-180" : "")} aria-hidden="true" />
    </button>
  );
}

export function AskAiMobileSection() {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 rounded-xl border border-white/10">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) {
            const prompt = getResearchPrompts(locale).full;
            trackEvent("ask_ai_menu_open", {
              ...eventParams("header_mobile", locale, prompt),
              cta_id: "header_mobile:ask_ai_menu_open",
            });
          }
        }}
        className="flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93eac1]"
      >
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {copy.askAi}
        </span>
        <span aria-hidden="true" className="text-white/60">
          {open ? "–" : "+"}
        </span>
      </button>
      {open ? (
        <div className="border-t border-white/10 px-3 py-3">
          <AskAiPanel placement="header_mobile" tone="dark" />
        </div>
      ) : null}
    </div>
  );
}
