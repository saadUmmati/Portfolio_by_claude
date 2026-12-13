"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Sparkles, Copy, Check, Loader2, Download, CalendarCheck } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { site } from "@/data/site";
import Reveal from "@/components/Reveal";
import AiThinking from "@/components/AiThinking";
import CoolMode from "@/components/fx/CoolMode";
import MultiStepLoader from "@/components/fx/MultiStepLoader";
import PaperPlaneGlobe from "@/components/fx/PaperPlaneGlobe";
import { useDelayedFlag } from "@/lib/useDelayedFlag";

export default function Contact({ resumeUrl }: { resumeUrl: string }) {
  // Outreach helper state
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [generating, setGenerating] = useState(false);
  const [outreachMessage, setOutreachMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Contact form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "sent" | "error">("idle");

  // "Write with AI" mini-flow for the message field
  const [aiWriterOpen, setAiWriterOpen] = useState(false);
  const [brief, setBrief] = useState("");
  const [drafting, setDrafting] = useState(false);

  async function handleWriteWithAI() {
    if (!brief.trim() || drafting) return;
    setDrafting(true);
    try {
      const res = await fetch("/api/write-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief }),
      });
      const data = await res.json();
      setMsg(data.message);
      setAiWriterOpen(false);
      setBrief("");
    } catch {
      // leave the field as-is; the visitor can just type it themselves
    } finally {
      setDrafting(false);
    }
  }

  async function handleGenerate() {
    if (!company || !role || generating) return;
    setGenerating(true);
    setOutreachMessage(null);
    try {
      const res = await fetch("/api/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company, role }),
      });
      const data = await res.json();
      setOutreachMessage(data.message);
    } catch {
      setOutreachMessage("Something went wrong. Please try again shortly.");
    } finally {
      setGenerating(false);
    }
  }

  function handleCopy() {
    if (!outreachMessage) return;
    navigator.clipboard.writeText(outreachMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setSendStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: msg }),
      });
      const data = await res.json();
      if (data.message === "sent") {
        setSendStatus("sent");
        setName("");
        setEmail("");
        setMsg("");
      } else {
        setSendStatus("error");
      }
    } catch {
      setSendStatus("error");
    } finally {
      setSending(false);
    }
  }

  const slowOutreach = useDelayedFlag(generating, 900);
  const slowDraft = useDelayedFlag(drafting, 900);

  return (
    <section className="py-12 sm:py-16 md:py-20">
      <MultiStepLoader
        open={slowOutreach || slowDraft}
        title={slowDraft ? "Drafting your message" : "Writing your outreach message"}
        steps={slowDraft ? ["Reading your brief", "Choosing the tone", "Writing a first version"] : ["Reading the role and company", "Matching it to my experience", "Writing the message"]}
      />
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-start">
        {/* Left column */}
        <Reveal>
          <p className="text-xs font-medium tracking-widest text-accent-text uppercase">Contact</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Let&apos;s build something{" "}
            <span className="text-accent-text">
              intelligent
            </span>{" "}
            together
          </h2>
          <p className="mt-3 max-w-md text-muted">
            Whether it&apos;s on-device AI, LLM-powered agents, or workflow automation,
            I&apos;m open to freelance projects, collaborations, and remote roles focused on
            impactful AI work.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/schedule"
              className="cursor-hover flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-on-accent transition-opacity duration-500 hover:opacity-85"
            >
              <CalendarCheck size={14} /> Schedule a call
            </Link>
            <a href={`mailto:${site.email}`} className="cursor-hover flex items-center gap-2 rounded-full bg-line px-4 py-2 text-sm font-medium transition-colors duration-500 hover:bg-accent hover:text-on-accent">
              <Mail size={14} /> Email
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="cursor-hover flex items-center gap-2 rounded-full bg-line px-4 py-2 text-sm font-medium transition-colors duration-500 hover:bg-accent hover:text-on-accent">
              <FaLinkedin size={14} /> LinkedIn
            </a>
            <a href={resumeUrl} download className="cursor-hover flex items-center gap-2 rounded-full bg-line px-4 py-2 text-sm font-medium transition-colors duration-500 hover:bg-accent hover:text-on-accent">
              <Download size={14} /> Download Resume
            </a>
          </div>

          {/* AI Outreach Helper */}
          <div className="mt-8 rounded-3xl bg-line p-6">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-accent-text uppercase">
              <Sparkles size={13} /> AI Outreach Helper
            </p>
            <p className="mt-2 text-sm text-muted">
              Generate a short, recruiter-ready message tailored to a specific company and
              role using this portfolio&apos;s details.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                aria-label="Company name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                className="cursor-hover rounded-xl border border-transparent bg-line px-3.5 py-2.5 text-sm outline-none focus:border-accent"
              />
              <input
                aria-label="Role title"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Role title (e.g. ML Engineer)"
                className="cursor-hover rounded-xl border border-transparent bg-line px-3.5 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>

            <CoolMode>
            <button
              onClick={handleGenerate}
              disabled={!company || !role || generating}
              className="cursor-hover mt-3 flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {generating ? "Generating..." : "Generate outreach message"}
            </button>
            </CoolMode>
            {generating && <AiThinking className="mt-3" label="Drafting your message" steps={["Reading the role and company", "Matching it to my experience", "Writing the message"]} />}

            {outreachMessage && (
              <div className="animate-fade-up mt-4 rounded-xl border border-accent/30 bg-accent/5 p-4">
                <p className="text-sm text-foreground/90">{outreachMessage}</p>
                <button
                  onClick={handleCopy}
                  className="cursor-hover mt-3 flex items-center gap-1.5 text-xs text-accent-text hover:underline"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy message"}
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Right column: contact form */}
        <Reveal delay={100}>
          <form
            onSubmit={handleSend}
            className="flex flex-col gap-4 rounded-3xl bg-line p-6"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-label uppercase">Send a message</p>
              <PaperPlaneGlobe state={sending ? "sending" : sendStatus === "sent" ? "sent" : "idle"} size={84} />
            </div>
            <div>
              <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
              <input
                id="contact-name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="cursor-hover mt-1.5 w-full rounded-xl border border-transparent bg-line px-3.5 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
              <input
                id="contact-email"
                autoComplete="email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="cursor-hover mt-1.5 w-full rounded-xl border border-transparent bg-line px-3.5 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
                <button
                  type="button"
                  onClick={() => setAiWriterOpen((o) => !o)}
                  className="cursor-hover flex items-center gap-1 text-xs font-medium text-accent-text hover:underline"
                >
                  <Sparkles size={12} />
                  Write with AI
                </button>
              </div>

              {aiWriterOpen && (
                <div className="animate-fade-up mt-2 rounded-xl border border-accent/30 bg-accent/5 p-3">
                  <p className="text-xs text-muted">
                    Describe what you need in a sentence or two, and I&apos;ll draft the message for you.
                  </p>
                  <div className="mt-2 flex gap-2">
                    <input
                      aria-label="What should the message say?"
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleWriteWithAI();
                        }
                      }}
                      placeholder="e.g. I need a chatbot for my Shopify store"
                      className="cursor-hover flex-1 rounded-lg border border-transparent bg-line px-3 py-2 text-xs outline-none focus:border-accent"
                    />
                    <button
                      type="button"
                      onClick={handleWriteWithAI}
                      disabled={!brief.trim() || drafting}
                      className="cursor-hover flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-on-accent transition-opacity hover:opacity-90 disabled:opacity-40"
                    >
                      {drafting ? "Drafting..." : "Draft it"}
                    </button>
                    {drafting && <AiThinking className="mt-2" label="Drafting your message" steps={["Reading your brief", "Writing a first version"]} />}
                  </div>
                </div>
              )}

              <textarea
                id="contact-message"
                required
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Tell me a bit about your project or idea..."
                rows={5}
                className="cursor-hover mt-2 w-full resize-none rounded-xl border border-transparent bg-line px-3.5 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="cursor-hover mt-1 flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
            {sendStatus === "sent" && (
              <p role="status" className="flex items-center gap-1.5 text-sm text-accent-text">
                <Check size={14} /> Message sent — I&apos;ll get back to you soon.
              </p>
            )}
            {sendStatus === "error" && (
              <p role="alert" className="text-sm text-ink">
                Something went wrong sending that. Try again, or email me directly at{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
                .
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
