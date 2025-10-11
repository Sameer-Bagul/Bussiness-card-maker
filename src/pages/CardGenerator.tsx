import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, Download, Sparkles } from "lucide-react";
import { CodeEditorCard } from "@/components/templates/CodeEditorCard";
import { MinimalCard } from "@/components/templates/MinimalCard";
import { NeonCard } from "@/components/templates/NeonCard";
import { VSCodeCard } from "@/components/templates/VSCodeCard";
import html2canvas from "html2canvas";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

type Template = "code" | "minimal" | "neon" | "vscode";

const CardGenerator = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [cardData, setCardData] = useState({
    name: "",
    title: "",
    email: "",
    link: "",
  });
  const [selectedTemplate, setSelectedTemplate] = useState<Template>("code");
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const templates = [
    { id: "code" as Template, name: "Code Editor", description: "Developer's choice" },
    { id: "minimal" as Template, name: "Minimal", description: "Clean & elegant" },
    { id: "neon" as Template, name: "Neon Glow", description: "Bold & vibrant" },
    { id: "vscode" as Template, name: "VS Code", description: "Editor clone" },
  ];

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case "code":
        return <CodeEditorCard ref={cardRef} cardData={cardData} />;
      case "minimal":
        return <MinimalCard ref={cardRef} cardData={cardData} />;
      case "neon":
        return <NeonCard ref={cardRef} cardData={cardData} />;
      case "vscode":
        return <VSCodeCard ref={cardRef} cardData={cardData} />;
      default:
        return <CodeEditorCard ref={cardRef} cardData={cardData} />;
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 3,
        logging: false,
        useCORS: true,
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

  const canProceed = () => {
    if (step === 1) {
      return cardData.name && cardData.title && cardData.email && cardData.link;
    }
    return true;
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s === step
                    ? "w-8 gradient-primary"
                    : s < step
                    ? "w-2 bg-primary"
                    : "w-2 bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: User Info */}
        {step === 1 && (
          <div className="max-w-md mx-auto space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">Your Information</h2>
              <p className="text-muted-foreground">Enter your details to get started</p>
            </div>

            <div className="glass p-8 rounded-2xl space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="@fr0gger_"
                  value={cardData.name}
                  onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                  className="glass-strong border-primary/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Malware Therapist"
                  value={cardData.title}
                  onChange={(e) => setCardData({ ...cardData, title: e.target.value })}
                  className="glass-strong border-primary/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="my@email.com"
                  value={cardData.email}
                  onChange={(e) => setCardData({ ...cardData, email: e.target.value })}
                  className="glass-strong border-primary/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="link">Website/Link</Label>
                <Input
                  id="link"
                  placeholder="securitybreak.io"
                  value={cardData.link}
                  onChange={(e) => setCardData({ ...cardData, link: e.target.value })}
                  className="glass-strong border-primary/20"
                />
              </div>

              <Button
                onClick={() => setStep(2)}
                disabled={!canProceed()}
                className="w-full gradient-primary hover:opacity-90 text-white font-semibold"
              >
                Continue
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Template Selection */}
        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">Choose Template</h2>
              <p className="text-muted-foreground">Select a style that represents you</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`glass p-6 rounded-2xl cursor-pointer transition-all hover:glow ${
                    selectedTemplate === template.id ? "glow-strong border-2 border-primary" : ""
                  }`}
                >
                  <div className="aspect-[5/3] mb-4 rounded-xl overflow-hidden bg-background/50 flex items-center justify-center">
                    <div className="scale-[0.35] origin-center">
                      {template.id === "code" && <CodeEditorCard cardData={cardData} />}
                      {template.id === "minimal" && <MinimalCard cardData={cardData} />}
                      {template.id === "neon" && <NeonCard cardData={cardData} />}
                      {template.id === "vscode" && <VSCodeCard cardData={cardData} />}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{template.name}</h3>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-4 max-w-md mx-auto">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1 gradient-primary hover:opacity-90 text-white font-semibold"
              >
                Continue
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Download */}
        {step === 3 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 mb-2">
                <Sparkles className="w-6 h-6 text-neon-blue animate-pulse" />
                <h2 className="text-3xl md:text-4xl font-bold gradient-text">Your Card is Ready!</h2>
                <Sparkles className="w-6 h-6 text-rose animate-pulse" />
              </div>
              <p className="text-muted-foreground">Download and share your beautiful contact card</p>
            </div>

            <div className="flex justify-center">
              {renderTemplate()}
            </div>

            <div className="flex gap-4 max-w-md mx-auto">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Change Template
              </Button>
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-1 gradient-primary hover:opacity-90 text-white font-semibold"
              >
                <Download className="mr-2 h-4 w-4" />
                {isDownloading ? "Downloading..." : "Download Card"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Decorative elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 gradient-primary opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 gradient-secondary opacity-20 blur-3xl rounded-full"></div>
      </div>
    </div>
  );
};

export default CardGenerator;
