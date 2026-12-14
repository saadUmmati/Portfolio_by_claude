import type { Metadata } from "next";

// The full-page assistant is a tool, not content: keep it out of search results.
export const metadata: Metadata = {
  title: "Ask me anything",
  description: "An AI assistant that answers questions about Saad's work, services and experience.",
  robots: { index: false, follow: true },
};

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return children;
}
