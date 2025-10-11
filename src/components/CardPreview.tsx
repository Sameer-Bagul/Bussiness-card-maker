import { forwardRef } from "react";

interface CardPreviewProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
}

export const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(
  ({ cardData }, ref) => {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <div
          ref={ref}
          className="glass-strong p-8 rounded-3xl glow-strong w-[500px] h-[320px] relative overflow-hidden"
        >
          {/* Code editor header */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-sm text-muted-foreground font-mono">
              Business Card.json
            </span>
          </div>

          {/* Code content */}
          <div className="font-mono text-sm space-y-2">
            <div className="flex">
              <span className="text-muted-foreground mr-4">1</span>
              <span className="text-muted-foreground">{"{"}</span>
            </div>
            
            <div className="flex ml-8">
              <span className="text-muted-foreground mr-4">2</span>
              <span className="text-rose">"name"</span>
              <span className="text-foreground">: </span>
              <span className="text-vivid-sky-blue">"{cardData.name || "@fr0gger_"}"</span>
            </div>

            <div className="flex ml-8">
              <span className="text-muted-foreground mr-4">3</span>
              <span className="text-rose">"title"</span>
              <span className="text-foreground">: </span>
              <span className="text-vivid-sky-blue">"{cardData.title || "Malware Therapist"}"</span>
            </div>

            <div className="flex ml-8">
              <span className="text-muted-foreground mr-4">4</span>
              <span className="text-rose">"email"</span>
              <span className="text-foreground">: </span>
              <span className="text-vivid-sky-blue">{cardData.email || "my@email.com"}</span>
            </div>

            <div className="flex ml-8">
              <span className="text-muted-foreground mr-4">5</span>
              <span className="text-rose">"link"</span>
              <span className="text-foreground">: </span>
              <span className="text-vivid-sky-blue">{cardData.link || "securitybreak.io"}</span>
            </div>

            <div className="flex">
              <span className="text-muted-foreground mr-4">6</span>
              <span className="text-muted-foreground">{"}"}</span>
            </div>
          </div>

          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 gradient-primary opacity-5 pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-60 h-60 gradient-secondary opacity-20 blur-3xl rounded-full"></div>
          <div className="absolute -top-20 -left-20 w-60 h-60 gradient-primary opacity-20 blur-3xl rounded-full"></div>
        </div>
      </div>
    );
  }
);

CardPreview.displayName = "CardPreview";
