"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { site } from "@/data/site";
import AiThinking from "@/components/AiThinking";
import ElectricBorder from "@/components/rb/ElectricBorder/ElectricBorder";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "What services do you offer?",
  "Tell me about your on-device AI experience",
  "Are you available for full-time roles?",
];

export default function ChatWidget({ autoFocus = true, initialPrompt }: { autoFocus?: boolean; initialPrompt?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `Hi! I'm ${site.name}. Ask me anything about my work, services, or expertise.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Scroll the chat pane itself, not the whole page -- keeps the input/header
    // pinned in place instead of the browser jumping the entire viewport.
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  // a question typed in the hero's ask bar is sent as soon as the panel opens
  const sentInitial = useRef(false);
  useEffect(() => {
    if (initialPrompt && !sentInitial.current) {
      sentInitial.current = true;
      void sendMessage(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div data-lenis-prevent className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                m.role === "user" ? "bg-surface-2" : "bg-accent/15 text-accent-text"
              }`}
            >
              {m.role === "user" ? <User size={15} /> : <Bot size={15} />}
            </div>
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[80%] ${
                m.role === "user" ? "bg-accent text-on-accent" : "bg-surface-2 text-foreground"
              }`}
            >
              {m.role === "assistant" ? (
                <div className="chat-markdown">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              ) : (
                <p className="whitespace-pre-wrap">{m.content}</p>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-text">
              <Bot size={15} />
            </div>
            <div className="rounded-2xl bg-line px-4 py-3">
              <AiThinking label="Assistant is thinking" steps={["Reading your question", "Looking through my projects and experience", "Writing a reply"]} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 border-t border-border p-3 sm:p-4">
          {STARTER_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => sendMessage(p)}
              className="cursor-hover rounded-full bg-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-foreground"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-border p-3 sm:p-4"
      >
        <ElectricBorder
          className="flex-1"
          color="#8b5cf6"
          glow={0}
          strands={1}
          arcs={0}
          flicker={0.12}
          chaos={0.22}
          spread={0.35}
          thickness={1.3}
          intensity={0.7}
          speed={0.6}
          borderRadius={999}
          interactive={false}
          intro={false}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question…"
            autoFocus={autoFocus}
            className="cursor-hover w-full rounded-full border border-transparent bg-line px-4 py-2.5 text-sm outline-none"
          />
        </ElectricBorder>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send"
          className="cursor-hover flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
