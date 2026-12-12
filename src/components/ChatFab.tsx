"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Sparkles, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";
import dynamic from "next/dynamic";

// The chat window (markdown renderer, electric border) loads the first time it is opened, not with the page.
const ChatPanel = dynamic(() => import("@/components/ChatPanel"), { ssr: false });
import { OPEN_CHAT_EVENT } from "@/components/AskBar";

// matchMedia doesn't fire change events for this particular check in practice (a
// device's hover/pointer capability doesn't change mid-session), so subscribe is a
// no-op -- this just needs a correct, SSR-safe snapshot read.
function subscribe() {
  return () => {};
}
function getSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
function getServerSnapshot() {
  return false;
}

export default function ChatFab() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSeen, setChatSeen] = useState(false);
  if (chatOpen && !chatSeen) setChatSeen(true); // keeps it mounted after the first open so the close animation still plays
  const [prompt, setPrompt] = useState<string | undefined>();

  // Anything on the page (hero ask bar, chips) can open the chat with a question
  useEffect(() => {
    const h = (e: Event) => {
      setPrompt((e as CustomEvent<{ prompt?: string }>).detail?.prompt);
      setChatOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, h);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, h);
  }, []);
  // Only real mouse-driven devices get hover-to-open -- touch devices rely on
  // tap-to-toggle only. Mixing both on a touchscreen is what caused the
  // "hover doesn't work properly" issue: mobile browsers synthesize a hover-like
  // event on first tap, which fought with the click toggle.
  const canHover = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (pathname === "/chat") return null;

  return (
    <>
      {/* Sized to hug only the visible 56px button -- the popout below is
          absolutely positioned so it never expands this hoverable area. */}
      <div
        className="fixed bottom-6 left-6 z-40 h-14 w-14"
        onMouseEnter={canHover ? () => setOpen(true) : undefined}
        onMouseLeave={canHover ? () => setOpen(false) : undefined}
        onFocusCapture={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) setOpen(true); }}
        onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false); }}
      >
        {/* Sub-options -- only mounted while open, so there's no DOM element for
            the browser to hit-test against when closed. */}
        {open && (
          <div className="animate-fade-up absolute bottom-full left-1 mb-1.5 flex flex-col items-start gap-1.5">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="cursor-hover group relative flex items-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/20 transition-transform hover:scale-105">
                <FaWhatsapp size={20} />
              </span>
              <span className="liquid-glass-light pointer-events-none absolute top-1/2 left-full ml-3 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">WhatsApp me directly</span>
            </a>
            <button
              onClick={() => {
                setChatOpen(true);
                setOpen(false);
              }}
              aria-label="Chat with AI assistant"
              className="cursor-hover group relative flex items-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/20 transition-transform hover:scale-105">
                <Sparkles size={18} />
              </span>
              <span className="liquid-glass-light pointer-events-none absolute top-1/2 left-full ml-3 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">Ask my AI assistant</span>
            </button>
          </div>
        )}

        {/* Main toggle -- the only interaction on touch devices, and a fallback
            click-to-toggle on desktop too (in case hover was missed). */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Contact options"
          aria-expanded={open}
          className="cursor-hover flex h-14 w-14 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/20 transition-transform hover:scale-105"
        >
          {open ? <X size={22} /> : <MessageCircle size={22} />}
        </button>
      </div>

      {chatSeen && <ChatPanel open={chatOpen} onClose={() => { setChatOpen(false); setPrompt(undefined); }} initialPrompt={prompt} />}
    </>
  );
}
