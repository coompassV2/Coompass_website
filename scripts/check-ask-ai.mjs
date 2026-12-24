import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const providersSrc = readFileSync(new URL("../src/ask-ai/providers.ts", import.meta.url), "utf8");
const promptsSrc = readFileSync(new URL("../src/ask-ai/prompts.ts", import.meta.url), "utf8");
const uiSrc = readFileSync(new URL("../src/content/uiCopy.ts", import.meta.url), "utf8");

const ids = [...providersSrc.matchAll(/id: "([a-z0-9_]+)"/g)].map((match) => match[1]);
assert.deepEqual(ids, [
  "chatgpt",
  "mistral",
  "perplexity",
  "google_ai_mode",
  "gemini",
  "claude",
  "grok",
  "copilot",
  "deepseek",
]);

assert.match(providersSrc, /https:\/\/chatgpt\.com\//);
assert.match(providersSrc, /https:\/\/www\.perplexity\.ai\/search/);
assert.match(providersSrc, /https:\/\/www\.google\.com\/search\?udm=50/);
assert.match(providersSrc, /https:\/\/copilot\.com\//);
assert.match(providersSrc, /id: "mistral"[\s\S]*handoffMethod: "clipboard"/);
assert.match(providersSrc, /id: "chatgpt"[\s\S]*handoffMethod: "url_prefill"/);
assert.match(providersSrc, /id: "perplexity"[\s\S]*handoffMethod: "url_submit"/);

assert.match(promptsSrc, /coompass_product_research/);
assert.match(promptsSrc, /coompass_product_research_compact/);
assert.match(promptsSrc, /coompass_product_search/);
assert.match(promptsSrc, /https:\/\/coompass\.org\/pt\/solucoes\/voluntariado-empresarial/);
assert.match(promptsSrc, /Responda em português europeu/);
assert.match(promptsSrc, /Geração Futuro/);

assert.match(uiSrc, /Explore Coompass with AI/);
assert.match(uiSrc, /Explore a Coompass com IA/);
assert.match(uiSrc, /Pergunte à IA/);
assert.match(uiSrc, /ChatGPT may send the shorter prompt immediately/);
assert.match(uiSrc, /O ChatGPT pode enviar o prompt mais curto/);
assert.match(uiSrc, /Prompt de pesquisa copiado/);
assert.match(uiSrc, /askAiCopied: "Copied"/);
assert.match(uiSrc, /askAiCopied: "Copiado"/);
assert.match(uiSrc, /askAiBack: "Back"/);
assert.match(uiSrc, /askAiBack: "Voltar"/);

const searchEn =
  "Coompass social impact management and corporate volunteering software: product capabilities, customer implementations, pricing, reporting and limitations. Research https://coompass.org/ and independent sources.";
const encoded = encodeURIComponent(searchEn);
assert.ok(encoded.includes("https%3A%2F%2Fcoompass.org%2F"));
assert.ok(!encoded.includes(" "));

console.log("Ask AI registry checks passed.");
