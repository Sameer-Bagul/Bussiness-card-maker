import { forwardRef } from "react";

interface CodeEditorCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
}

export const CodeEditorCard = forwardRef<HTMLDivElement, CodeEditorCardProps>(
  ({ cardData }, ref) => {
    return (
      <div
        ref={ref}
        className="glass-strong p-8 rounded-3xl glow-strong w-full max-w-[500px] h-[320px] relative overflow-hidden"
        style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
      >
        {/* Code editor header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-sm text-gray-400 font-mono">
            Business Card.json
          </span>
        </div>

        {/* Code content */}
        <div className="font-mono text-sm space-y-2">
          <div className="flex">
            <span className="text-gray-500 mr-4">1</span>
            <span className="text-gray-400">{"{"}</span>
          </div>
          
          <div className="flex ml-8">
            <span className="text-gray-500 mr-4">2</span>
            <span style={{ color: '#f72585' }}>"name"</span>
            <span className="text-white">: </span>
            <span style={{ color: '#4cc9f0' }}>"{cardData.name || "@fr0gger_"}"</span>
          </div>

          <div className="flex ml-8">
            <span className="text-gray-500 mr-4">3</span>
            <span style={{ color: '#f72585' }}>"title"</span>
            <span className="text-white">: </span>
            <span style={{ color: '#4cc9f0' }}>"{cardData.title || "Malware Therapist"}"</span>
          </div>

          <div className="flex ml-8">
            <span className="text-gray-500 mr-4">4</span>
            <span style={{ color: '#f72585' }}>"email"</span>
            <span className="text-white">: </span>
            <span style={{ color: '#4cc9f0' }}>{cardData.email || "my@email.com"}</span>
          </div>

          <div className="flex ml-8">
            <span className="text-gray-500 mr-4">5</span>
            <span style={{ color: '#f72585' }}>"link"</span>
            <span className="text-white">: </span>
            <span style={{ color: '#4cc9f0' }}>{cardData.link || "securitybreak.io"}</span>
          </div>

          <div className="flex">
            <span className="text-gray-500 mr-4">6</span>
            <span className="text-gray-400">{"}"}</span>
          </div>
        </div>

        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          background: 'linear-gradient(135deg, #f72585, #b5179e, #7209b7, #4361ee)'
        }}></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 opacity-20 blur-3xl rounded-full" style={{
          background: 'linear-gradient(135deg, #7209b7, #3f37c9, #4895ef, #4cc9f0)'
        }}></div>
        <div className="absolute -top-20 -left-20 w-60 h-60 opacity-20 blur-3xl rounded-full" style={{
          background: 'linear-gradient(135deg, #f72585, #b5179e, #7209b7, #4361ee)'
        }}></div>
      </div>
    );
  }
);

CodeEditorCard.displayName = "CodeEditorCard";
