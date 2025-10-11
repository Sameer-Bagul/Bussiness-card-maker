import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import html2canvas from "html2canvas";
import { toast } from "sonner";

interface CardFormProps {
  cardData: {
    name: string;
    title: string;
    email: string;
    link: string;
  };
  setCardData: (data: any) => void;
  cardRef: React.RefObject<HTMLDivElement>;
}

export const CardForm = ({ cardData, setCardData, cardRef }: CardFormProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
        logging: false,
      });
      
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${cardData.name || "business-card"}.png`;
      link.href = url;
      link.click();
      
      toast.success("Card downloaded successfully!");
    } catch (error) {
      toast.error("Failed to download card");
      console.error(error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="glass p-8 rounded-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold gradient-text mb-2">Create Your Card</h2>
        <p className="text-muted-foreground">Fill in your details to generate a stunning business card</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-foreground">Name</Label>
          <Input
            id="name"
            placeholder="@fr0gger_"
            value={cardData.name}
            onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
            className="glass-strong border-primary/20 focus:border-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="title" className="text-foreground">Title</Label>
          <Input
            id="title"
            placeholder="Malware Therapist"
            value={cardData.title}
            onChange={(e) => setCardData({ ...cardData, title: e.target.value })}
            className="glass-strong border-primary/20 focus:border-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="my@email.com"
            value={cardData.email}
            onChange={(e) => setCardData({ ...cardData, email: e.target.value })}
            className="glass-strong border-primary/20 focus:border-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="link" className="text-foreground">Website/Link</Label>
          <Input
            id="link"
            placeholder="securitybreak.io"
            value={cardData.link}
            onChange={(e) => setCardData({ ...cardData, link: e.target.value })}
            className="glass-strong border-primary/20 focus:border-primary transition-colors"
          />
        </div>
      </div>

      <Button
        onClick={handleDownload}
        disabled={isDownloading}
        className="w-full gradient-primary hover:opacity-90 transition-opacity text-white font-semibold"
      >
        <Download className="mr-2 h-4 w-4" />
        {isDownloading ? "Downloading..." : "Download Card"}
      </Button>
    </div>
  );
};
