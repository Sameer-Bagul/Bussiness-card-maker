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
        className="glass-strong p-8 rounded-3xl glow-strong w-[500px] h-[320px] relative overflow-hidden"
        style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
      >
        {/* Background Logo with Opacity */}
        {cardData.logo && (
          <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
            <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
          </div>
        )}

        {/* Code editor header */}
        <div className="flex items-center gap-2 mb-6 relative z-10">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-sm text-gray-400 font-mono">
            {firstname || cardData.name?.split(' ')[0] || "contact"}.json
          </span>
        </div>

        {/* Logo */}
        {cardData.logo && (
          <div className="flex justify-center mb-4 relative z-10">
            <img src={cardData.logo} alt="Logo" className="h-12 w-12 object-contain" />
          </div>
        )}

        {/* Code content */}
        <div className="font-mono text-xs space-y-1 relative z-10">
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
              '{',
              ...codeData.slice(0, -1).map(item => `  "${item.key}": "${item.value}",`),
              `  "${codeData[codeData.length - 1].key}": "${codeData[codeData.length - 1].value}"`,
              '}'
            ];
            return codeLines.map((line, index) => (
              <div key={index} className="grid grid-cols-[30px_1fr]">
                <span className="text-gray-500 text-right text-[10px]">{index + 1}</span>
                {index === 0 || index === codeLines.length - 1 ? (
                  <span className="text-gray-400">{line}</span>
                ) : (
                  <span className="truncate">
                    <span style={{ color: '#f72585' }}>"{codeData[index - 1].key}"</span>
                    <span className="text-white">: </span>
                    <span style={{ color: '#4cc9f0' }}>"{codeData[index - 1].value}"</span>
                    {index < codeLines.length - 1 && <span className="text-white">,</span>}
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
