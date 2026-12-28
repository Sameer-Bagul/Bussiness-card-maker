import { forwardRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CardLogo } from "../CardLogos";
import { GitHubMark, InstagramMark, LinkedInMark } from "../SocialIcons";
import {
  DEFAULT_CARD_STYLE,
  getRadiusClass,
  resolveQrValue,
  type CardData,
  type CardSide,
  type CardStyle,
} from "@/lib/card";

interface ObsidianCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const ObsidianCard = forwardRef<HTMLDivElement, ObsidianCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const radiusClass = getRadiusClass(styleConfig.radius);
    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} border border-white/8 bg-[#1b1c1e] text-zinc-100 p-8 relative overflow-hidden flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.65)]`}
      >
        {side === "front" ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <CardLogo
                logo={data.logo}
                customUrl={data.customLogoUrl}
                variant="mono"
                className="h-12 w-12"
              />
              {(data.website || data.badge) && (
                <p className="font-mono text-[11px] tracking-[0.04em] text-zinc-400 pt-1">
                  {data.website || data.badge}
                </p>
              )}
            </div>

            <div className="mt-1">
              <h2 className="text-[28px] font-bold tracking-[0.025em] leading-none text-white uppercase truncate">
                {data.name || "YOUR NAME"}
              </h2>
              <p className="mt-2 font-mono text-[12px] tracking-[0.08em] text-zinc-400 uppercase truncate">
                {data.title || "AI & FULL-STACK ENGINEER"}
              </p>

              {/* Hairline divider with endpoint dots */}
              <div className="my-3.5 flex items-center">
                <span className="h-1 w-1 rounded-full bg-zinc-500 shrink-0" />
                <div className="h-px flex-1 bg-zinc-600/70" />
                <span className="h-1 w-1 rounded-full bg-zinc-500 shrink-0" />
              </div>

              {data.tagline && (
                <p className="text-[12.5px] text-zinc-400 truncate">
                  {data.tagline}
                </p>
              )}
            </div>

            <div className="space-y-0.5 text-[12px] text-zinc-200 leading-relaxed pt-1">
              {data.email && <p className="truncate">{data.email}</p>}
              {data.phone && <p className="truncate">{data.phone}</p>}
              {data.location && <p className="truncate text-zinc-300">{data.location}</p>}
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-between gap-6">
              <div className="min-w-0 flex-1 space-y-2">
                <h2 className="text-[28px] font-bold tracking-tight text-white truncate">
                  {data.website || "yourdomain.com"}
                </h2>
                <p className="font-mono text-[10px] tracking-[0.08em] text-zinc-400 uppercase leading-relaxed">
                  {data.backTagline ||
                    "BUILD WITH ME · PRODUCTION AI & FULL-STACK"}
                </p>
              </div>

              {/* Delicate framed QR */}
              <div className="relative p-2.5 shrink-0">
                <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-zinc-400/70" />
                <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-zinc-400/70" />
                <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-zinc-400/70" />
                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-zinc-400/70" />
                <div className="bg-white p-1.5 rounded-[2px]">
                  <QRCodeSVG
                    value={resolveQrValue(data)}
                    size={86}
                    bgColor="#ffffff"
                    fgColor="#18181b"
                    level="M"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-zinc-300">
              {data.github && (
                <span className="inline-flex items-center gap-1.5">
                  <GitHubMark className="h-3.5 w-3.5 text-zinc-300" />
                  <span>{data.github}</span>
                </span>
              )}
              {data.github && (data.linkedin || data.instagram) && (
                <span className="text-zinc-600">·</span>
              )}
              {data.linkedin && (
                <span className="inline-flex items-center gap-1.5">
                  <LinkedInMark className="h-3.5 w-3.5 text-zinc-300" />
                  <span>{data.linkedin}</span>
                </span>
              )}
              {data.linkedin && data.instagram && (
                <span className="text-zinc-600">·</span>
              )}
              {data.instagram && (
                <span className="inline-flex items-center gap-1.5">
                  <InstagramMark className="h-3.5 w-3.5 text-zinc-300" />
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

ObsidianCard.displayName = "ObsidianCard";
