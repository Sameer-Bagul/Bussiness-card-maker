import { forwardRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { CardLogo } from "../CardLogos";
import { GitHubMark, InstagramMark, LinkedInMark } from "../SocialIcons";
import {
  DEFAULT_CARD_STYLE,
  getAccentPreset,
  getRadiusClass,
  resolveQrValue,
  splitTitleForAccent,
  type CardData,
  type CardSide,
  type CardStyle,
} from "@/lib/card";

interface CyberNeonCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const CyberNeonCard = forwardRef<HTMLDivElement, CyberNeonCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const accent = getAccentPreset(styleConfig.accent);
    const radiusClass = getRadiusClass(styleConfig.radius);
    const [titleStart, titleEnd] = splitTitleForAccent(
      data.title || "AI & FULL-STACK ENGINEER"
    );
    const backTaglineParts = (
      data.backTagline || "BUILD WITH ME · PRODUCTION AI & FULL-STACK"
    ).split("·");

    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} bg-[#0a0b12] relative overflow-hidden p-[1px] shadow-[0_24px_60px_rgba(0,0,0,0.65)]`}
        style={{
          backgroundImage: `linear-gradient(125deg, ${accent.primary} 0%, ${accent.secondary} 60%, ${accent.tertiary} 100%)`,
        }}
      >
        <div className={`w-full h-full ${radiusClass} bg-[#0a0b12] relative overflow-hidden flex flex-col justify-between p-7`}>
          {/* Subtle grid fading on the right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,163,184,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.09) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
              maskImage:
                "linear-gradient(to right, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.85) 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.85) 100%)",
            }}
          />

          {/* Glowing corner L-brackets */}
          <span
            className="absolute top-2.5 left-2.5 h-4 w-4 border-t-[2.5px] border-l-[2.5px]"
            style={{ borderColor: accent.primary }}
          />
          <span
            className="absolute top-2.5 right-2.5 h-4 w-4 border-t-[2.5px] border-r-[2.5px]"
            style={{ borderColor: accent.secondary }}
          />
          <span
            className="absolute bottom-2.5 left-2.5 h-4 w-4 border-b-[2.5px] border-l-[2.5px]"
            style={{ borderColor: accent.primary }}
          />
          <span
            className="absolute bottom-2.5 right-2.5 h-4 w-4 border-b-[2.5px] border-r-[2.5px]"
            style={{ borderColor: accent.secondary }}
          />

          {side === "front" ? (
            <>
              {/* Top row: Logo + Coordinates badge */}
              <div className="relative z-10 flex items-start justify-between">
                <CardLogo
                  logo={data.logo}
                  customUrl={data.customLogoUrl}
                  variant="neon"
                  className="h-12 w-12 drop-shadow-[0_0_10px_rgba(34,211,238,0.35)]"
                />
                {data.badge && (
                  <p className="font-mono text-[11px] tracking-[0.06em] pt-1">
                    <span className="text-[#38bdf8]">
                      {data.badge.split("·")[0]?.trim()}
                    </span>
                    {data.badge.includes("·") && (
                      <>
                        <span className="text-zinc-500"> · </span>
                        <span className="text-[#4ade80]">
                          {data.badge.split("·").slice(1).join("·").trim()}
                        </span>
                      </>
                    )}
                  </p>
                )}
              </div>

              {/* Name & Role */}
              <div className="relative z-10 mt-1">
                <h2 className="text-[28px] font-bold tracking-[0.03em] leading-none text-white uppercase truncate">
                  {data.name || "YOUR NAME"}
                </h2>
                <p className="mt-2 font-mono text-[13px] tracking-[0.08em] uppercase truncate">
                  <span className="text-[#38bdf8]">{titleStart}</span>
                  {titleEnd && (
                    <span className="text-[#f43f8e]"> {titleEnd}</span>
                  )}
                </p>

                {/* Code bracket divider */}
                <div className="mt-2.5 flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-[#f43f8e] shrink-0">{"{ /]:"}</span>
                  <div
                    className="h-[1.5px] flex-1"
                    style={{
                      background:
                        "linear-gradient(90deg, #ec4899 0%, #a855f7 45%, #4ade80 100%)",
                    }}
                  />
                  <span className="text-[#4ade80] shrink-0">{"> / }"}</span>
                </div>

                {data.tagline && (
                  <p className="mt-2 font-mono text-[11.5px] text-[#86efac] truncate">
                    {data.tagline}
                  </p>
                )}
              </div>

              {/* Contact rows */}
              <div className="relative z-10 space-y-1.5 font-mono text-[11.5px] pt-1">
                {data.email && (
                  <div className="flex items-center gap-2.5 text-[#67e8f9]">
                    <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span className="truncate">{data.email}</span>
                  </div>
                )}
                {data.phone && (
                  <div className="flex items-center gap-2.5 text-[#86efac]">
                    <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span className="truncate">{data.phone}</span>
                  </div>
                )}
                {data.location && (
                  <div className="flex items-center gap-2.5 text-[#f472b6]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span className="truncate">{data.location}</span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex-1 flex items-center justify-between gap-6">
                <div className="min-w-0 flex-1 space-y-2">
                  <h2
                    className="font-mono text-[26px] font-bold tracking-tight text-white truncate"
                    style={{ textShadow: "0 0 18px rgba(34,211,238,0.45)" }}
                  >
                    {data.website || "yourdomain.com"}
                  </h2>
                  <p className="font-mono text-[10.5px] tracking-[0.06em] uppercase leading-relaxed">
                    <span className="text-[#86efac]">
                      {backTaglineParts[0]?.trim()}
                    </span>
                    {backTaglineParts.length > 1 && (
                      <>
                        <span className="text-zinc-500"> · </span>
                        <span className="text-[#c084fc]">
                          {backTaglineParts.slice(1).join("·").trim()}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                {/* QR framed in 4 colored brackets */}
                <div className="relative p-2.5 shrink-0">
                  <span className="absolute top-0 left-0 h-5 w-5 border-t-[2.5px] border-l-[2.5px] border-[#ec4899]" />
                  <span className="absolute top-0 right-0 h-5 w-5 border-t-[2.5px] border-r-[2.5px] border-[#22d3ee]" />
                  <span className="absolute bottom-0 left-0 h-5 w-5 border-b-[2.5px] border-l-[2.5px] border-[#38bdf8]" />
                  <span className="absolute bottom-0 right-0 h-5 w-5 border-b-[2.5px] border-r-[2.5px] border-[#4ade80]" />
                  <div className="bg-white p-2 rounded-[4px]">
                    <QRCodeSVG
                      value={resolveQrValue(data)}
                      size={88}
                      bgColor="#ffffff"
                      fgColor="#090a0f"
                      level="M"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom socials */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
                {data.github && (
                  <span className="inline-flex items-center gap-1.5 text-[#67e8f9]">
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>{data.github}</span>
                  </span>
                )}
                {data.github && (data.linkedin || data.instagram) && (
                  <span className="text-zinc-600">·</span>
                )}
                {data.linkedin && (
                  <span className="inline-flex items-center gap-1.5 text-[#86efac]">
                    <LinkedInMark className="h-3.5 w-3.5 text-[#a855f7]" />
                    <span>{data.linkedin}</span>
                  </span>
                )}
                {data.linkedin && data.instagram && (
                  <span className="text-zinc-600">·</span>
                )}
                {data.instagram && (
                  <span className="inline-flex items-center gap-1.5 text-[#f472b6]">
                    <InstagramMark className="h-3.5 w-3.5" />
                    <span>{data.instagram}</span>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
);

CyberNeonCard.displayName = "CyberNeonCard";
