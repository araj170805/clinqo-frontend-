import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import { RootChrome } from "@/components/RootChrome";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clinqo | Streamline Clinical Workflows",
  description:
    "CLINQO brings your clinic's front-office operations into a single, intelligent workflow.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="bg-white text-[#101B35] antialiased selection:bg-[#174A9B]/10 selection:text-[#174A9B]">
        <RootChrome>{children}</RootChrome>
      </body>
    </html>
  );
}
