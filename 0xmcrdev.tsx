import React from "react";

export interface McrBrandColors {
  primary: string;
  secondary: string;
  accent: string;
  plumage: string;
}

export interface McrLogoProps {
  /**
   * Layout variant:
   * - "full": Owl-Falcon Emblem + 0XMCRDEV Wordmark (Default)
   * - "icon": Owl-Falcon Emblem only
   * - "wordmark": Wordmark text only
   */
  variant?: "full" | "icon" | "wordmark";

  /**
   * Predefined or numeric sizes in pixels:
   * - "sm": icon 24px, text text-base
   * - "md": icon 32px, text text-xl (Default)
   * - "lg": icon 44px, text text-2xl
   * - "xl": icon 56px, text text-4xl
   * - number: custom icon height in px
   */
  size?: "sm" | "md" | "lg" | "xl" | number;

  /**
   * Theme mode for text and emblem contrast:
   * - "auto": Adapts to theme (foreground text, rich gold + cyan emblem)
   * - "dark": Explicit white text (for dark headers, hero sections, X/web)
   * - "light": Explicit dark slate text (for white invoice papers & billing)
   */
  theme?: "auto" | "dark" | "light";

  /**
   * Optional custom color overrides for the emblem
   */
  colors?: Partial<McrBrandColors>;

  /**
   * Wordmark label. Defaults to "0XMCRDEV"
   */
  label?: string;

  /**
   * Custom CSS classes for the outer container
   */
  className?: string;

  /**
   * Click handler if wrapped as a button/link
   */
  onClick?: () => void;
}

const DEFAULT_COLORS: Record<"auto" | "dark" | "light", McrBrandColors> = {
  auto: {
    primary: "#E2B96F",
    secondary: "#B5893D",
    accent: "#38BDF8",
    plumage: "#162238",
  },
  dark: {
    primary: "#E2B96F",
    secondary: "#B5893D",
    accent: "#38BDF8",
    plumage: "#162238",
  },
  light: {
    primary: "#B8862D",
    secondary: "#8A611C",
    accent: "#0284C7",
    plumage: "#0F172A",
  },
};

/**
 * 0XMCRDEV Official Vector Brand Component
 * Pure mathematical SVG inspired by the Owl-Falcon Hybrid mascot.
 * Scalable from 16px favicon to 4K hero & printable PDF invoices.
 */
export function McrLogo({
  variant = "full",
  size = "md",
  theme = "auto",
  colors,
  label = "0XMCRDEV",
  className = "",
  onClick,
}: McrLogoProps) {
  const palette: McrBrandColors = {
    ...DEFAULT_COLORS[theme],
    ...colors,
  };

  // Deterministic gradient IDs across SSR and client to prevent hydration mismatch
  const goldGradId = `mcr-gold-${theme}`;
  const cyanGradId = `mcr-cyan-${theme}`;
  const navyGradId = `mcr-navy-${theme}`;

  // Dimension mapping
  let iconSize = 32;
  let textClass = "text-xl font-black";
  let gapClass = "gap-2.5";

  if (typeof size === "number") {
    iconSize = size;
    if (size < 28) {
      textClass = "text-base font-black";
      gapClass = "gap-1.5";
    } else if (size < 40) {
      textClass = "text-xl font-black";
      gapClass = "gap-2.5";
    } else {
      textClass = "text-3xl font-black";
      gapClass = "gap-3.5";
    }
  } else {
    switch (size) {
      case "sm":
        iconSize = 24;
        textClass = "text-base font-black";
        gapClass = "gap-2";
        break;
      case "lg":
        iconSize = 44;
        textClass = "text-2xl font-black";
        gapClass = "gap-3";
        break;
      case "xl":
        iconSize = 56;
        textClass = "text-4xl font-black";
        gapClass = "gap-4";
        break;
      case "md":
      default:
        iconSize = 32;
        textClass = "text-xl font-black";
        gapClass = "gap-2.5";
        break;
    }
  }

  // Text color mapping based on theme
  let textColor = "text-foreground";
  if (theme === "dark") {
    textColor = "text-white";
  } else if (theme === "light") {
    textColor = "text-slate-950";
  }

  // Sleek Geometric Owl-Falcon Hybrid Glyph (viewBox 0 0 512 512)
  const owlFalconGlyph = (
    <svg
      viewBox="0 0 512 512"
      width={iconSize}
      height={iconSize}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-200"
      aria-label="0XMCRDEV Owl-Falcon Mark"
      style={{
        printColorAdjust: "exact",
        WebkitPrintColorAdjust: "exact",
      }}
    >
      <defs>
        <linearGradient
          id={goldGradId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={palette.primary} />
          <stop offset="100%" stopColor={palette.secondary} />
        </linearGradient>
        <linearGradient
          id={cyanGradId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor={palette.accent} />
        </linearGradient>
        <linearGradient
          id={navyGradId}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={palette.plumage} />
          <stop offset="100%" stopColor="#090F1D" />
        </linearGradient>
      </defs>

      {/* Outer Armored Head & Swept Owl-Falcon Ear Tufts */}
      <path
        d="M 256,88 L 314,114 L 404,48 L 382,148 L 418,214 L 388,308 L 316,356 L 256,374 L 196,356 L 124,308 L 94,214 L 130,148 L 108,48 L 198,114 Z"
        fill={`url(#${navyGradId})`}
      />

      {/* Gold Tuft Blades & Fierce Raptor Brow */}
      <path
        d="M 108,48 L 182,130 L 160,152 L 130,96 Z M 404,48 L 382,96 L 352,152 L 330,130 Z"
        fill={`url(#${goldGradId})`}
      />
      <path
        d="M 122,188 L 256,232 L 390,188 L 374,218 L 256,256 L 138,218 Z"
        fill={`url(#${goldGradId})`}
      />

      {/* Intense Angled Cyan Raptor Eyes */}
      <polygon
        points="156,226 226,252 212,276 164,264"
        fill={`url(#${cyanGradId})`}
      />
      <polygon
        points="356,226 348,264 300,276 286,252"
        fill={`url(#${cyanGradId})`}
      />

      {/* Sharp Hooked Falcon Beak */}
      <path
        d="M 230,264 L 256,250 L 282,264 L 274,316 L 256,348 L 238,316 Z"
        fill={`url(#${goldGradId})`}
      />
      <polygon
        points="256,274 268,284 256,336 244,284"
        fill={palette.plumage}
      />

      {/* Armored Collar V-Chevron & Verification Core */}
      <path
        d="M 88,334 L 188,382 L 256,418 L 324,382 L 424,334 L 444,394 L 256,472 L 68,394 Z"
        fill={`url(#${navyGradId})`}
      />
      <path
        d="M 88,334 L 188,382 L 256,418 L 324,382 L 424,334 L 414,358 L 324,404 L 256,440 L 188,404 L 98,358 Z"
        fill={`url(#${goldGradId})`}
      />
      <polygon
        points="256,422 276,446 256,470 236,446"
        fill={`url(#${cyanGradId})`}
      />
    </svg>
  );

  if (variant === "icon") {
    return (
      <span
        onClick={onClick}
        className={`inline-flex items-center justify-center ${className}`}
        role="img"
        aria-label={`${label} Logo`}
      >
        {owlFalconGlyph}
      </span>
    );
  }

  if (variant === "wordmark") {
    return (
      <span
        onClick={onClick}
        className={`inline-flex items-center ${textClass} ${textColor} tracking-tight select-none ${className}`}
      >
        {label}
      </span>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center ${gapClass} select-none ${className}`}
      role="banner"
    >
      {owlFalconGlyph}
      <span className={`${textClass} ${textColor} tracking-tight leading-none`}>
        {label}
      </span>
    </div>
  );
}

export default McrLogo;
