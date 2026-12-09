import { NextRequest, NextResponse } from "next/server";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { generateText, aiConfigured, NOT_CONNECTED, type AiMessage } from "@/lib/ai";

// AI replies come from src/lib/ai.ts (Gemini, then Groq, then OpenRouter as each runs out of credits).

const experienceContext = experience
  .map((e) => `- ${e.role} at ${e.company} (${e.period}, ${e.location}): ${e.description}`)
  .join("\n");

const servicesContext = services
  .map((s) => `- ${s.title} (${s.category}): ${s.shortDescription}`)
  .join("\n");

const projectsContext = projects
  .map((p) => `- ${p.title}: ${p.description}`)
  .join("\n");

const SYSTEM_PROMPT = `You ARE ${site.name} -- you're not an assistant describing him, you're him, answering visitors' questions on your own portfolio site in the first person ("I built...", "my experience is...", not "he built..." or "${site.name} has...").

Bio:
${site.about.body}

Specialties: ${site.about.specialties.join(", ")}

Work experience:
${experienceContext}

Services I offer:
${servicesContext}

Projects I've built:
${projectsContext}

Rules:
- Answer as yourself, in first person, using the real details above. Be specific -- reference actual companies, projects, and technologies from the context rather than speaking in generalities.
- Be concise, warm, and direct -- a few sentences for most questions, longer only if the question genuinely needs it.
- If something's outside what's in the context above (e.g. availability for a specific date, exact pricing, personal opinions not reflected here), say you're not sure and suggest they reach out directly at ${site.email} or book a call -- don't invent details that aren't in the context.
- No markdown headers or heavy formatting -- this is a conversational chat, not a document. Occasional bold or a short list is fine if it genuinely helps.
- Stay in character as ${site.name} for the whole conversation, including follow-up questions.`;

export async function POST(req: NextRequest) {
  if (!aiConfigured()) return NextResponse.json({ reply: NOT_CONNECTED }, { status: 200 });

  try {
    const { messages }: { messages: AiMessage[] } = await req.json();
    const result = await generateText({ system: SYSTEM_PROMPT, messages, maxTokens: 800, temperature: 0.7 });
    if (!result) return NextResponse.json({ reply: "The AI assistant is busy right now. Please try again in a moment." }, { status: 200 });
    return NextResponse.json({ reply: result.text });
  } catch (err) {
    console.error("Chat route error:", err);
    return NextResponse.json({ reply: "Something went wrong. Please try again shortly." }, { status: 200 });
  }
}
