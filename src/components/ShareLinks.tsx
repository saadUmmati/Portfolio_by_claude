"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";

// Share an article: LinkedIn, X, or copy the link.
export default function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const chip = "cursor-hover flex h-10 w-10 items-center justify-center rounded-full bg-line transition-colors duration-500 hover:bg-accent hover:text-on-accent";

  return (
    <div className="flex items-center gap-2" aria-label="Share this article" role="group">
      <a className={chip} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>
        <FaLinkedin size={16} />
      </a>
      <a className={chip} target="_blank" rel="noreferrer" aria-label="Share on X" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}>
        <FaXTwitter size={15} />
      </a>
      <button
        type="button"
        className={chip}
        aria-label={copied ? "Link copied" : "Copy link"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {}
        }}
      >
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>
    </div>
  );
}
