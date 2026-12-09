import { NextRequest, NextResponse } from "next/server";
import { generateText, aiConfigured, NOT_CONNECTED } from "@/lib/ai";
import { site } from "@/data/site";

const SYSTEM_CONTEXT = `You draft a short message on behalf of a visitor filling out the contact form on ${site.name}'s portfolio site. The visitor describes what they need in plain, rough terms -- your job is to turn that into a clear, polite, well-organized message addressed to ${site.name}.

Rules:
- Write in first person, as the VISITOR (not as ${site.name}) -- e.g. "I'm looking for..." not "You should...".
- 3-6 sentences. Clear and specific, not padded with filler.
- No greeting like "Dear Muhammad" and no sign-off/name at the end -- just the message body, since it goes directly into a form.
- Keep whatever concrete details the visitor gave (timeline, budget, project type) -- don't drop specifics.
- No markdown, no emojis.
- Output only the message text, nothing else.`;

export async function POST(req: NextRequest) {
  if (!aiConfigured()) return NextResponse.json({ message: NOT_CONNECTED }, { status: 200 });

  try {
    const { brief } = await req.json();
    if (!brief || !brief.trim()) return NextResponse.json({ message: "Describe what you need first." }, { status: 200 });

    const result = await generateText({
      system: SYSTEM_CONTEXT,
      messages: [{ role: "user", content: `Here's what I need: ${brief}` }],
      maxTokens: 400,
      temperature: 0.6,
    });
    if (!result) return NextResponse.json({ message: "The AI is busy right now. Please try again in a moment." }, { status: 200 });
    return NextResponse.json({ message: result.text });
  } catch (err) {
    console.error("Write-message route error:", err);
    return NextResponse.json({ message: "Something went wrong. Please try again shortly." }, { status: 200 });
  }
}
