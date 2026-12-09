// Run:  node --experimental-strip-types scripts/test-ai-fallback.mjs   (mocked fetch, no real API calls)
import { generateText, aiConfigured, aiProviders } from "../src/lib/ai.ts";

const calls = [];
let plan = {};
const hits = {};
globalThis.fetch = (async (url) => {
  const u = String(url);
  const k = u.includes("generativelanguage") ? "gemini" : u.includes("groq") ? "groq" : "openrouter";
  hits[k] = (hits[k] ?? 0) + 1;
  calls.push(k);
  return plan[k](hits[k]);
});

const ok = (k) => k === "gemini"
  ? new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "from gemini" }] } }] }), { status: 200 })
  : new Response(JSON.stringify({ choices: [{ message: { content: "from " + k } }] }), { status: 200 });
const bad = (s, t = "x") => new Response(t, { status: s });
const req = { system: "s", messages: [{ role: "user", content: "hi" }] };
let fails = 0;
const check = (name, cond) => { console.log((cond ? "PASS " : "FAIL ") + name); if (!cond) fails++; };

// no keys
check("no keys -> not configured", !aiConfigured());
check("no keys -> null", (await generateText(req)) === null);

process.env.GEMINI_API_KEY = "g"; process.env.GROQ_API_KEY = "q"; process.env.OPENROUTER_API_KEY = "o";
check("three providers in order", aiProviders().join(",") === "gemini,groq,openrouter");

plan = { gemini: () => ok("gemini"), groq: () => ok("groq"), openrouter: () => ok("openrouter") };
let r = await generateText(req);
check("gemini first when healthy", r?.provider === "gemini");

calls.length = 0;
plan = { gemini: () => bad(429, "quota exceeded"), groq: () => ok("groq"), openrouter: () => ok("openrouter") };
r = await generateText(req);
check("gemini 429 -> groq", r?.provider === "groq" && r.text === "from groq");

// gemini is now cooling down: next request must NOT call gemini
calls.length = 0;
r = await generateText(req);
check("cool-down skips gemini", !calls.includes("gemini") && r?.provider === "groq");

calls.length = 0;
plan = { gemini: () => bad(429, "quota"), groq: () => bad(500, "boom"), openrouter: () => ok("openrouter") };
r = await generateText(req);
check("groq 500 -> openrouter", r?.provider === "openrouter" && r.text === "from openrouter");

plan = { gemini: () => bad(429), groq: () => bad(429), openrouter: () => bad(402, "insufficient credits") };
r = await generateText(req);
check("all fail -> null", r === null);

delete process.env.GROQ_API_KEY;
plan = { gemini: () => bad(503), groq: () => ok("groq"), openrouter: () => ok("openrouter") };
r = await generateText(req);
check("missing groq key is skipped -> openrouter", r?.provider === "openrouter");
process.exit(fails ? 1 : 0);
