// One place for every AI call on the site. Providers are tried in this order:
//   1) Gemini    (GEMINI_API_KEY)
//   2) Groq      (GROQ_API_KEY)
//   3) OpenRouter (OPENROUTER_API_KEY)
// When a provider is out of credits / rate limited (429, 402, quota errors), is down (5xx), times out or
// returns nothing, the next one is used automatically. A provider that just failed for quota reasons is
// skipped for a few minutes so visitors do not wait on it again. Providers without a key are skipped.
// Server-only: keys never reach the browser.

export interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AiRequest {
  system: string;
  messages: AiMessage[];
  maxTokens?: number;
  temperature?: number;
  /** Gemini only: let the model look things up with Google Search. Other providers answer without search. */
  search?: boolean;
  /** Gemini only: reasoning budget (0 = off). */
  thinkingBudget?: number;
  /** Extra line added to the system prompt when a provider without search has to answer a search request. */
  noSearchNote?: string;
}

export interface AiResult {
  text: string;
  provider: "gemini" | "groq" | "openrouter";
}

type Provider = AiResult["provider"];

const COOLDOWN_MS = 3 * 60 * 1000;
const TIMEOUT_MS = 25_000;
const coolUntil = new Map<Provider, number>();

const env = (k: string) => process.env[k]?.trim() || undefined;

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

class ProviderError extends Error {
  quota: boolean;
  constructor(message: string, quota: boolean) {
    super(message);
    this.quota = quota;
  }
}

const isQuota = (status: number, text: string) =>
  status === 429 || status === 402 || /quota|rate.?limit|credit|exhausted|insufficient|billing/i.test(text);

async function gemini(key: string, r: AiRequest): Promise<string> {
  const model = env("GEMINI_MODEL") ?? "gemini-2.5-flash";
  const res = await post(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    { "x-goog-api-key": key },
    {
      system_instruction: { parts: [{ text: r.system }] },
      contents: r.messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      ...(r.search ? { tools: [{ google_search: {} }] } : {}),
      generationConfig: {
        maxOutputTokens: r.maxTokens ?? 800,
        temperature: r.temperature ?? 0.6,
        thinkingConfig: { thinkingBudget: r.thinkingBudget ?? 0 },
      },
    }
  );
  if (!res.ok) {
    const t = await res.text();
    throw new ProviderError(`Gemini ${res.status}: ${t.slice(0, 300)}`, isQuota(res.status, t));
  }
  const data = await res.json();
  const parts = data.candidates?.[0]?.content?.parts as { text?: string }[] | undefined;
  return parts?.map((p) => p.text ?? "").join("").trim() ?? "";
}

// Groq and OpenRouter both speak the OpenAI chat-completions format.
async function openAiStyle(name: string, url: string, key: string, model: string, r: AiRequest, extraHeaders: Record<string, string> = {}): Promise<string> {
  const system = r.search && r.noSearchNote ? `${r.system}\n\n${r.noSearchNote}` : r.system;
  const res = await post(url, { Authorization: `Bearer ${key}`, ...extraHeaders }, {
    model,
    messages: [{ role: "system", content: system }, ...r.messages.map((m) => ({ role: m.role, content: m.content }))],
    max_tokens: r.maxTokens ?? 800,
    temperature: r.temperature ?? 0.6,
  });
  if (!res.ok) {
    const t = await res.text();
    throw new ProviderError(`${name} ${res.status}: ${t.slice(0, 300)}`, isQuota(res.status, t));
  }
  const data = await res.json();
  return (data.choices?.[0]?.message?.content as string | undefined)?.trim() ?? "";
}

const providers: { id: Provider; key: () => string | undefined; run: (key: string, r: AiRequest) => Promise<string> }[] = [
  { id: "gemini", key: () => env("GEMINI_API_KEY"), run: gemini },
  {
    id: "groq",
    key: () => env("GROQ_API_KEY"),
    run: (key, r) => openAiStyle("Groq", "https://api.groq.com/openai/v1/chat/completions", key, env("GROQ_MODEL") ?? "llama-3.3-70b-versatile", r),
  },
  {
    id: "openrouter",
    key: () => env("OPENROUTER_API_KEY"),
    run: (key, r) =>
      openAiStyle("OpenRouter", "https://openrouter.ai/api/v1/chat/completions", key, env("OPENROUTER_MODEL") ?? "meta-llama/llama-3.3-70b-instruct:free", r, {
        "HTTP-Referer": env("NEXT_PUBLIC_SITE_URL") ?? "https://saadai.vercel.app",
        "X-Title": "Saad Ahmed Portfolio",
      }),
  },
];

/** true when at least one provider key is set */
export const aiConfigured = () => providers.some((p) => p.key());

/** Which providers have a key (names only, for logs and the status line). */
export const aiProviders = () => providers.filter((p) => p.key()).map((p) => p.id);

/** Runs the request through the providers in order. Returns null only when every provider failed. */
export async function generateText(r: AiRequest): Promise<AiResult | null> {
  const now = Date.now();
  // first pass skips providers that are cooling down; if nothing else is left we try them anyway
  const ordered = providers.filter((p) => p.key());
  const fresh = ordered.filter((p) => (coolUntil.get(p.id) ?? 0) <= now);
  const queue = [...fresh, ...ordered.filter((p) => !fresh.includes(p))];

  for (const p of queue) {
    try {
      const text = await p.run(p.key()!, r);
      if (text) return { text, provider: p.id };
      console.error(`[ai] ${p.id} returned no text, trying the next provider`);
    } catch (err) {
      if (err instanceof ProviderError && err.quota) coolUntil.set(p.id, Date.now() + COOLDOWN_MS);
      console.error(`[ai] ${p.id} failed:`, err instanceof Error ? err.message : err);
    }
  }
  return null;
}

export const NOT_CONNECTED = "The AI isn't connected yet. Add GEMINI_API_KEY, GROQ_API_KEY or OPENROUTER_API_KEY to .env.local.";
