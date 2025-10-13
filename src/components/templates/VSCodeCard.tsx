import { forwardRef } from "react";
import { Files, Search, GitBranch, Package, Settings, User } from "lucide-react";
import { QRCodeComponent } from "@/components/QRCodeComponent";

interface VSCodeCardProps {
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

export const VSCodeCard = forwardRef<HTMLDivElement, VSCodeCardProps>(
  ({ cardData, firstname, side = 'front' }, ref) => {
    if (side === 'back') {
      return (
        <div
          ref={ref}
          className="w-[500px] h-[320px] relative overflow-hidden rounded-lg flex flex-col justify-center items-center"
          style={{ backgroundColor: '#1e1e1e' }}
        >
          {/* Background Logo with Opacity */}
          {cardData.logo && (
            <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
              <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
            </div>
          )}

          <div className="text-center space-y-4 z-10 px-8 relative">
            {cardData.companyName && (
              <h2 className="text-3xl font-bold text-white">{cardData.companyName}</h2>
            )}
            {cardData.tagline && (
              <p className="text-lg italic" style={{ color: '#4cc9f0' }}>"{cardData.tagline}"</p>
            )}
            {cardData.description && (
              <p className="text-sm text-gray-400 max-w-md leading-relaxed">{cardData.description}</p>
            )}
            {cardData.link && (
              <div className="mt-6 flex justify-center">
                <QRCodeComponent value={cardData.link} size={120} />
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className="w-[500px] h-[320px] relative overflow-hidden rounded-lg"
        style={{ backgroundColor: '#1e1e1e' }}
      >
        {/* Background Logo with Opacity */}
        {cardData.logo && (
          <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
            <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
          </div>
        )}

        {/* Top bar */}
        <div className="h-9 flex items-center justify-between px-3 relative z-10" style={{ backgroundColor: '#323233' }}>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs text-gray-400 font-mono">{firstname || "firstname"}.json</span>
          <div className="w-16"></div>
        </div>

        <div className="flex h-[calc(100%-36px)] relative z-10">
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

            {/* Logo */}
            {cardData.logo && (
              <div className="flex justify-start mb-3">
                <img src={cardData.logo} alt="Logo" className="h-10 w-10 object-contain" />
              </div>
            )}

            {/* Code content */}
            <div className="font-mono text-[10px] space-y-0.5">
              {(() => {
                const codeData = [
                  { key: 'name', value: cardData.name },
                  { key: 'title', value: cardData.title },
                  { key: 'phone', value: cardData.phone },
                  { key: 'email', value: cardData.email },
                  { key: 'website', value: cardData.link },
                  ...(cardData.linkedin ? [{ key: 'linkedin', value: cardData.linkedin }] : []),
                  ...(cardData.instagram ? [{ key: 'instagram', value: cardData.instagram }] : []),
                ];
                const codeLines = [
                  'const card = {',
                  ...codeData.slice(0, -1).map(item => `  ${item.key}: "${item.value}",`),
                  `  ${codeData[codeData.length - 1].key}: "${codeData[codeData.length - 1].value}"`,
                  '}'
                ];
                return codeLines.map((line, index) => (
                  <div key={index} className="grid grid-cols-[30px_1fr]">
                    <span className="text-gray-600 text-right select-none">{index + 1}</span>
                    {index === 0 ? (
                      <span>
                        <span style={{ color: '#c586c0' }}>const </span>
                        <span style={{ color: '#4fc1ff' }}>card</span>
                        <span className="text-white"> = {"{"}</span>
                      </span>
                    ) : index === codeLines.length - 1 ? (
                      <span className="text-white">{line}</span>
                    ) : (
                      <span className="truncate">
                        <span style={{ color: '#9cdcfe' }}>{codeData[index - 1].key}</span>
                        <span className="text-white">: </span>
                        <span style={{ color: '#ce9178' }}>"{codeData[index - 1].value}"</span>
                        {index < codeLines.length - 1 && <span className="text-white">,</span>}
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
