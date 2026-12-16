import React from "react";

/**
 * Lightweight pass-through wrapper kept for page compatibility;
 * Navbar, Footer, and MotionConfig are mounted persistently in RootChrome.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
