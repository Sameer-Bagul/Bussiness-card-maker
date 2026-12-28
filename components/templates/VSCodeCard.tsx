import { forwardRef } from "react";
import { Files, Search, GitBranch, Package, Settings, User } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { CardLogo } from "../CardLogos";
import {
  DEFAULT_CARD_STYLE,
  getCardFileName,
  getRadiusClass,
  resolveQrValue,
  type CardData,
  type CardSide,
  type CardStyle,
} from "@/lib/card";

interface VSCodeCardProps {
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const VSCodeCard = forwardRef<HTMLDivElement, VSCodeCardProps>(
  ({ data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    const radiusClass = getRadiusClass(styleConfig.radius);
    const filename = getCardFileName(data.name);
    const entries = [
      { key: "name", value: data.name || "Your Name" },
      { key: "title", value: data.title || "Software Engineer" },
      { key: "email", value: data.email || "you@domain.com" },
      { key: "phone", value: data.phone || "+1 000 000 0000" },
      { key: "location", value: data.location || "City, Country" },
      { key: "website", value: data.website || "yourdomain.com" },
    ];

    return (
      <div
        ref={ref}
        className={`w-[520px] h-[300px] ${radiusClass} border border-white/10 bg-[#1e1e1e] overflow-hidden flex flex-col shadow-[0_24px_60px_rgba(0,0,0,0.55)]`}
      >
        {/* Title bar */}
        <div className="h-7 flex items-center justify-between px-3 bg-[#252526] border-b border-white/5 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="font-mono text-[10.5px] text-zinc-400">
            {side === "front" ? filename : "README.md"} — cardmaker
          </span>
          <div className="w-10" />
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Activity bar */}
          <div className="w-10 bg-[#252526] border-r border-white/5 flex flex-col items-center py-3 gap-3 text-zinc-500 shrink-0">
            <Files className="h-4 w-4 text-zinc-200" strokeWidth={1.5} />
            <Search className="h-4 w-4" strokeWidth={1.5} />
            <GitBranch className="h-4 w-4" strokeWidth={1.5} />
            <Package className="h-4 w-4 text-[#4fc1ff]" strokeWidth={1.5} />
            <div className="flex-1" />
            <User className="h-4 w-4" strokeWidth={1.5} />
            <Settings className="h-4 w-4" strokeWidth={1.5} />
          </div>

          {/* Editor area */}
          <div className="flex-1 flex flex-col min-w-0">
            <div className="h-7 bg-[#252526] border-b border-white/5 flex items-center shrink-0">
              <div className="h-full px-3 flex items-center bg-[#1e1e1e] border-t border-t-[#4fc1ff] border-r border-r-white/5 font-mono text-[10.5px] text-zinc-200">
                {side === "front" ? filename : "connect.md"}
              </div>
            </div>

            {side === "front" ? (
              <div className="flex-1 px-4 py-3 font-mono text-[11.5px] leading-[1.75] flex flex-col justify-center">
                <div className="grid grid-cols-[22px_1fr] gap-2.5">
                  <span className="text-right text-zinc-600 tabular-nums select-none">1</span>
                  <div>
                    <span className="text-[#c586c0]">const</span>{" "}
                    <span className="text-[#4fc1ff]">card</span>
                    <span className="text-zinc-300"> = {"{"}</span>
                  </div>
                </div>
                {entries.map((entry, idx) => (
                  <div key={entry.key} className="grid grid-cols-[22px_1fr] gap-2.5">
                    <span className="text-right text-zinc-600 tabular-nums select-none">
                      {idx + 2}
                    </span>
                    <div className="truncate">
                      <span className="text-[#9cdcfe]">&nbsp;&nbsp;{entry.key}</span>
                      <span className="text-zinc-300">: </span>
                      <span className="text-[#ce9178]">&quot;{entry.value}&quot;</span>
                      {idx < entries.length - 1 && <span className="text-zinc-300">,</span>}
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-[22px_1fr] gap-2.5">
                  <span className="text-right text-zinc-600 tabular-nums select-none">8</span>
                  <span className="text-zinc-300">{"};"}</span>
                </div>
              </div>
            ) : (
              <div className="flex-1 p-5 flex items-center justify-between gap-5">
                <div className="min-w-0 flex-1 space-y-2.5">
                  <CardLogo
                    logo={data.logo}
                    customUrl={data.customLogoUrl}
                    variant="cyan"
                    className="h-9 w-9"
                  />
                  <div className="font-mono text-[20px] font-semibold text-[#4fc1ff] truncate">
                    {data.website || "yourdomain.com"}
                  </div>
                  <div className="font-mono text-[10.5px] text-zinc-400 space-y-0.5">
                    {data.github && <p>github.com/{data.github}</p>}
                    {data.linkedin && <p>linkedin.com/{data.linkedin}</p>}
                  </div>
                </div>
                <div className="bg-white p-1.5 rounded-[3px] shrink-0">
                  <QRCodeSVG
                    value={resolveQrValue(data)}
                    size={84}
                    bgColor="#ffffff"
                    fgColor="#1e1e1e"
                    level="M"
                  />
                </div>
              </div>
            )}

            {/* Status bar */}
            <div className="h-5 px-3 bg-[#007acc] flex items-center justify-between font-mono text-[10px] text-white shrink-0">
              <span>main</span>
              <span>TypeScript · UTF-8</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

VSCodeCard.displayName = "VSCodeCard";
