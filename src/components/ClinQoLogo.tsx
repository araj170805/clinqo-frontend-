"use client";

import React from "react";

interface ClinQoLogoProps {
  variant?: "default" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Brand logo mark (+q) matching the ClinQo identity:
 * coral-red plus tucked beside a deep-navy geometric 'q'.
 */
export function ClinQoLogo({
  variant = "default",
  showWordmark = true,
  size = "md",
  className = "",
}: ClinQoLogoProps) {
  const sizes = {
    sm: { iconH: 22, text: "text-[17px]", gap: "gap-2" },
    md: { iconH: 26, text: "text-[20px]", gap: "gap-2.5" },
    lg: { iconH: 32, text: "text-[24px]", gap: "gap-3" },
  }[size];

  const qColor = variant === "light" ? "#FFFFFF" : "#174A9B";
  const textColor = variant === "light" ? "text-white" : "text-[#101B35]";

  return (
    <span className={`inline-flex items-center ${sizes.gap} select-none ${className}`}>
      <svg
        height={sizes.iconH}
        viewBox="0 0 68 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Coral-red + mark */}
        <rect x="2" y="19.5" width="24" height="6.8" rx="1.6" fill="#E66B70" />
        <rect x="10.6" y="10.9" width="6.8" height="24" rx="1.6" fill="#E66B70" />

        {/* Royal-blue geometric q mark */}
        <circle
          cx="43.5"
          cy="23"
          r="15.5"
          stroke={qColor}
          strokeWidth="6.8"
        />
        <rect x="55.6" y="21" width="6.8" height="33" rx="1.6" fill={qColor} />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-[-0.03em] leading-none ${sizes.text} ${textColor}`}
        >
          ClinQo
        </span>
      )}
    </span>
  );
}
