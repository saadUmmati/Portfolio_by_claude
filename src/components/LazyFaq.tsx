"use client";

import dynamic from "next/dynamic";
import LazyOnView from "@/components/LazyOnView";

const Faq = dynamic(() => import("@/components/Faq"), { ssr: false });

// FAQ: its code (animated list, motion library) downloads only when you scroll near it.
export default function LazyFaq() {
  return (
    <LazyOnView id="faq" minHeight={900}>
      <Faq />
    </LazyOnView>
  );
}
