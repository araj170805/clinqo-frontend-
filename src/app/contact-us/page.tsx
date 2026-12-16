import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Clinqo",
  description:
    "Whether you're a clinic owner, a hospital admin, or just curious — we're happy to walk you through everything.",
};

export default function ContactUsPage() {
  return (
    <SiteShell>
      <ContactClient />
    </SiteShell>
  );
}
