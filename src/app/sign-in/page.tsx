import type { Metadata } from "next";
import { SignInClient } from "@/components/SignInClient";

export const metadata: Metadata = {
  title: "Clinqo | Streamline Clinical Workflows",
  description: "Use your account credentials to open the correct dashboard.",
};

export default function SignInPage() {
  return <SignInClient />;
}
