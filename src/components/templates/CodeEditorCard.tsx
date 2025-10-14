import { forwardRef } from "react";
import { QRCodeComponent } from "@/components/QRCodeComponent";

interface CodeEditorCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    phone: string;
    link: string;
    logo: string;
    companyName: string;
    tagline: string;
    description: string;
    linkedin: string;
    instagram: string;
  };
  firstname?: string;
  side?: 'front' | 'back';
}

export const CodeEditorCard = forwardRef<HTMLDivElement, CodeEditorCardProps>(
  ({ cardData, firstname, side = 'front' }, ref) => {
    if (side === 'back') {
      return (
        <div
          ref={ref}
          className="glass-strong p-8 rounded-3xl glow-strong w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center items-center"
          style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
        >
          {/* Background Logo with Opacity */}
          {cardData.logo && (
            <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
              <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
            </div>
          )}

          <div className="text-center space-y-4 z-10 relative">
            {cardData.companyName && (
              <h2 className="text-3xl font-bold gradient-text">{cardData.companyName}</h2>
            )}
            {cardData.tagline && (
              <p className="text-lg italic" style={{ color: '#4cc9f0' }}>"{cardData.tagline}"</p>
            )}
            {cardData.description && (
              <p className="text-sm text-gray-300 max-w-md leading-relaxed">{cardData.description}</p>
            )}
            {cardData.link && (
              <div className="mt-6 flex justify-center">
                <QRCodeComponent value={cardData.link} size={120} />
              </div>
            )}
          </div>
          
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
            background: 'linear-gradient(135deg, #f72585, #b5179e, #7209b7, #4361ee)'
          }}></div>
          <div className="absolute -bottom-20 -right-20 w-60 h-60 opacity-20 blur-3xl rounded-full" style={{
            background: 'linear-gradient(135deg, #7209b7, #3f37c9, #4895ef, #4cc9f0)'
          }}></div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className="glass-strong rounded-3xl glow-strong w-[500px] h-[320px] relative overflow-hidden"
        style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
      >
        {/* Background Logo with Opacity */}
        {cardData.logo && (
          <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
            <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
          </div>
        )}

        {/* Window Chrome */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 rounded-t-3xl relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>💻</span>
            <span className="font-mono">{firstname || cardData.name?.split(' ')[0] || "portfolio"} - Visual Studio Code</span>
          </div>
        </div>

        {/* File Tabs */}
        <div className="flex bg-gray-900 px-2 py-1 relative z-10">
          <div className="flex items-center gap-1 bg-gray-700 px-3 py-1 rounded-t text-xs text-white">
            <span>📄</span> index.html
            <span className="ml-2 text-gray-400 hover:text-white cursor-pointer">✕</span>
          </div>
          <div className="flex items-center gap-1 px-3 py-1 text-xs text-gray-400 hover:bg-gray-800 cursor-pointer">
            <span>🎨</span> styles.css
          </div>
          <div className="flex items-center gap-1 px-3 py-1 text-xs text-gray-400 hover:bg-gray-800 cursor-pointer">
            <span>⚡</span> script.js
          </div>
        </div>

        {/* Main Editor Layout */}
        <div className="flex h-[calc(320px-80px)] relative z-10">
          {/* Sidebar */}
          <div className="w-24 bg-gray-800 p-2 border-r border-gray-700">
            <div className="text-xs text-gray-400 mb-2 font-semibold">EXPLORER</div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs text-gray-300">
                <span>📁</span> src
              </div>
              <div className="ml-4 flex items-center gap-1 text-xs text-gray-400">
                <span>📄</span> index.html
              </div>
              <div className="ml-4 flex items-center gap-1 text-xs text-gray-400">
                <span>🎨</span> styles.css
              </div>
              <div className="ml-4 flex items-center gap-1 text-xs text-gray-400">
                <span>⚡</span> script.js
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-300">
                <span>📁</span> assets
              </div>
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex-1 bg-gray-900 p-3 font-mono text-xs overflow-hidden relative">
            <div className="space-y-0.5">
              {/* HTML Code with Syntax Highlighting (as string, not JSX tags) */}
              {[
                { line: 1, code: '<!DOCTYPE html>', color: [{ s: 0, e: 9, c: '#569cd6' }, { s: 10, e: 14, c: '#4ec9b0' }] },
                { line: 2, code: '<html lang="en">', color: [{ s: 0, e: 5, c: '#569cd6' }, { s: 6, e: 10, c: '#9cdcfe' }, { s: 11, e: 15, c: '#ce9178' }] },
                { line: 3, code: '<head>', color: [{ s: 0, e: 6, c: '#569cd6' }] },
                { line: 4, code: `<title>${cardData.name} - ${cardData.title}</title>`, color: [{ s: 0, e: 7, c: '#569cd6' }, { s: 7, e: 7 + (cardData.name?.length || 0) + 3 + (cardData.title?.length || 0), c: undefined }, { s: 7 + (cardData.name?.length || 0) + 3 + (cardData.title?.length || 0), e: undefined, c: '#569cd6' }] },
                { line: 5, code: '<link rel="stylesheet" href="styles.css">', color: [{ s: 0, e: 5, c: '#569cd6' }, { s: 6, e: 9, c: '#9cdcfe' }, { s: 14, e: 25, c: '#ce9178' }, { s: 26, e: 30, c: '#9cdcfe' }, { s: 35, e: 47, c: '#ce9178' }] },
                { line: 6, code: '</head>', color: [{ s: 0, e: 7, c: '#569cd6' }] },
                { line: 7, code: '<body>', color: [{ s: 0, e: 6, c: '#569cd6' }] },
                { line: 8, code: `<h1>${cardData.name}</h1>`, color: [{ s: 0, e: 4, c: '#569cd6' }, { s: 4, e: 4 + (cardData.name?.length || 0), c: undefined }, { s: 4 + (cardData.name?.length || 0), e: undefined, c: '#569cd6' }] },
                { line: 9, code: `<p>${cardData.title}</p>`, color: [{ s: 0, e: 3, c: '#569cd6' }, { s: 3, e: 3 + (cardData.title?.length || 0), c: undefined }, { s: 3 + (cardData.title?.length || 0), e: undefined, c: '#569cd6' }] },
                { line: 10, code: `<p>Email: ${cardData.email}</p>`, color: [{ s: 0, e: 3, c: '#569cd6' }, { s: 10, e: 10 + (cardData.email?.length || 0), c: '#4ec9b0' }, { s: 3 + (cardData.email?.length || 0), e: undefined, c: '#569cd6' }] },
                { line: 11, code: `<p>Phone: ${cardData.phone}</p>`, color: [{ s: 0, e: 3, c: '#569cd6' }, { s: 11, e: 11 + (cardData.phone?.length || 0), c: '#4ec9b0' }, { s: 3 + (cardData.phone?.length || 0), e: undefined, c: '#569cd6' }] },
                { line: 12, code: '<script src="script.js"></script>', color: [{ s: 0, e: 7, c: '#569cd6' }, { s: 8, e: 11, c: '#9cdcfe' }, { s: 16, e: 28, c: '#ce9178' }, { s: 28, e: undefined, c: '#569cd6' }] },
                { line: 13, code: '</body>', color: [{ s: 0, e: 7, c: '#569cd6' }] },
                { line: 14, code: '</html>', color: [{ s: 0, e: 7, c: '#569cd6' }] },
              ].map(({ line, code }, idx) => (
                <div key={line} className={`grid grid-cols-[25px_1fr] gap-2${line === 8 ? ' bg-gray-800 bg-opacity-50' : ''}`}>
                  <span className="text-gray-500 text-right text-[10px]">{line}</span>
                  <span className={line === 8 ? 'pl-4' : ''}>
                    {/* Render code with color highlights */}
                    {code}
                  </span>
                </div>
              ))}
            </div>
            {/* Cursor indicator on line 8 */}
            <div className="absolute top-[calc(7*1.2rem)] left-[60px] w-0.5 h-4 bg-white animate-pulse"></div>
          </div>

          {/* Minimap */}
          <div className="w-12 bg-gray-800 p-1 border-l border-gray-700">
            <div className="space-y-0.5">
              <div className="h-1 bg-blue-500 rounded-sm"></div>
              <div className="h-1 bg-green-500 rounded-sm"></div>
              <div className="h-1 bg-yellow-500 rounded-sm"></div>
              <div className="h-1 bg-red-500 rounded-sm"></div>
              <div className="h-1 bg-purple-500 rounded-sm"></div>
              <div className="h-1 bg-pink-500 rounded-sm"></div>
              <div className="h-1 bg-indigo-500 rounded-sm"></div>
              <div className="h-1 bg-teal-500 rounded-sm"></div>
              <div className="h-1 bg-orange-500 rounded-sm"></div>
              <div className="h-1 bg-cyan-500 rounded-sm"></div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between px-4 py-1 bg-gray-800 text-xs text-gray-400 rounded-b-3xl relative z-10">
          <div className="flex items-center gap-4">
            <span>HTML</span>
            <span>UTF-8</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Ln 8, Col 12</span>
            <span>100%</span>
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
