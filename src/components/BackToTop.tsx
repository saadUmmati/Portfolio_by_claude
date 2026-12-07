"use client";

import SlingButton from "@/components/rb/SlingButton/SlingButton";
import { useMotion } from "@/components/motion/MotionProvider";

// Footer "Back to top": pull the arrow down like a sling and let go (or just tap it).
export default function BackToTop() {
  const { lenisRef } = useMotion();
  const send = () => {
    const l = lenisRef.current;
    if (l) l.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-label uppercase">Back to top</span>
      <SlingButton
        onSend={send}
        size={56}
        padColor="#8b5cf6"
        iconColor="#000000"
        accentColor="#8b5cf6"
        wellColor="rgba(139,92,246,0.16)"
        bandColor="#8b5cf6"
        tapSends
        ariaLabel="Back to top"
      />
    </div>
  );
}
