import { NextRequest, NextResponse } from "next/server";
import { generateText, aiConfigured, NOT_CONNECTED } from "@/lib/ai";

const SYSTEM_CONTEXT = `You explain software projects to visitors on a developer's portfolio site -- a mix of recruiters, potential clients, and other engineers.

Rules:
- Explain what the project does, the interesting technical decisions behind it, and why they matter -- not just a restatement of the description.
- 4-7 sentences, or a short paragraph plus a 3-4 point breakdown of the key technical pieces if that fits better.
- Assume the reader is smart but may not know the specific technologies -- briefly clarify jargon on first use (e.g. "ONNX (a format for running trained models efficiently)").
- Plain, direct language. No marketing fluff, no "this innovative project."
- Output only the explanation, nothing else.`;

export async function POST(req: NextRequest) {
  if (!aiConfigured()) return NextResponse.json({ explanation: NOT_CONNECTED }, { status: 200 });

  try {
    const { title, description, longDescription, tags, code } = await req.json();

    const prompt = `Project: ${title}
Tags: ${(tags ?? []).join(", ")}
Short description: ${description}
Longer description: ${longDescription}
Representative code snippet:
${code}

Explain this project.`;

    const result = await generateText({ system: SYSTEM_CONTEXT, messages: [{ role: "user", content: prompt }], maxTokens: 700, temperature: 0.5 });
    if (!result) return NextResponse.json({ explanation: "The AI is busy right now. Please try again in a moment." }, { status: 200 });
    return NextResponse.json({ explanation: result.text });
  } catch (err) {
    console.error("Explain-project route error:", err);
    return NextResponse.json({ explanation: "Something went wrong. Please try again shortly." }, { status: 200 });
  }
}
