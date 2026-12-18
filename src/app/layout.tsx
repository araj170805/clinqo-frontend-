import type { Metadata } from "next";
import { RootChrome } from "@/components/RootChrome";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="bg-white text-[#101B35] antialiased selection:bg-[#174A9B]/10 selection:text-[#174A9B]">
        <RootChrome>{children}</RootChrome>
      </body>
    </html>
  );
}
