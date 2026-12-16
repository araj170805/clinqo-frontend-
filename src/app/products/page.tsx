import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { ProductsClient } from "@/components/ProductsClient";

export const metadata: Metadata = {
  title: "Products | Clinqo",
  description:
    "A full stack of tools to run your clinic front-office — from appointments to prescriptions, all under one roof.",
};

export default function ProductsPage() {
  return (
    <SiteShell>
      <ProductsClient />
    </SiteShell>
  );
}
