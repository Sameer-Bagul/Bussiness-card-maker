import { forwardRef } from "react";
import { GitBranch, GitCommitHorizontal, CheckCircle2 } from "lucide-react";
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

interface GitCommitCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const GitCommitCard = forwardRef<HTMLDivElement, GitCommitCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const accent = getAccentPreset(styleConfig.accent);
    const radiusClass = getRadiusClass(styleConfig.radius);

    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} border border-[#30363d] bg-[#0d1117] text-[#e6edf3] overflow-hidden flex flex-col font-mono shadow-[0_24px_60px_rgba(0,0,0,0.65)]`}
      >
        {/* GitHub header bar */}
        <div className="h-9 px-4 bg-[#161b22] border-b border-[#30363d] flex items-center justify-between text-[11px] shrink-0">
          <div className="flex items-center gap-2 text-[#8b949e] min-w-0">
            <GitBranch className="h-3.5 w-3.5 shrink-0" style={{ color: accent.primary }} />
            <span className="truncate text-[#e6edf3]">
              {data.github || "developer"}/card
            </span>
            <span className="text-[#484f58]">@</span>
            <span
              className="px-1.5 py-0.5 rounded bg-white/5 text-[10px]"
              style={{ color: accent.primary }}
            >
              main
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[10.5px] text-[#3fb950] shrink-0">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>verified</span>
          </div>
        </div>

        {side === "front" ? (
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10.5px] text-[#8b949e] mb-1.5">
                  <GitCommitHorizontal className="h-3.5 w-3.5" style={{ color: accent.secondary }} />
                  <span>feat(profile):</span>
                  <span style={{ color: accent.primary }}>#7f3c9a2</span>
                </div>
                <h2 className="text-[24px] font-sans font-bold tracking-tight text-white uppercase leading-none truncate">
                  {data.name || "YOUR NAME"}
                </h2>
                <p
                  className="mt-1.5 text-[12px] tracking-[0.04em] uppercase truncate"
                  style={{ color: accent.primary }}
                >
                  {data.title || "AI & FULL-STACK ENGINEER"}
                </p>
              </div>
              <CardLogo
                logo={data.logo}
                customUrl={data.customLogoUrl}
                variant="mono"
                className="h-10 w-10 shrink-0"
              />
            </div>

            {/* Diff block */}
            <div className="rounded-md border border-[#30363d] overflow-hidden text-[11px] leading-[1.65]">
              {data.tagline && (
                <div className="px-3 py-0.5 bg-[#12261e] text-[#7ee787] truncate">
                  <span className="text-[#3fb950] mr-2 select-none">+</span>
                  {data.tagline}
                </div>
              )}
              {data.email && (
                <div className="px-3 py-0.5 bg-[#0d1117] text-[#e6edf3] truncate border-t border-[#21262d]">
                  <span className="text-[#8b949e] mr-2 select-none"> </span>
                  email: <span style={{ color: accent.primary }}>{data.email}</span>
                </div>
              )}
              {(data.phone || data.location) && (
                <div className="px-3 py-0.5 bg-[#0d1117] text-[#8b949e] flex items-center justify-between gap-3 border-t border-[#21262d]">
                  <span className="truncate">
                    tel: <span className="text-[#e6edf3]">{data.phone}</span>
                  </span>
                  <span className="truncate">
                    loc: <span className="text-[#e6edf3]">{data.location}</span>
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
              <span>+3 additions · 0 deletions</span>
              <span>{data.badge || "ready to ship"}</span>
            </div>
          </div>
        ) : (
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-between gap-5">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#238636]/20 border border-[#238636]/50 text-[#3fb950] text-[10px]">
                  <span>Merged</span>
                  <span>·</span>
                  <span>Open to build</span>
                </div>
                <h2 className="text-[24px] font-sans font-bold tracking-tight text-white truncate">
                  {data.website || "yourdomain.com"}
                </h2>
                <p className="text-[10.5px] text-[#8b949e] uppercase tracking-[0.04em] leading-relaxed">
                  {data.backTagline || "BUILD WITH ME · PRODUCTION AI"}
                </p>
              </div>

              <div className="p-2 bg-white rounded-md border border-[#30363d] shrink-0">
                <QRCodeSVG
                  value={resolveQrValue(data)}
                  size={84}
                  bgColor="#ffffff"
                  fgColor="#0d1117"
                  level="M"
                />
              </div>
            </div>

            <div className="border-t border-[#30363d] pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#8b949e]">
              {data.github && (
                <span className="inline-flex items-center gap-1.5 text-[#e6edf3]">
                  <GitHubMark className="h-3.5 w-3.5 text-[#8b949e]" />
                  <span>{data.github}</span>
                </span>
              )}
              {data.github && (data.linkedin || data.instagram) && (
                <span className="text-[#484f58]">·</span>
              )}
              {data.linkedin && (
                <span className="inline-flex items-center gap-1.5 text-[#e6edf3]">
                  <LinkedInMark className="h-3.5 w-3.5 text-[#8b949e]" />
                  <span>{data.linkedin}</span>
                </span>
              )}
              {data.linkedin && data.instagram && (
                <span className="text-[#484f58]">·</span>
              )}
              {data.instagram && (
                <span className="inline-flex items-center gap-1.5 text-[#e6edf3]">
                  <InstagramMark className="h-3.5 w-3.5 text-[#8b949e]" />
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

GitCommitCard.displayName = "GitCommitCard";
