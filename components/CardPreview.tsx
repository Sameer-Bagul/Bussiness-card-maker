import { forwardRef } from "react";
import {
  DEFAULT_CARD_STYLE,
  type CardData,
  type CardSide,
  type CardStyle,
  type TemplateId,
} from "@/lib/card";
import { CyberNeonCard } from "./templates/CyberNeonCard";
import { CodeEditorCard } from "./templates/CodeEditorCard";
import { ObsidianCard } from "./templates/ObsidianCard";
import { TerminalCard } from "./templates/TerminalCard";
import { GitCommitCard } from "./templates/GitCommitCard";
import { MinimalCard } from "./templates/MinimalCard";
import { VSCodeCard } from "./templates/VSCodeCard";

interface CardPreviewProps {
  template: TemplateId;
  data: CardData;
  side: CardSide;
  styleConfig?: CardStyle;
}

export const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(
  ({ template, data, side, styleConfig = DEFAULT_CARD_STYLE }, ref) => {
    switch (template) {
      case "cyber-neon":
        return (
          <CyberNeonCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      case "code-editor":
        return (
          <CodeEditorCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      case "obsidian":
        return (
          <ObsidianCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      case "terminal":
        return (
          <TerminalCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      case "git":
        return (
          <GitCommitCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      case "minimal":
        return (
          <MinimalCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      case "vscode":
        return (
          <VSCodeCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
      default:
        return (
          <CyberNeonCard
            ref={ref}
            data={data}
            side={side}
            styleConfig={styleConfig}
          />
        );
    }
  }
);

CardPreview.displayName = "CardPreview";
