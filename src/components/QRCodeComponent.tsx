import { QRCodeSVG } from 'qrcode.react';

interface QRCodeComponentProps {
  value: string;
  size?: number;
  className?: string;
}

export const QRCodeComponent = ({ value, size = 128, className = "" }: QRCodeComponentProps) => {
  if (!value) {
    return (
      <div 
        className={`flex items-center justify-center bg-white rounded-xl ${className}`}
        style={{ width: size, height: size }}
      >
        <div className="text-xs text-center font-mono text-gray-400 p-4">
          No URL provided
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl p-3 ${className}`}>
      <QRCodeSVG
        value={value}
        size={size}
        level="H"
        includeMargin={false}
        className="w-full h-full"
      />
    </div>
  );
};
