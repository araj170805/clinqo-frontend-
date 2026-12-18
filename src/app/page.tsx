import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { HeroSection } from "@/components/HeroSection";
import { AboutOverviewSection } from "@/components/AboutOverviewSection";
import { ProblemsSection } from "@/components/ProblemsSection";
import { CoverageSection } from "@/components/CoverageSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Clinqo | Streamline Clinical Workflows",
  description:
    "CLINQO brings your clinic's front-office operations into a single, intelligent workflow. So that you create smoother workflows and happier patients.",
};

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <AboutOverviewSection />
      <ProblemsSection />
      <CoverageSection />
      <BrandStorySection />
      <TestimonialsSection />
      <FaqSection />
    </SiteShell>
  );
}
