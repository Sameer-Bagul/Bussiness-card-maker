"use client";

import { useState } from "react";
import { CardPreview } from "./CardPreview";
import {
  SAMPLE_CARD_DATA,
  TEMPLATE_OPTIONS,
  type CardSide,
  type TemplateId,
} from "@/lib/card";

export function LandingShowcase() {
  const [template, setTemplate] = useState<TemplateId>("cyber-neon");
  const [side, setSide] = useState<CardSide>("front");

  return (
    <div className="rounded-2xl border border-white/8 bg-surface p-6 sm:p-8 proof-grid flex flex-col items-center gap-6">
      {/* Front / Back toggle */}
      <div className="flex items-center gap-1 rounded-md border border-white/10 bg-bg p-0.5">
        {(["front", "back"] as CardSide[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSide(s)}
            className={`px-3 py-1 rounded text-xs font-medium capitalize transition-colors cursor-pointer ${
              side === s
                ? "bg-zinc-100 text-zinc-950"
                : "text-fg-secondary hover:text-fg"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Live card */}
      <div className="w-full overflow-x-auto flex justify-center py-2">
        <div className="scale-[0.66] sm:scale-[0.82] lg:scale-[0.9] origin-center -my-10 sm:-my-6 lg:-my-3 transition-all duration-300">
          <CardPreview template={template} data={SAMPLE_CARD_DATA} side={side} />
        </div>
      </div>

      {/* Theme pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        {TEMPLATE_OPTIONS.map((option) => {
          const isActive = option.id === template;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setTemplate(option.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                isActive
                  ? "bg-zinc-100 text-zinc-950"
                  : "bg-surface-raised text-fg-secondary border border-white/8 hover:text-fg hover:border-white/15"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full bg-gradient-to-r ${option.swatch}`}
              />
              {option.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
