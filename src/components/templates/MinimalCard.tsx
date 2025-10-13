import { forwardRef } from "react";
import { Mail, Link as LinkIcon } from "lucide-react";

interface MinimalCardProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
}

export const MinimalCard = forwardRef<HTMLDivElement, MinimalCardProps>(
  ({ cardData }, ref) => {
    return (
      <div
        ref={ref}
        className="glass-strong p-8 rounded-3xl w-[500px] h-[320px] relative overflow-hidden flex flex-col justify-center"
        style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)' }}
      >
        <div className="space-y-6 text-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2 line-clamp-2 overflow-hidden">
              {cardData.name || "@fr0gger_"}
            </h2>
            <p className="text-xl text-gray-300 line-clamp-1 overflow-hidden">
              {cardData.title || "Malware Therapist"}
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <div className="flex items-center justify-center gap-3 text-gray-300">
              <Mail className="w-5 h-5" style={{ color: '#4cc9f0' }} />
              <span className="font-mono text-sm truncate">
                {cardData.email || "my@email.com"}
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-300">
              <LinkIcon className="w-5 h-5" style={{ color: '#f72585' }} />
              <span className="font-mono text-sm truncate">
                {cardData.link || "securitybreak.io"}
              </span>
            </div>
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
