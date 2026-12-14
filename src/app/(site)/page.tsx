import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import RecentBlogPosts from "@/components/RecentBlogPosts";
import ServicesShowcase from "@/components/ServicesShowcase";
import { LazyProof, LazyTools, LazyExperience } from "@/components/LazySections";
import Testimonials from "@/components/Testimonials";
import ClosingCta from "@/components/ClosingCta";
import LazyFaq from "@/components/LazyFaq";
import LazyContact from "@/components/LazyContact";
import { getResumeUrl } from "@/sanity/resume";

// The home page owns the "/" canonical (other pages set their own, so nothing is inherited by mistake).
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const resumeUrl = await getResumeUrl();
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <ServicesShowcase />
      <LazyProof />
      <RecentBlogPosts />
      <LazyTools />
      <LazyExperience />
      <Testimonials />
      <LazyFaq />
      <ClosingCta />
      <LazyContact resumeUrl={resumeUrl} />
    </>
  );
}
