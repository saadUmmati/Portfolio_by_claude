import { NextRequest, NextResponse } from "next/server";
import { generateText, aiConfigured, NOT_CONNECTED } from "@/lib/ai";

const SYSTEM_CONTEXT = `You summarize technical blog posts for busy readers.

Rules:
- 3-5 sentences, or a short 4-6 bullet list if the post covers several distinct points -- pick whichever format serves the specific post better.
- Capture the actual argument or takeaway, not just the topic ("this post explains X" is not a summary).
- Plain, direct language. No "In this post, the author discusses..." framing.
- Output only the summary itself, nothing else.`;

export async function POST(req: NextRequest) {
  if (!aiConfigured()) return NextResponse.json({ summary: NOT_CONNECTED }, { status: 200 });

  try {
    const { title, text } = await req.json();
    if (!text) return NextResponse.json({ summary: "Nothing to summarize." }, { status: 200 });

    const result = await generateText({
      system: SYSTEM_CONTEXT,
      messages: [{ role: "user", content: `Summarize this blog post titled "${title}":\n\n${text}` }],
      maxTokens: 500,
      temperature: 0.5,
    });
    if (!result) return NextResponse.json({ summary: "The AI is busy right now. Please try again in a moment." }, { status: 200 });
    return NextResponse.json({ summary: result.text });
  } catch (err) {
    console.error("Summarize route error:", err);
    return NextResponse.json({ summary: "Something went wrong. Please try again shortly." }, { status: 200 });
  }
}
