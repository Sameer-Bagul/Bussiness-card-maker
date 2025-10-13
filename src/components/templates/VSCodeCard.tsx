import { forwardRef } from "react";
import { Files, Search, GitBranch, Package, Settings, User } from "lucide-react";

interface VSCodeCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
  firstname?: string;
}

export const VSCodeCard = forwardRef<HTMLDivElement, VSCodeCardProps>(
  ({ cardData, firstname }, ref) => {
    return (
      <div
        ref={ref}
        className="w-[500px] h-[320px] relative overflow-hidden rounded-lg"
        style={{ backgroundColor: '#1e1e1e' }}
      >
        {/* Top bar */}
        <div className="h-9 flex items-center justify-between px-3" style={{ backgroundColor: '#323233' }}>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs text-gray-400 font-mono">{firstname || "firstname"}.json</span>
          <div className="w-16"></div>
        </div>

        <div className="flex h-[calc(100%-36px)]">
          {/* Activity Bar */}
          <div className="w-12 flex flex-col items-center py-3 gap-4" style={{ backgroundColor: '#333333' }}>
            <Files className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            <Search className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            <GitBranch className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            <Package className="w-5 h-5" style={{ color: '#4cc9f0' }} />
            <div className="flex-1"></div>
            <User className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            <Settings className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          </div>

          {/* Main Editor Area */}
          <div className="flex-1 p-6">
            {/* File tabs */}
            <div className="flex items-center mb-4 border-b border-gray-700 pb-1">
              <span className="text-xs text-gray-300 font-mono px-3 py-1" style={{ backgroundColor: '#1e1e1e' }}>
                {firstname || "firstname"}.json
              </span>
            </div>

            {/* Code content */}
            <div className="font-mono text-xs space-y-1.5">
              {(() => {
                const codeData = [
                  { key: 'name', value: cardData.name || "@fr0gger_" },
                  { key: 'title', value: cardData.title || "Malware Therapist" },
                  { key: 'email', value: cardData.email || "my@email.com" },
                  { key: 'link', value: cardData.link || "securitybreak.io" }
                ];
                const codeLines = [
                  'const card = {',
                  ...codeData.slice(0, 3).map(item => `  ${item.key}: "${item.value}",`),
                  `  ${codeData[3].key}: "${codeData[3].value}"`,
                  '}'
                ];
                return codeLines.map((line, index) => (
                  <div key={index} className="grid grid-cols-[40px_1fr]">
                    <span className="text-gray-600 text-right select-none">{index + 1}</span>
                    {index === 0 ? (
                      <span>
                        <span style={{ color: '#c586c0' }}>const </span>
                        <span style={{ color: '#4fc1ff' }}>card</span>
                        <span className="text-white"> = {"{"}</span>
                      </span>
                    ) : index === 5 ? (
                      <span className="text-white">{line}</span>
                    ) : (
                      <span>
                        <span style={{ color: '#9cdcfe' }}>{codeData[index - 1].key}</span>
                        <span className="text-white">: </span>
                        <span style={{ color: '#ce9178' }}>"{codeData[index - 1].value}"</span>
                        {index < 4 && <span className="text-white">,</span>}
                      </span>
                    )}
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

VSCodeCard.displayName = "VSCodeCard";
