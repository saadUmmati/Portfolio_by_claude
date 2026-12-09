import { NextRequest, NextResponse } from "next/server";
import { generateText, aiConfigured, NOT_CONNECTED } from "@/lib/ai";
import { site } from "@/data/site";

// Gemini (with Google Search) looks up
// the actual company and role before writing -- not just templating around the name.
// Keys live in .env.local (server-only). See src/lib/ai.ts for the provider order.
const SYSTEM_CONTEXT = `You write short, specific, recruiter-ready outreach messages on behalf of ${site.name}, ${site.title}.

About ${site.name}:
${site.about.body}

Specialties: ${site.about.specialties.join(", ")}

Before writing, use Google Search to find out what the given company actually does (industry, products, recent news or focus areas) and what the given role likely involves there. Use that research to make the message specific to THIS company and role, not generic.

Rules:
- Write in first person, as ${site.name}.
- 3-5 sentences max. No greetings like "Dear Hiring Manager" -- write like a real, warm, direct LinkedIn/email message.
- Reference something concrete and real about the company (what they build, their space, or a relevant recent focus) alongside 1-2 of ${site.name}'s real specialties that genuinely fit what that role needs.
- If search turns up nothing reliable about the company, don't invent details -- fall back to a solid message based on the role title and industry norms alone, without fabricating specifics.
- No generic filler ("I am writing to express my interest..."). No hashtags, no emojis, no markdown.
- End with a simple, low-pressure call to action (e.g. open to a quick chat).
- Output only the message text, nothing else -- no search notes, no preamble.`;

export async function POST(req: NextRequest) {
  if (!aiConfigured()) return NextResponse.json({ message: NOT_CONNECTED }, { status: 200 });

  try {
    const { company, role } = await req.json();
    if (!company || !role) return NextResponse.json({ message: "Add a company name and role title first." }, { status: 200 });

    const result = await generateText({
      system: SYSTEM_CONTEXT,
      messages: [{ role: "user", content: `Research the company "${company}" and write the outreach message for the role "${role}" there.` }],
      search: true, // Gemini looks the company up with Google Search; Groq / OpenRouter write without search
      noSearchNote: "You have no search tool in this request. Do not claim to have researched the company. Write from the company name, the role title and general industry knowledge only, and never invent specifics.",
      maxTokens: 1200,
      temperature: 0.7,
      thinkingBudget: 500, // grounded requests need room to decide what to search
    });
    if (!result) return NextResponse.json({ message: "The AI is busy right now. Please try again in a moment." }, { status: 200 });
    return NextResponse.json({ message: result.text });
  } catch (err) {
    console.error("Outreach route error:", err);
    return NextResponse.json({ message: "Something went wrong. Please try again shortly." }, { status: 200 });
  }
}
