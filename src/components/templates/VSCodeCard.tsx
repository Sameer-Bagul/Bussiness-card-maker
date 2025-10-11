import { forwardRef } from "react";
import { Files, Search, GitBranch, Package, Settings, User } from "lucide-react";

interface VSCodeCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
}

export const VSCodeCard = forwardRef<HTMLDivElement, VSCodeCardProps>(
  ({ cardData }, ref) => {
    return (
      <div
        ref={ref}
        className="w-full max-w-[500px] h-[320px] relative overflow-hidden rounded-lg"
        style={{ backgroundColor: '#1e1e1e' }}
      >
        {/* Top bar */}
        <div className="h-9 flex items-center justify-between px-3" style={{ backgroundColor: '#323233' }}>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs text-gray-400 font-mono">contact-card.tsx</span>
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
                contact-card.tsx
              </span>
            </div>

            {/* Code content */}
            <div className="font-mono text-xs space-y-1.5">
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">1</span>
                <span style={{ color: '#c586c0' }}>interface </span>
                <span style={{ color: '#4ec9b0' }}>ContactCard </span>
                <span className="text-gray-400">{"{"}</span>
              </div>
              
              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">2</span>
                <span style={{ color: '#9cdcfe' }}>name</span>
                <span className="text-white">: </span>
                <span style={{ color: '#4ec9b0' }}>string</span>
                <span className="text-white">;</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">3</span>
                <span style={{ color: '#9cdcfe' }}>title</span>
                <span className="text-white">: </span>
                <span style={{ color: '#4ec9b0' }}>string</span>
                <span className="text-white">;</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">4</span>
                <span style={{ color: '#9cdcfe' }}>email</span>
                <span className="text-white">: </span>
                <span style={{ color: '#4ec9b0' }}>string</span>
                <span className="text-white">;</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">5</span>
                <span style={{ color: '#9cdcfe' }}>link</span>
                <span className="text-white">: </span>
                <span style={{ color: '#4ec9b0' }}>string</span>
                <span className="text-white">;</span>
              </div>

              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">6</span>
                <span className="text-gray-400">{"}"}</span>
              </div>

              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">7</span>
              </div>

              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">8</span>
                <span style={{ color: '#c586c0' }}>const </span>
                <span style={{ color: '#4fc1ff' }}>card</span>
                <span className="text-white">: </span>
                <span style={{ color: '#4ec9b0' }}>ContactCard </span>
                <span className="text-white">= {"{"}</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">9</span>
                <span style={{ color: '#9cdcfe' }}>name</span>
                <span className="text-white">: </span>
                <span style={{ color: '#ce9178' }}>"{cardData.name || "@fr0gger_"}"</span>
                <span className="text-white">,</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">10</span>
                <span style={{ color: '#9cdcfe' }}>title</span>
                <span className="text-white">: </span>
                <span style={{ color: '#ce9178' }}>"{cardData.title || "Malware Therapist"}"</span>
                <span className="text-white">,</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">11</span>
                <span style={{ color: '#9cdcfe' }}>email</span>
                <span className="text-white">: </span>
                <span style={{ color: '#ce9178' }}>"{cardData.email || "my@email.com"}"</span>
                <span className="text-white">,</span>
              </div>

              <div className="flex ml-8">
                <span className="text-gray-600 mr-4 select-none">12</span>
                <span style={{ color: '#9cdcfe' }}>link</span>
                <span className="text-white">: </span>
                <span style={{ color: '#ce9178' }}>"{cardData.link || "securitybreak.io"}"</span>
              </div>

              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">13</span>
                <span className="text-white">{"}"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

VSCodeCard.displayName = "VSCodeCard";
