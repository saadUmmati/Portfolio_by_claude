"use client";

import dynamic from "next/dynamic";
import LazyOnView from "@/components/LazyOnView";

const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });

// Contact: the form and the AI helpers download only when you scroll near them (or jump there from the Dock).
export default function LazyContact({ resumeUrl }: { resumeUrl: string }) {
  return (
    <LazyOnView id="contact" minHeight={1000} margin={1200}>
      <Contact resumeUrl={resumeUrl} />
    </LazyOnView>
  );
}
