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

        {/* Header Section */}
        <div className="text-center mb-6 relative z-10">
          {cardData.name && (
            <h2
              className="text-4xl font-bold mb-2 line-clamp-2 overflow-hidden"
              style={{
                color: '#fff',
                textShadow: '0 0 20px #4361ee, 0 0 40px #4361ee, 0 0 60px #4361ee, 0 0 80px #4361ee',
                fontSize: '32px'
              }}
            >
              {cardData.name}
            </h2>
          )}
          {cardData.title && (
            <p
              className="text-xl line-clamp-1 overflow-hidden"
              style={{
                color: '#4cc9f0',
                textShadow: '0 0 15px #4cc9f0, 0 0 30px #4cc9f0',
                fontSize: '18px'
              }}
            >
              {cardData.title}
            </p>
          )}
        </div>

        {/* Contact Section - Two Column Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
          {cardData.phone && (
            <div className="text-center">
              <p className="font-mono text-sm truncate" style={{ color: '#f72585', textShadow: '0 0 15px #f72585, 0 0 30px #f72585', fontSize: '14px' }}>
                📞 {cardData.phone}
              </p>
            </div>
          )}
          {cardData.email && (
            <div className="text-center">
              <p className="font-mono text-sm truncate" style={{ color: '#f72585', textShadow: '0 0 15px #f72585, 0 0 30px #f72585', fontSize: '14px' }}>
                ✉ {cardData.email}
              </p>
            </div>
          )}
          {cardData.link && (
            <div className="text-center col-span-2">
              <p className="font-mono text-sm truncate" style={{ color: '#4cc9f0', textShadow: '0 0 15px #4cc9f0, 0 0 30px #4cc9f0', fontSize: '14px' }}>
                🌐 {cardData.link}
              </p>
            </div>
          )}
        </div>

        {/* Footer Section */}
        {(cardData.linkedin || cardData.instagram) && (
          <div className="text-center relative z-10">
            <div className="flex items-center justify-center gap-4 text-sm" style={{ color: '#fff', fontSize: '14px' }}>
              {cardData.linkedin && <span className="truncate">{cardData.linkedin}</span>}
              {cardData.instagram && <span className="truncate">{cardData.instagram}</span>}
            </div>
          </div>
        )}

        {/* Refined neon grid background */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `
              linear-gradient(rgba(67, 97, 238, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(67, 97, 238, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
            boxShadow: 'inset 0 0 50px rgba(67, 97, 238, 0.1)'
          }}
        ></div>

        {/* Multiple glowing orbs with enhanced effects */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-35"
          style={{
            background: 'radial-gradient(circle, #f72585, #4361ee, transparent)',
            boxShadow: '0 0 100px rgba(247, 37, 133, 0.4), 0 0 200px rgba(67, 97, 238, 0.3)'
          }}
        ></div>
        <div
          className="absolute top-1/4 right-1/4 w-40 h-40 rounded-full blur-2xl opacity-25"
          style={{
            background: 'radial-gradient(circle, #4cc9f0, transparent)',
            boxShadow: '0 0 60px rgba(76, 201, 240, 0.5)'
          }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-32 h-32 rounded-full blur-xl opacity-20"
          style={{
            background: 'radial-gradient(circle, #f72585, transparent)',
            boxShadow: '0 0 40px rgba(247, 37, 133, 0.4)'
          }}
        ></div>
      </div>
    );
  }
);

NeonCard.displayName = "NeonCard";
