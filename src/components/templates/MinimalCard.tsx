import { forwardRef } from "react";
import { Mail, Link as LinkIcon } from "lucide-react";

interface MinimalCardProps {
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
  side?: 'front' | 'back';
}

export const MinimalCard = forwardRef<HTMLDivElement, MinimalCardProps>(
  ({ cardData, side = 'front' }, ref) => {
    if (side === 'back') {
      return (
        <div
          ref={ref}
          className="glass-strong p-8 rounded-3xl w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center items-center"
          style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
        >
          <div className="text-center space-y-4 z-10">
            <h2 className="text-3xl font-bold text-white">{cardData.companyName}</h2>
            {cardData.tagline && (
              <p className="text-lg italic" style={{ color: '#4cc9f0' }}>"{cardData.tagline}"</p>
            )}
            {cardData.description && (
              <p className="text-sm text-gray-300 max-w-md px-4">{cardData.description}</p>
            )}
            <div className="mt-6 p-4 bg-white rounded-xl">
              <div className="w-32 h-32 mx-auto flex items-center justify-center">
                <div className="text-xs text-center font-mono text-gray-700">QR Code<br/>{cardData.link}</div>
              </div>
            </div>
          </div>
          
          <div className="absolute inset-0 rounded-3xl p-[2px]" style={{
            background: 'linear-gradient(135deg, #f72585, #4361ee, #4cc9f0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}></div>
          <div className="absolute -bottom-20 -right-20 w-60 h-60 opacity-10 blur-3xl rounded-full" style={{
            background: 'linear-gradient(135deg, #4361ee, #4cc9f0)'
          }}></div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className="glass-strong p-8 rounded-3xl w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center"
        style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
      >
        {cardData.logo && (
          <div className="flex justify-center mb-4">
            <img src={cardData.logo} alt="Logo" className="h-16 w-16 object-contain" />
          </div>
        )}
        
        <div className="space-y-4 text-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 line-clamp-2 overflow-hidden">
              {cardData.name}
            </h2>
            <p className="text-lg text-gray-300 line-clamp-1 overflow-hidden">
              {cardData.title}
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <Mail className="w-4 h-4" style={{ color: '#4cc9f0' }} />
              <span className="font-mono text-xs truncate">
                {cardData.email}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <span className="text-sm" style={{ color: '#f72585' }}>📞</span>
              <span className="font-mono text-xs truncate">
                {cardData.phone}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <LinkIcon className="w-4 h-4" style={{ color: '#f72585' }} />
              <span className="font-mono text-xs truncate">
                {cardData.link}
              </span>
            </div>
            {(cardData.linkedin || cardData.instagram) && (
              <div className="flex items-center justify-center gap-4 pt-2 text-xs text-gray-400">
                {cardData.linkedin && <span className="truncate">{cardData.linkedin}</span>}
                {cardData.instagram && <span className="truncate">{cardData.instagram}</span>}
              </div>
            )}
          </div>
        </div>

        {/* Gradient border effect */}
        <div className="absolute inset-0 rounded-3xl p-[2px]" style={{
          background: 'linear-gradient(135deg, #f72585, #4361ee, #4cc9f0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}></div>

        <div className="absolute -bottom-20 -right-20 w-60 h-60 opacity-10 blur-3xl rounded-full" style={{
          background: 'linear-gradient(135deg, #4361ee, #4cc9f0)'
        }}></div>
      </div>
    );
  }
);

MinimalCard.displayName = "MinimalCard";
