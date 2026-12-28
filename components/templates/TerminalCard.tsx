import { forwardRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CardLogo } from "../CardLogos";
import { GitHubMark, InstagramMark, LinkedInMark } from "../SocialIcons";
import {
  DEFAULT_CARD_STYLE,
  getAccentPreset,
  getRadiusClass,
  resolveQrValue,
  type CardData,
  type CardSide,
  type CardStyle,
} from "@/lib/card";

interface TerminalCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const TerminalCard = forwardRef<HTMLDivElement, TerminalCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const accent = getAccentPreset(styleConfig.accent);
    const radiusClass = getRadiusClass(styleConfig.radius);
    const userSlug =
      (data.name || "dev")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "dev";

    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} border border-white/15 bg-[#0c0d0e] text-zinc-100 overflow-hidden flex flex-col font-mono shadow-[0_24px_60px_rgba(0,0,0,0.65)]`}
      >
        {/* Terminal top bar */}
        <div className="h-7 px-3.5 bg-[#16181a] border-b border-white/10 flex items-center justify-between text-[10.5px] text-zinc-400 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="truncate">
            {userSlug}@cardmaker — zsh — 80×24
          </span>
          <span className="w-8" />
        </div>

        {/* Terminal body */}
        {side === "front" ? (
          <div className="flex-1 p-5 flex flex-col justify-between text-[11.5px] leading-relaxed">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <p>
                  <span style={{ color: accent.tertiary }}>➜</span>{" "}
                  <span style={{ color: accent.primary }}>~</span>{" "}
                  <span className="text-zinc-300">whoami</span>
                </p>
                <h2 className="text-[22px] font-bold tracking-tight text-white uppercase leading-none truncate">
                  {data.name || "YOUR NAME"}
                </h2>
                <p
                  className="text-[11.5px] tracking-[0.04em] uppercase truncate"
                  style={{ color: accent.primary }}
                >
                  {data.title || "AI & FULL-STACK ENGINEER"}
                </p>
              </div>
              <CardLogo
                logo={data.logo}
                customUrl={data.customLogoUrl}
                variant="mono"
                className="h-10 w-10 shrink-0 opacity-90"
              />
            </div>

            <div className="space-y-1 border-t border-white/10 pt-3">
              <p className="text-zinc-500 text-[10.5px]">
                <span style={{ color: accent.tertiary }}>➜</span>{" "}
                <span style={{ color: accent.primary }}>~</span>{" "}
                <span className="text-zinc-300">cat contact.env</span>
              </p>
              {data.tagline && (
                <p className="text-zinc-400 truncate text-[11px]">
                  <span style={{ color: accent.secondary }}>FOCUS</span>=&quot;
                  {data.tagline}&quot;
                </p>
              )}
              {data.email && (
                <p className="text-zinc-200 truncate text-[11px]">
                  <span style={{ color: accent.primary }}>EMAIL</span>=&quot;
                  {data.email}&quot;
                </p>
              )}
              <div className="flex items-center justify-between gap-3 text-[11px]">
                {data.phone && (
                  <p className="text-zinc-200 truncate">
                    <span style={{ color: accent.tertiary }}>TEL</span>=&quot;
                    {data.phone}&quot;
                  </p>
                )}
                {data.location && (
                  <p className="text-zinc-400 truncate">
                    <span style={{ color: accent.secondary }}>LOC</span>=&quot;
                    {data.location}&quot;
                  </p>
                )}
              </div>
              <p className="pt-0.5 flex items-center gap-1.5">
                <span style={{ color: accent.tertiary }}>➜</span>
                <span style={{ color: accent.primary }}>~</span>
                <span
                  className="inline-block w-2 h-3.5"
                  style={{ backgroundColor: accent.primary }}
                />
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-between gap-5">
              <div className="min-w-0 flex-1 space-y-2">
                <p className="text-[11px] text-zinc-400">
                  <span style={{ color: accent.tertiary }}>➜</span>{" "}
                  <span style={{ color: accent.primary }}>~</span> open{" "}
                  {data.website || "yourdomain.com"}
                </p>
                <h2
                  className="text-[23px] font-bold tracking-tight truncate"
                  style={{ color: accent.primary }}
                >
                  {data.website || "yourdomain.com"}
                </h2>
                <p className="text-[10.5px] text-zinc-400 uppercase tracking-[0.04em] leading-relaxed">
                  # {data.backTagline || "BUILD WITH ME · PRODUCTION AI"}
                </p>
              </div>

              <div
                className="p-2 bg-white rounded-[4px] shrink-0 border-2"
                style={{ borderColor: accent.primary }}
              >
                <QRCodeSVG
                  value={resolveQrValue(data)}
                  size={84}
                  bgColor="#ffffff"
                  fgColor="#0c0d0e"
                  level="M"
                />
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-zinc-300">
              {data.github && (
                <span className="inline-flex items-center gap-1.5">
                  <GitHubMark className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{data.github}</span>
                </span>
              )}
              {data.github && (data.linkedin || data.instagram) && (
                <span className="text-zinc-600">·</span>
              )}
              {data.linkedin && (
                <span className="inline-flex items-center gap-1.5">
                  <LinkedInMark className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{data.linkedin}</span>
                </span>
              )}
              {data.linkedin && data.instagram && (
                <span className="text-zinc-600">·</span>
              )}
              {data.instagram && (
                <span className="inline-flex items-center gap-1.5">
                  <InstagramMark className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{data.instagram}</span>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

TerminalCard.displayName = "TerminalCard";
