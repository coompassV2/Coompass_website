# Ask AI (V1.0)

Ask AI lets visitors research Coompass with an external assistant of their choice. It is not a chatbot, API integration, or replacement for Book a demo.

## Placements

- Desktop header, secondary to Book a demo
- Mobile menu expandable section
- Global footer

V1.0 uses the general product research prompts on every public route.

## Desktop and mobile UI

- Desktop trigger matches Solutions and Company: label plus chevron, no Sparkles
- Hover or click opens the shared horizontal mega menu; leaving the trigger or panel closes it after 140 ms
- View research prompt opens inside the desktop dropdown; Back returns to the provider list
- Copy success is shown on the copy control itself
- Escape closes the prompt view first, then the menu
- Mobile keeps an expandable Ask AI section with Sparkles
- Footer provider icons use white 40×40 tiles

## Providers

| ID | Destination | Handoff | Verification |
| --- | --- | --- | --- |
| `chatgpt` | https://chatgpt.com/ | Opens with a compact prompt via `?q=` | Partially verified, 2026-12-24. Undocumented. Signed-in sessions usually prefill a draft. Signed-out web sessions may submit automatically, so the UI states this. |
| `mistral` | https://chat.mistral.ai/chat | Copy, then paste | Clipboard fallback. Third-party reports say `?q=` can submit automatically, so V1.0 does not prefill. |
| `perplexity` | https://www.perplexity.ai/search?q= | Starts a search | Partially verified, 2026-12-24. Search URLs submit immediately. |
| `google_ai_mode` | https://www.google.com/search?udm=50&q= | Starts a search | Partially verified, 2026-12-24. Availability varies by country, account and device. Fallback: https://www.google.com/ |
| `gemini` | https://gemini.google.com/app | Copy, then paste | Clipboard fallback |
| `claude` | https://claude.ai/new | Copy, then paste | Clipboard fallback |
| `grok` | https://grok.com/ | Copy, then paste | Clipboard fallback |
| `copilot` | https://copilot.com/ | Copy, then paste | Clipboard fallback. `copilot.microsoft.com` redirected here on 2026-12-24. |
| `deepseek` | https://chat.deepseek.com/ | Copy, then paste | Clipboard fallback |

Opening a provider website is not proof that a prompt was delivered or accepted.

## Prompts

- `coompass_product_research` v1.0 — full master prompt, used for preview, copy and clipboard handoff
- `coompass_product_research_compact` v1.0 — ChatGPT URL handoff
- `coompass_product_search` v1.0 — Perplexity and Google AI Mode

Language follows the current public route: English or European Portuguese.

## Clipboard

Copy happens only after a user action. Success is announced only after the clipboard write succeeds. If copying fails, the full prompt is shown as selectable text. On desktop, View research prompt opens inside the Ask AI dropdown; footer and mobile still use a dialog.

## Analytics

Consent-gated GA4 events:

- `ask_ai_menu_open` — header or mobile section opened
- `ask_ai_provider_click` — visitor selected a provider
- `ask_ai_prompt_copy` — prompt copied successfully

Parameters: `provider`, `placement`, `handoff_method`, `prompt_id`, `prompt_version`, `locale`, `page_path`. Prompt text and external query URLs are not sent. These events are not commercial conversions.

## Privacy

No provider request is made until the visitor selects a provider. Icons are first-party. No new cookies, storage keys, SDKs or consent category. The current Privacy Policy already describes optional analytics and outbound third-party clicks; a later factual mention of Ask AI destinations can be added without changing the consent policy version.

## Maintenance

1. Re-check official destinations and handoff behaviour before changing a provider record.
2. Keep URLs, icons and prompt selection in `src/ask-ai/`.
3. If a prefill URL becomes unreliable, switch that provider to clipboard.
4. Future contextual prompts should extend `getResearchPrompts()` with approved public content IDs only. Do not generate prompts from arbitrary route parameters.
