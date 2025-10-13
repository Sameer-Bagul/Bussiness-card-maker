import { forwardRef } from "react";

interface CodeEditorCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
  firstname?: string;
}

export const CodeEditorCard = forwardRef<HTMLDivElement, CodeEditorCardProps>(
  ({ cardData, firstname }, ref) => {
    return (
      <div
        ref={ref}
        className="glass-strong p-8 rounded-3xl glow-strong w-[500px] h-[320px] relative overflow-hidden"
        style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
      >
        {/* Code editor header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-sm text-gray-400 font-mono">
            {firstname || "firstname"}.json
          </span>
        </div>

        {/* Code content */}
        <div className="font-mono text-sm space-y-2">
          {(() => {
            const codeData = [
              { key: 'name', value: cardData.name || "@fr0gger_" },
              { key: 'title', value: cardData.title || "Malware Therapist" },
              { key: 'email', value: cardData.email || "my@email.com" },
              { key: 'link', value: cardData.link || "securitybreak.io" }
            ];
            const codeLines = [
              '{',
              ...codeData.slice(0, 3).map(item => `  "${item.key}": "${item.value}",`),
              `  "${codeData[3].key}": "${codeData[3].value}"`,
              '}'
            ];
            return codeLines.map((line, index) => (
              <div key={index} className="grid grid-cols-[40px_1fr]">
                <span className="text-gray-500 text-right">{index + 1}</span>
                {index === 0 || index === 5 ? (
                  <span className="text-gray-400">{line}</span>
                ) : (
                  <span>
                    <span style={{ color: '#f72585' }}>"{codeData[index - 1].key}"</span>
                    <span className="text-white">: </span>
                    <span style={{ color: '#4cc9f0' }}>"{codeData[index - 1].value}"</span>
                    {index < 4 && <span className="text-white">,</span>}
                  </span>
                )}
              </div>
            ));
          })()}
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
