import { forwardRef } from "react";
import { Files, Search, GitBranch, Play, Package, User, Settings, X, FileText, Code, Hash, Database } from "lucide-react";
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
          <span className="text-xs text-gray-400 font-mono">BusinessCard.tsx</span>
          <div className="w-16"></div>
        </div>

        <div className="flex h-[calc(100%-36px)] relative z-10">
          {/* Activity Bar */}
          <div className="w-12 flex flex-col items-center py-3 gap-2" style={{ backgroundColor: '#333333' }}>
            <Files className="w-5 h-5" style={{ color: '#cccccc' }} />
            <Search className="w-5 h-5" style={{ color: '#cccccc' }} />
            <GitBranch className="w-5 h-5" style={{ color: '#cccccc' }} />
            <Play className="w-5 h-5" style={{ color: '#cccccc' }} />
            <Package className="w-5 h-5" style={{ color: '#3794ff' }} />
            <div className="flex-1"></div>
            <User className="w-5 h-5" style={{ color: '#cccccc' }} />
            <Settings className="w-5 h-5" style={{ color: '#cccccc' }} />
          </div>

          {/* Sidebar */}
          <div className="w-64" style={{ backgroundColor: '#252526' }}>
            <div className="p-4">
              <div className="text-xs text-gray-400 mb-2">EXPLORER</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-gray-300 hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">
                  <FileText className="w-4 h-4" style={{ color: '#4fc3f7' }} />
                  <span>{firstname || "firstname"}.json</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">
                  <Code className="w-4 h-4" style={{ color: '#f7df1e' }} />
                  <span>BusinessCard.tsx</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">
                  <Hash className="w-4 h-4" style={{ color: '#1572b6' }} />
                  <span>styles.css</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">
                  <FileText className="w-4 h-4" style={{ color: '#ffffff' }} />
                  <span>README.md</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Editor Area */}
          <div className="flex-1 flex flex-col">
            {/* File tabs */}
            <div className="flex items-center border-b border-gray-700" style={{ backgroundColor: '#2d2d30' }}>
              <div className="flex items-center">
                <div className="flex items-center gap-0">
                  <span className="text-xs text-gray-400 font-mono px-3 py-2 hover:bg-gray-700 cursor-pointer flex items-center gap-2">
                    <FileText className="w-4 h-4" style={{ color: '#4fc3f7' }} />
                    {firstname || "firstname"}.json
                    <X className="w-3 h-3 hover:bg-gray-600 rounded" />
                  </span>
                  <span className="text-xs text-gray-300 font-mono px-3 py-2 border-r border-gray-600 hover:bg-gray-700 cursor-pointer flex items-center gap-2" style={{ backgroundColor: '#1e1e1e' }}>
                    <Code className="w-4 h-4" style={{ color: '#f7df1e' }} />
                    BusinessCard.tsx
                    <X className="w-3 h-3 hover:bg-gray-600 rounded" />
                  </span>
                  <span className="text-xs text-gray-400 font-mono px-3 py-2 hover:bg-gray-700 cursor-pointer flex items-center gap-2">
                    <Hash className="w-4 h-4" style={{ color: '#1572b6' }} />
                    styles.css
                    <X className="w-3 h-3 hover:bg-gray-600 rounded" />
                  </span>
                </div>
              </div>
            </div>

            {/* Editor Content */}
            <div className="flex flex-1">
              {/* Code Editor */}
              <div className="flex-1 p-4 font-mono text-[10px] space-y-0.5 overflow-hidden">
                {(() => {
                  const codeLines = [
                    `import React from 'react';`,
                    `import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';`,
                    ``,
                    `interface BusinessCardProps {`,
                    `  name: string;`,
                    `  title: string;`,
                    `  email: string;`,
                    `  phone: string;`,
                    `  website: string;`,
                    `  linkedin?: string;`,
                    `  instagram?: string;`,
                    `}`,
                    ``,
                    `export const BusinessCard: React.FC<BusinessCardProps> = ({`,
                    `  name = '${cardData.name}',`,
                    `  title = '${cardData.title}',`,
                    `  email = '${cardData.email}',`,
                    `  phone = '${cardData.phone}',`,
                    `  website = '${cardData.link}',`,
                    `  linkedin = '${cardData.linkedin || ''}',`,
                    `  instagram = '${cardData.instagram || ''}'`,
                    `}) => {`,
                    `  return (`,
                    `    <Card className="w-80 mx-auto">`,
                    `      <CardHeader>`,
                    `        <CardTitle>{name}</CardTitle>`,
                    `        <p className="text-sm text-muted-foreground">{title}</p>`,
                    `      </CardHeader>`,
                    `      <CardContent>`,
                    `        <div className="space-y-2">`,
                    `          <p><strong>Email:</strong> {email}</p>`,
                    `          <p><strong>Phone:</strong> {phone}</p>`,
                    `          <p><strong>Website:</strong> <a href={website} className="text-blue-500">{website}</a></p>`,
                    `          {linkedin && <p><strong>LinkedIn:</strong> {linkedin}</p>}`,
                    `          {instagram && <p><strong>Instagram:</strong> {instagram}</p>}`,
                    `        </div>`,
                    `      </CardContent>`,
                    `    </Card>`,
                    `  );`,
                    `};`,
                    ``,
                    `export default BusinessCard;`
                  ];
                  return codeLines.map((line, index) => (
                    <div key={index} className="grid grid-cols-[40px_1fr]">
                      <span className="text-gray-500 text-right select-none pr-2">{index + 1}</span>
                      <span className="truncate">
                        {(() => {
                          if (line.includes('import')) return <span style={{ color: '#c586c0' }}>{line}</span>;
                          if (line.includes('interface')) return <span style={{ color: '#569cd6' }}>{line}</span>;
                          if (line.includes('export')) return <span style={{ color: '#569cd6' }}>{line}</span>;
                          if (line.includes('const')) return <span style={{ color: '#569cd6' }}>{line}</span>;
                          if (line.includes('React.FC')) return <span style={{ color: '#4ec9b0' }}>{line}</span>;
                          if (line.includes('string')) return <span style={{ color: '#4ec9b0' }}>{line}</span>;
                          if (line.includes('name =')) return <><span style={{ color: '#9cdcfe' }}>  name</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.name}'</span><span className="text-white">,</span></>;
                          if (line.includes('title =')) return <><span style={{ color: '#9cdcfe' }}>  title</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.title}'</span><span className="text-white">,</span></>;
                          if (line.includes('email =')) return <><span style={{ color: '#9cdcfe' }}>  email</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.email}'</span><span className="text-white">,</span></>;
                          if (line.includes('phone =')) return <><span style={{ color: '#9cdcfe' }}>  phone</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.phone}'</span><span className="text-white">,</span></>;
                          if (line.includes('website =')) return <><span style={{ color: '#9cdcfe' }}>  website</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.link}'</span><span className="text-white">,</span></>;
                          if (line.includes('linkedin =')) return <><span style={{ color: '#9cdcfe' }}>  linkedin</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.linkedin || ''}'</span><span className="text-white">,</span></>;
                          if (line.includes('instagram =')) return <><span style={{ color: '#9cdcfe' }}>  instagram</span><span className="text-white"> = </span><span style={{ color: '#ce9178' }}>'{cardData.instagram || ''}'</span></>;
                          return <span className="text-white">{line}</span>;
                        })()}
                      </span>
                    </div>
                  ));
                })()}
              </div>

              {/* Minimap */}
              <div className="w-16" style={{ backgroundColor: '#1e1e1e' }}>
                <div className="h-full p-1">
                  <div className="h-6 bg-blue-400 opacity-60 rounded-sm mb-1"></div>
                  <div className="h-4 bg-green-400 opacity-60 rounded-sm mb-1"></div>
                  <div className="h-8 bg-yellow-400 opacity-60 rounded-sm mb-1"></div>
                  <div className="h-3 bg-red-400 opacity-60 rounded-sm mb-1"></div>
                  <div className="h-5 bg-purple-400 opacity-60 rounded-sm mb-1"></div>
                  <div className="h-7 bg-orange-400 opacity-60 rounded-sm"></div>
                </div>
              </div>
            </div>

            {/* Status Bar */}
            <div className="h-6 flex items-center justify-between px-3 text-xs border-t border-gray-700" style={{ backgroundColor: '#007acc' }}>
              <div className="flex items-center gap-4 text-white">
                <span>JavaScript</span>
                <span>UTF-8</span>
                <span>LF</span>
              </div>
              <div className="flex items-center gap-4 text-white">
                <span>Ln 12, Col 25</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

VSCodeCard.displayName = "VSCodeCard";
