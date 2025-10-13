import { forwardRef } from "react";
import { QRCodeComponent } from "@/components/QRCodeComponent";

interface NeonCardProps {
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

export const NeonCard = forwardRef<HTMLDivElement, NeonCardProps>(
  ({ cardData, side = 'front' }, ref) => {
    if (side === 'back') {
      return (
        <div
          ref={ref}
          className="p-8 rounded-3xl w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center items-center"
          style={{ 
            backgroundColor: '#0a0a15',
            boxShadow: '0 0 60px rgba(67, 97, 238, 0.4), 0 0 100px rgba(247, 37, 133, 0.3)'
          }}
        >
          {/* Background Logo with Opacity */}
          {cardData.logo && (
            <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
              <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
            </div>
          )}

          <div className="text-center space-y-4 z-10 relative">
            {cardData.companyName && (
              <h2 
                className="text-3xl font-bold"
                style={{
                  color: '#fff',
                  textShadow: '0 0 20px #4361ee, 0 0 40px #4361ee'
                }}
              >
                {cardData.companyName}
              </h2>
            )}
            {cardData.tagline && (
              <p className="text-lg italic" style={{ color: '#4cc9f0', textShadow: '0 0 10px #4cc9f0' }}>
                "{cardData.tagline}"
              </p>
            )}
            {cardData.description && (
              <p className="text-sm max-w-md px-4 leading-relaxed" style={{ color: '#f72585', textShadow: '0 0 5px #f72585' }}>
                {cardData.description}
              </p>
            )}
            {cardData.link && (
              <div className="mt-6 flex justify-center">
                <QRCodeComponent value={cardData.link} size={120} />
              </div>
            )}
          </div>
          
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(#4361ee 1px, transparent 1px),
                linear-gradient(90deg, #4361ee 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          ></div>
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-30"
            style={{
              background: 'radial-gradient(circle, #f72585, #4361ee, transparent)'
            }}
          ></div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className="p-8 rounded-3xl w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center"
        style={{ 
          backgroundColor: '#0a0a15',
          boxShadow: '0 0 60px rgba(67, 97, 238, 0.4), 0 0 100px rgba(247, 37, 133, 0.3)'
        }}
      >
        {/* Background Logo with Opacity */}
        {cardData.logo && (
          <div className="absolute inset-0 flex items-center justify-center opacity-5 z-0">
            <img src={cardData.logo} alt="Background Logo" className="w-64 h-64 object-contain" />
          </div>
        )}

        {cardData.logo && (
          <div className="flex justify-center mb-4 z-10 relative">
            <img src={cardData.logo} alt="Logo" className="h-16 w-16 object-contain" />
          </div>
        )}
        
        <div className="space-y-4 relative z-10">
          {cardData.name && (
            <div className="text-center">
              <h2
                className="text-4xl font-bold mb-2 line-clamp-2 overflow-hidden"
                style={{
                  color: '#fff',
                  textShadow: '0 0 20px #4361ee, 0 0 40px #4361ee, 0 0 60px #4361ee'
                }}
              >
                {cardData.name}
              </h2>
              {cardData.title && (
                <p
                  className="text-xl line-clamp-1 overflow-hidden"
                  style={{
                    color: '#4cc9f0',
                    textShadow: '0 0 10px #4cc9f0'
                  }}
                >
                  {cardData.title}
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5 text-center font-mono text-sm">
            {cardData.phone && (
              <p className="truncate" style={{ color: '#f72585', textShadow: '0 0 10px #f72585' }}>
                📞 {cardData.phone}
              </p>
            )}
            {cardData.email && (
              <p className="truncate" style={{ color: '#f72585', textShadow: '0 0 10px #f72585' }}>
                ✉ {cardData.email}
              </p>
            )}
            {cardData.link && (
              <p className="truncate" style={{ color: '#4cc9f0', textShadow: '0 0 10px #4cc9f0' }}>
                🌐 {cardData.link}
              </p>
            )}
            {(cardData.linkedin || cardData.instagram) && (
              <div className="flex items-center justify-center gap-4 pt-2 text-xs">
                {cardData.linkedin && <span className="truncate" style={{ color: '#fff' }}>{cardData.linkedin}</span>}
                {cardData.instagram && <span className="truncate" style={{ color: '#fff' }}>{cardData.instagram}</span>}
              </div>
            )}
          </div>
        </div>

        {/* Neon grid background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(#4361ee 1px, transparent 1px),
              linear-gradient(90deg, #4361ee 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        ></div>

        {/* Glowing orbs */}
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, #f72585, #4361ee, transparent)'
          }}
        ></div>
      </div>
    );
  }
);

NeonCard.displayName = "NeonCard";
