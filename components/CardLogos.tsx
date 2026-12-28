import { useId } from "react";
import type { LogoId } from "@/lib/card";

export type LogoVariant = "neon" | "cyan" | "mono" | "dark";

interface CardLogoProps {
  logo: LogoId;
  customUrl?: string;
  variant?: LogoVariant;
  className?: string;
}

export function CardLogo({
  logo,
  customUrl,
  variant = "mono",
  className = "h-11 w-11",
}: CardLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `logo-grad-${uid}`;

  if (logo === "none") return null;

  if (logo === "custom" && customUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={customUrl}
        alt="Custom logo"
        className={`${className} object-contain rounded`}
      />
    );
  }

  const strokeColor =
    variant === "neon"
      ? `url(#${gradId})`
      : variant === "cyan"
        ? "#4fc1ff"
        : variant === "dark"
          ? "#18181b"
          : "#e4e4e7";

  const fillColor =
    variant === "neon"
      ? `url(#${gradId})`
      : variant === "cyan"
        ? "#4fc1ff"
        : variant === "dark"
          ? "#18181b"
          : "#e4e4e7";

  const defs =
    variant === "neon" ? (
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    ) : null;

  switch (logo) {
    case "hex-cube":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {defs}
          {/* Outer hexagon */}
          <path
            d="M32 6L54 19V45L32 58L10 45V19L32 6Z"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner cube edges */}
          <path
            d="M32 6V32M54 19L32 32M10 19L32 32M32 32V58"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />
          {/* Cross neural edges */}
          <path
            d="M10 19L54 45M54 19L10 45M10 45L54 45M10 19L54 19"
            stroke={strokeColor}
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          {/* Nodes */}
          {[
            [32, 6, 3],
            [54, 19, 3],
            [54, 45, 3],
            [32, 58, 3],
            [10, 45, 3],
            [10, 19, 3],
            [32, 32, 3.6],
            [21, 25.5, 2],
            [43, 25.5, 2],
            [32, 45, 2],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={fillColor} />
          ))}
        </svg>
      );

    case "ribbon-s":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {defs}
          {/* Top folded ribbon */}
          <path d="M32 7L12 18.5V27L39 11L32 7Z" fill={fillColor} />
          <path d="M40.5 11.8L33 16L43.5 22L48.5 16.5L40.5 11.8Z" fill={fillColor} fillOpacity="0.92" />
          <path d="M49.5 17.5L45 22.5L53 20.5L49.5 17.5Z" fill={fillColor} fillOpacity="0.85" />
          {/* Middle diagonal interlock */}
          <path d="M12 28.5L20 24L37.5 34L29.5 38.5L12 28.5Z" fill={fillColor} />
          <path d="M26.5 29.5L34.5 25L52 35L44 39.5L26.5 29.5Z" fill={fillColor} fillOpacity="0.9" />
          {/* Bottom folded ribbon */}
          <path d="M52 36.5V45L32 56.5L25 52.5L52 36.5Z" fill={fillColor} />
          <path d="M23.5 51.7L31 47.5L20.5 41.5L15.5 47L23.5 51.7Z" fill={fillColor} fillOpacity="0.92" />
          <path d="M14.5 46L19 41L11 43L14.5 46Z" fill={fillColor} fillOpacity="0.85" />
        </svg>
      );

    case "block-s":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {defs}
          <path
            d="M17 11H44L52 19V25H44V20.5L41.5 18H21V24.5L46 33.5L52 39.5V46L44 54H18L11 47V40H19V45.5L21 47H41.5L44 44.5V39L19 30L12 23.5V16L17 11Z"
            fill={fillColor}
          />
          {/* Corner tech notches */}
          <path d="M40 10L49 19" stroke={variant === "dark" ? "#fafaf9" : "#0b0c12"} strokeWidth="2.5" />
          <path d="M15 45L24 54" stroke={variant === "dark" ? "#fafaf9" : "#0b0c12"} strokeWidth="2.5" />
        </svg>
      );

    case "code-s":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {defs}
          {/* Left curly brace */}
          <path
            d="M21 15C18 15 17 17 17 20V27C17 30 15 32 12 32C15 32 17 34 17 37V44C17 47 18 49 21 49"
            stroke={strokeColor}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right curly brace */}
          <path
            d="M43 15C46 15 47 17 47 20V27C47 30 49 32 52 32C49 32 47 34 47 37V44C47 47 46 49 43 49"
            stroke={strokeColor}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Double-line hex S inside */}
          <path
            d="M39 19L32 15L23 20.5L23 26.5L41 37.5V43.5L32 49L25 45"
            stroke={strokeColor}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M42 22.5L32 19L26 22.5V25L41 34"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeOpacity="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mesh-s":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {defs}
          {/* Constellation edges forming an S */}
          <g stroke={strokeColor} strokeWidth="1.3" strokeOpacity="0.7">
            <path d="M22 14L32 10L42 14L46 21L38 22L28 19L22 14Z" />
            <path d="M22 14L18 22L22 29L30 27L28 19L38 22L30 27" />
            <path d="M22 29L34 33L42 36L46 43L40 50L31 54L22 50L18 43L25 42L34 46L40 50" />
            <path d="M30 27L34 33L25 42L34 46L42 36" />
            <path d="M38 22L34 33L46 43" />
          </g>
          {/* Nodes */}
          {[
            [32, 10], [22, 14], [42, 14], [46, 21], [38, 22], [28, 19],
            [18, 22], [22, 29], [30, 27], [34, 33], [42, 36], [46, 43],
            [18, 43], [25, 42], [34, 46], [40, 50], [31, 54], [22, 50],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={2.2} fill={fillColor} />
          ))}
        </svg>
      );

    default:
      return null;
  }
}
