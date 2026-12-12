"use client";

import dynamic from "next/dynamic";
import LazyOnView from "@/components/LazyOnView";

// Home sections far below the first screen: their code downloads only when you scroll near them.
const ProofNetwork = dynamic(() => import("@/components/ProofNetwork"), { ssr: false });
const ToolsIntegrations = dynamic(() => import("@/components/ToolsIntegrations"), { ssr: false });
const ExperienceTimeline = dynamic(() => import("@/components/ExperienceTimeline"), { ssr: false });

export function LazyProof() {
  return (
    <LazyOnView id="proof" minHeight={900}>
      <ProofNetwork />
    </LazyOnView>
  );
}

export function LazyTools() {
  return (
    <LazyOnView id="stack" minHeight={700}>
      <ToolsIntegrations />
    </LazyOnView>
  );
}

export function LazyExperience() {
  return (
    <LazyOnView id="experience" minHeight={1000}>
      <ExperienceTimeline />
    </LazyOnView>
  );
}
