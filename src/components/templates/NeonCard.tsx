import { forwardRef } from "react";

interface NeonCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
}

export const NeonCard = forwardRef<HTMLDivElement, NeonCardProps>(
  ({ cardData }, ref) => {
    return (
      <div
        ref={ref}
        className="p-8 rounded-3xl w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center"
        style={{ 
          backgroundColor: '#0a0a15',
          boxShadow: '0 0 60px rgba(67, 97, 238, 0.4), 0 0 100px rgba(247, 37, 133, 0.3)'
        }}
      >
        <div className="space-y-6 relative z-10">
          <div className="text-center">
            <h2
              className="text-5xl font-bold mb-3 line-clamp-2 overflow-hidden"
              style={{
                color: '#fff',
                textShadow: '0 0 20px #4361ee, 0 0 40px #4361ee, 0 0 60px #4361ee'
              }}
            >
              {cardData.name || "@fr0gger_"}
            </h2>
            <p
              className="text-2xl line-clamp-1 overflow-hidden"
              style={{
                color: '#4cc9f0',
                textShadow: '0 0 10px #4cc9f0'
              }}
            >
              {cardData.title || "Malware Therapist"}
            </p>
          </div>

          <div className="space-y-2 text-center font-mono">
            <p className="truncate" style={{ color: '#f72585', textShadow: '0 0 10px #f72585' }}>
              {cardData.email || "my@email.com"}
            </p>
            <p className="truncate" style={{ color: '#4cc9f0', textShadow: '0 0 10px #4cc9f0' }}>
              {cardData.link || "securitybreak.io"}
            </p>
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
