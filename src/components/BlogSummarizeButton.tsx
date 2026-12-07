"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import AiThinking from "@/components/AiThinking";

export default function BlogSummarizeButton({
  title,
  plainText,
}: {
  title: string;
  plainText: string;
}) {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  async function handleSummarize() {
    if (loading) return;
    setLoading(true);
    setSummary(null);
    try {
      const res = await fetch("/api/summarize-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, text: plainText }),
      });
      const data = await res.json();
      setSummary(data.summary);
    } catch {
      setSummary("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-12 rounded-3xl bg-line p-6">
      {!summary && !loading && (
        <button
          onClick={handleSummarize}
          className="cursor-hover flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
        >
          <Sparkles size={15} />
          Summarize with AI
        </button>
      )}
      {loading && (
        <AiThinking label="Summarizing" steps={["Reading the article", "Finding the key points", "Writing the summary"]} />
      )}
      {summary && !loading && (
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-accent-text uppercase">
            <Sparkles size={13} /> AI Summary
          </p>
          <div className="chat-markdown mt-3 text-sm leading-relaxed text-foreground/90">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
          <button
            onClick={handleSummarize}
            className="cursor-hover mt-4 text-xs text-accent-text hover:underline"
          >
            Regenerate
          </button>
        </div>
      )}
    </div>
  );
}
