import { useState, useRef } from "react";
import { CardForm } from "@/components/CardForm";
import { CardPreview } from "@/components/CardPreview";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [cardData, setCardData] = useState({
    name: "",
    title: "",
    email: "",
    link: "",
  });

  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-neon-blue animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold gradient-text">
              Card Generator
            </h1>
            <Sparkles className="w-8 h-8 text-rose animate-pulse" />
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Create stunning digital business cards with a modern code editor aesthetic
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="order-2 lg:order-1">
            <CardForm cardData={cardData} setCardData={setCardData} cardRef={cardRef} />
          </div>
          
          <div className="order-1 lg:order-2 lg:sticky lg:top-8">
            <CardPreview ref={cardRef} cardData={cardData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
