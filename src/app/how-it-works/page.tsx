import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { HowItWorksClient } from "@/components/HowItWorksClient";

export const metadata: Metadata = {
  title: "How It Works | Clinqo",
  description:
    "Everything from onboarding to the doctor's portal — built to run without friction.",
};

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <HowItWorksClient />
    </SiteShell>
  );
}
