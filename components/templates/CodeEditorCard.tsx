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

interface CodeEditorCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

const LINE_NUMBERS = ["01", "02", "03", "04", "05", "06", "07", "08"];

export const CodeEditorCard = forwardRef<HTMLDivElement, CodeEditorCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const radiusClass = getRadiusClass(styleConfig.radius);
    const taglineParts = (
      data.tagline || "Production AI Agents · RAG · Custom SaaS"
    ).split("·");
    const backTaglineParts = (
      data.backTagline || "BUILD WITH ME · PRODUCTION AI & FULL-STACK"
    ).split("·");

    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} border border-white/15 bg-[#1b1b1e] overflow-hidden flex flex-col shadow-[0_24px_60px_rgba(0,0,0,0.6)]`}
      >
        {/* Editor top chrome bar */}
        <div className="h-7 bg-[#252528] border-b border-white/10 px-3 flex items-center gap-2 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
        </div>

        {/* Editor body with line number gutter */}
        <div className="flex flex-1 min-h-0">
          <div className="w-11 py-4 px-2 flex flex-col justify-between items-end font-mono text-[11px] text-zinc-600 border-r border-white/10 bg-[#18181b] select-none shrink-0">
            {LINE_NUMBERS.map((n) => (
              <span key={n} className="leading-none tabular-nums">
                {n}
              </span>
            ))}
          </div>

          <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
            {side === "front" ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <CardLogo
                    logo={data.logo}
                    customUrl={data.customLogoUrl}
                    variant="cyan"
                    className="h-11 w-11"
                  />
                  {data.badge && (
                    <p className="font-mono text-[11px] tracking-[0.04em] pt-0.5 text-right">
                      <span className="text-[#e0a36f]">
                        {data.badge.split("·")[0]?.trim()}
                      </span>
                      {data.badge.includes("·") && (
                        <>
                          <span className="text-zinc-500"> · </span>
                          <span className="text-[#6ecbb8]">
                            {data.badge.split("·").slice(1).join("·").trim()}
                          </span>
                        </>
                      )}
                    </p>
                  )}
                </div>

                <div>
                  <h2 className="text-[26px] font-bold tracking-[0.02em] leading-none text-zinc-100 uppercase truncate">
                    {data.name || "YOUR NAME"}
                  </h2>
                  <p className="mt-1.5 font-mono text-[12.5px] tracking-[0.06em] text-[#6ecbb8] uppercase truncate">
                    {data.title || "AI & FULL-STACK ENGINEER"}
                  </p>
                </div>

                <div className="border-t border-dashed border-white/15" />

                {data.tagline && (
                  <p className="font-mono text-[11.5px] truncate">
                    <span className="text-[#e0a36f]">
                      {taglineParts[0]?.trim()}
                    </span>
                    {taglineParts[1] && (
                      <>
                        <span className="text-zinc-500"> · </span>
                        <span className="text-[#c084fc]">
                          {taglineParts[1].trim()}
                        </span>
                      </>
                    )}
                    {taglineParts[2] && (
                      <>
                        <span className="text-zinc-500"> · </span>
                        <span className="text-[#d8b4fe]">
                          {taglineParts.slice(2).join("·").trim()}
                        </span>
                      </>
                    )}
                  </p>
                )}

                <div className="space-y-0.5 font-mono text-[11.5px] leading-snug">
                  {data.email && (
                    <p className="text-[#60a5fa] truncate">{data.email}</p>
                  )}
                  {data.phone && (
                    <p className="text-[#e0a36f] truncate">{data.phone}</p>
                  )}
                  {data.location && (
                    <p className="text-zinc-300 truncate">{data.location}</p>
                  )}
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col justify-between">
                <div className="flex-1 flex items-center justify-between gap-5">
                  <div className="min-w-0 flex-1 space-y-2">
                    <h2 className="font-mono text-[25px] font-bold tracking-tight text-[#60a5fa] truncate">
                      {data.website || "yourdomain.com"}
                    </h2>
                    <p className="font-mono text-[10.5px] tracking-[0.05em] uppercase leading-relaxed">
                      <span className="text-[#e0a36f]">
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

                  {/* Subtle framed QR code */}
                  <div className="relative p-2.5 shrink-0">
                    <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-white/30" />
                    <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-white/30" />
                    <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-white/30" />
                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-white/30" />
                    <div className="bg-white p-1.5 rounded-[3px]">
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

                <div className="border-t border-white/10 pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-300">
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
        </div>
      </div>
    );
  }
);

CodeEditorCard.displayName = "CodeEditorCard";
