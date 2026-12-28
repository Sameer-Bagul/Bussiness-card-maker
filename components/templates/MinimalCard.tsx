import { forwardRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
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

interface MinimalCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const MinimalCard = forwardRef<HTMLDivElement, MinimalCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const radiusClass = getRadiusClass(styleConfig.radius);
    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} border border-black/10 bg-[#fafaf9] text-[#18181b] p-8 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.45)]`}
      >
        {side === "front" ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <CardLogo
                  logo={data.logo}
                  customUrl={data.customLogoUrl}
                  variant="dark"
                  className="h-10 w-10 shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="text-[24px] font-semibold tracking-[-0.02em] leading-tight text-zinc-900 truncate">
                    {data.name || "Your Name"}
                  </h2>
                  <p className="text-xs font-mono uppercase tracking-[0.06em] text-zinc-500 mt-0.5 truncate">
                    {data.title || "Software Engineer"}
                  </p>
                </div>
              </div>
              {data.badge && (
                <span className="font-mono text-[10px] text-zinc-400 shrink-0 pt-1">
                  {data.badge}
                </span>
              )}
            </div>

            {data.tagline && (
              <p className="text-xs text-zinc-500 border-t border-b border-zinc-200 py-2.5 truncate">
                {data.tagline}
              </p>
            )}

            <div className="space-y-1.5 font-mono text-[11.5px] text-zinc-700">
              {data.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-zinc-400 shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{data.email}</span>
                </div>
              )}
              {data.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-zinc-400 shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{data.phone}</span>
                </div>
              )}
              {data.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{data.location}</span>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-between gap-6">
              <div className="min-w-0 flex-1 space-y-2">
                <h2 className="text-[26px] font-semibold tracking-tight text-zinc-900 truncate">
                  {data.website || "yourdomain.com"}
                </h2>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-zinc-500 leading-relaxed">
                  {data.backTagline ||
                    "BUILD WITH ME · PRODUCTION AI & FULL-STACK"}
                </p>
              </div>
              <div className="p-2 border border-zinc-200 rounded-md bg-white shrink-0">
                <QRCodeSVG
                  value={resolveQrValue(data)}
                  size={84}
                  bgColor="#ffffff"
                  fgColor="#18181b"
                  level="M"
                />
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-600">
              {data.github && (
                <span className="inline-flex items-center gap-1.5">
                  <GitHubMark className="h-3.5 w-3.5 text-zinc-800" />
                  <span>{data.github}</span>
                </span>
              )}
              {data.github && (data.linkedin || data.instagram) && (
                <span className="text-zinc-300">·</span>
              )}
              {data.linkedin && (
                <span className="inline-flex items-center gap-1.5">
                  <LinkedInMark className="h-3.5 w-3.5 text-zinc-800" />
                  <span>{data.linkedin}</span>
                </span>
              )}
              {data.linkedin && data.instagram && (
                <span className="text-zinc-300">·</span>
              )}
              {data.instagram && (
                <span className="inline-flex items-center gap-1.5">
                  <InstagramMark className="h-3.5 w-3.5 text-zinc-800" />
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

MinimalCard.displayName = "MinimalCard";
