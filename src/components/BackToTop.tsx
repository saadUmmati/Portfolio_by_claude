"use client";

import dynamic from "next/dynamic";
import { useMotion } from "@/components/motion/MotionProvider";

// The sling (framer-motion physics) loads only when the footer is on its way; until then a plain round button.
function goTopWith(lenis: { scrollTo: (n: number, o?: { duration: number }) => void } | null | undefined, reduced: boolean) {
  if (lenis && !reduced) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

const SlingButton = dynamic(() => import("@/components/rb/SlingButton/SlingButton"), {
  ssr: false,
  loading: () => <span aria-hidden="true" className="inline-block h-10 w-10 rounded-full bg-ink" />,
});

// Footer "Back to top": React Bits Sling Button (tap it, or pull and release).
export default function BackToTop() {
  const { lenisRef, reduced } = useMotion();
  const goTop = () => goTopWith(lenisRef.current, reduced);

  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-label uppercase">Back to top</span>
      <SlingButton size={40} maxPull={130} armAt={40} ariaLabel="Back to top" onSend={goTop} />
    </div>
  );
}
