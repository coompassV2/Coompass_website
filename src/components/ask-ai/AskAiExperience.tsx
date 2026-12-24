import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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

function PromptDialog({
  open,
  onOpenChange,
  manualCopy,
  status,
  onCopy,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  manualCopy: boolean;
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
          <DialogDescription className="mt-2 text-sm leading-relaxed text-slate-600">
            {manualCopy ? copy.askAiCopyFailure : copy.askAiPromptNote}
          </DialogDescription>
          {status && !manualCopy ? (
            <p className="mt-2 text-sm text-[#0f5f4d]" role="status">
              {status}
            </p>
          ) : null}
          <pre className="mt-4 min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-[#f7f8f6] p-4 text-left text-sm leading-relaxed text-slate-800">
            {prompt.text}
          </pre>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center justify-center rounded-full bg-[#10241f] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0f5f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5f4d] focus-visible:ring-offset-2"
            >
              {copy.askAiCopyPrompt}
            </button>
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

export function AskAiPanel({
  placement,
  tone,
  showMenuCopy = true,
  onPreviewOpen,
  hideDialog = false,
  actions: externalActions,
}: {
  placement: AskAiPlacement;
  tone: Tone;
  showMenuCopy?: boolean;
  onPreviewOpen?: () => void;
  hideDialog?: boolean;
  actions?: ReturnType<typeof useAskAiActions>;
}) {
  const internalActions = useAskAiActions(placement, onPreviewOpen);
  const actions = externalActions ?? internalActions;
  const { copy, status, previewOpen, setPreviewOpen, manualCopy } = actions;
  const lastTrigger = useRef<HTMLElement | null>(null);
  const isDark = tone === "dark";

  return (
    <div className="min-w-0">
      {showMenuCopy ? (
        <>
          <h2 className={cn("text-base font-semibold", isDark ? "text-white" : "text-[#10241f]")}>
            {placement === "footer" ? copy.askAiFooterHeading : copy.askAiMenuHeading}
          </h2>
          <p className={cn("mt-1 text-sm leading-relaxed", isDark ? "text-white/70" : "text-slate-600")}>
            {placement === "footer" ? copy.askAiFooterBody : copy.askAiMenuBody}
          </p>
        </>
      ) : null}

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
                  <button
                    key={provider.id}
                    type="button"
                    onClick={() => void actions.chooseProvider(provider)}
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
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className={cn("mt-3 text-xs leading-relaxed", isDark ? "text-white/60" : "text-slate-500")}>
        {copy.askAiSearchNotice}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={(event) => {
            lastTrigger.current = event.currentTarget;
            actions.openPreview();
          }}
          className={cn(
            "text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            isDark
              ? "text-white/80 hover:text-white focus-visible:ring-[#93eac1] focus-visible:ring-offset-[#10241f]"
              : "text-slate-600 hover:text-[#10241f] focus-visible:ring-[#0f5f4d]",
          )}
        >
          {copy.askAiViewPrompt}
        </button>
        <button
          type="button"
          onClick={() => void actions.copyFullPrompt(false)}
          className={cn(
            "text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            isDark
              ? "text-white/80 hover:text-white focus-visible:ring-[#93eac1] focus-visible:ring-offset-[#10241f]"
              : "text-slate-600 hover:text-[#10241f] focus-visible:ring-[#0f5f4d]",
          )}
        >
          {copy.askAiCopyPrompt}
        </button>
      </div>

      <p className={cn("mt-3 text-xs leading-relaxed", isDark ? "text-white/55" : "text-slate-500")}>
        {copy.askAiExternalNotice}
      </p>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {status && !previewOpen ? (
        <p className={cn("mt-2 text-xs", isDark ? "text-[#93eac1]" : "text-[#0f5f4d]")} role="status">
          {status}
        </p>
      ) : null}

      {hideDialog ? null : (
        <PromptDialog
          open={previewOpen}
          onOpenChange={(open) => {
            setPreviewOpen(open);
            if (!open) lastTrigger.current?.focus();
          }}
          manualCopy={manualCopy}
          status={status}
          onCopy={() => void actions.copyFullPrompt(true)}
        />
      )}
    </div>
  );
}

export function AskAiFooter() {
  const actions = useAskAiActions("footer");
  const { copy, status, previewOpen, setPreviewOpen, manualCopy } = actions;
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
        <button
          type="button"
          onClick={() => void actions.copyFullPrompt(false)}
          className="text-sm font-light text-white/70 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93eac1]"
        >
          {copy.askAiCopyPrompt}
        </button>
      </div>
      <p className="mt-3 max-w-2xl text-xs font-light leading-relaxed text-white/50">{copy.askAiExternalNotice}</p>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {status && !previewOpen ? (
        <p className="mt-2 text-xs text-[#93eac1]" role="status">
          {status}
        </p>
      ) : null}
      <PromptDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        manualCopy={manualCopy}
        status={status}
        onCopy={() => void actions.copyFullPrompt(true)}
      />
    </div>
  );
}

export function AskAiHeaderButton({ isLight }: { isLight: boolean }) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const [open, setOpen] = useState(false);
  const actions = useAskAiActions("header", () => setOpen(false));

  return (
    <>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) {
            const prompt = getResearchPrompts(locale).full;
            trackEvent("ask_ai_menu_open", {
              ...eventParams("header", locale, prompt),
              cta_id: "header:ask_ai_menu_open",
            });
          }
        }}
      >
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "hidden items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 lg:inline-flex",
              isLight
                ? "text-gray-900 hover:bg-gray-900/5 focus-visible:ring-[#0f5f4d]"
                : "text-white/85 hover:bg-white/10 hover:text-white focus-visible:ring-[#93eac1]",
            )}
            aria-expanded={open}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {copy.askAi}
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          sideOffset={10}
          className="z-[60] w-[min(calc(100vw-2rem),26rem)] rounded-2xl border-slate-200 p-4 shadow-2xl motion-reduce:animate-none"
        >
          <AskAiPanel placement="header" tone="light" hideDialog actions={actions} />
        </PopoverContent>
      </Popover>
      <PromptDialog
        open={actions.previewOpen}
        onOpenChange={actions.setPreviewOpen}
        manualCopy={actions.manualCopy}
        status={actions.status}
        onCopy={() => void actions.copyFullPrompt(true)}
      />
    </>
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
