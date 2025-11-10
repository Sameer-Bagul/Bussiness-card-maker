import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Download, Sparkles, Upload } from "lucide-react";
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
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [link, setLink] = useState("");
  const [logo, setLogo] = useState<string>("");
  const [companyName, setCompanyName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [instagram, setInstagram] = useState("");

  const cardData = {
    name: `${firstName}${middleName ? ` ${middleName}` : ""} ${lastName}`.trim(),
    title,
    email,
    phone,
    link,
    logo,
    companyName,
    tagline,
    description,
    linkedin,
    instagram,
  };
  const [selectedTemplate, setSelectedTemplate] = useState<Template>("code");
  const [isDownloading, setIsDownloading] = useState(false);
  const [showBack, setShowBack] = useState(false);
  const cardFrontRef = useRef<HTMLDivElement>(null);
  const cardBackRef = useRef<HTMLDivElement>(null);

  const templates = [
    { id: "code" as Template, name: "Code Editor", description: "Developer's choice" },
    { id: "minimal" as Template, name: "Minimal", description: "Clean & elegant" },
    { id: "neon" as Template, name: "Neon Glow", description: "Bold & vibrant" },
    { id: "vscode" as Template, name: "VS Code", description: "Editor clone" },
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderTemplate = (side: 'front' | 'back') => {
    const ref = side === 'front' ? cardFrontRef : cardBackRef;
    switch (selectedTemplate) {
      case "code":
        return <CodeEditorCard ref={ref} cardData={cardData} firstname={firstName} side={side} />;
      case "minimal":
        return <MinimalCard ref={ref} cardData={cardData} side={side} />;
      case "neon":
        return <NeonCard ref={ref} cardData={cardData} side={side} />;
      case "vscode":
        return <VSCodeCard ref={ref} cardData={cardData} firstname={firstName} side={side} />;
      default:
        return <CodeEditorCard ref={ref} cardData={cardData} side={side} />;
    }
  };

  const handleDownload = async () => {
    if (!cardFrontRef.current || !cardBackRef.current) return;
    
    setIsDownloading(true);
    try {
      // Download front
      const frontCanvas = await html2canvas(cardFrontRef.current, {
        backgroundColor: null,
        scale: 3,
        logging: false,
        useCORS: true,
      });
      
      const frontUrl = frontCanvas.toDataURL("image/png");
      const frontLink = document.createElement("a");
      frontLink.download = `${cardData.name || "business-card"}-front.png`;
      frontLink.href = frontUrl;
      frontLink.click();
      
      // Download back
      setTimeout(async () => {
        const backCanvas = await html2canvas(cardBackRef.current!, {
          backgroundColor: null,
          scale: 3,
          logging: false,
          useCORS: true,
        });
        
        const backUrl = backCanvas.toDataURL("image/png");
        const backLink = document.createElement("a");
        backLink.download = `${cardData.name || "business-card"}-back.png`;
        backLink.href = backUrl;
        backLink.click();
        
        toast.success("Both cards downloaded successfully!");
      }, 500);
    } catch (error) {
      toast.error("Failed to download card");
      console.error(error);
    } finally {
      setIsDownloading(false);
    }
  };

  const canProceed = () => {
    if (step === 1) {
      return firstName && lastName; // Only name is required now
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
          <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text animate-fade-in-up">Your Information</h2>
              <p className="text-muted-foreground animate-fade-in-up-delay-1">All fields are optional except name</p>
            </div>

            <Card className="glass-strong p-8 md:p-10 border-primary/20 animate-fade-in-up-delay-2">
              <div className="space-y-8">
                {/* Logo Upload */}
                <div className="space-y-3">
                  <Label htmlFor="logo" className="text-base font-semibold">Company Logo</Label>
                  <div className="flex items-center gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="relative overflow-hidden group"
                      onClick={() => document.getElementById('logo')?.click()}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {logo ? 'Change Logo' : 'Upload Logo'}
                    </Button>
                    {logo && (
                      <div className="flex items-center gap-3">
                        <img src={logo} alt="Logo preview" className="h-12 w-12 object-contain rounded-lg border border-primary/20" />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setLogo("")}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          Remove
                        </Button>
                      </div>
                    )}
                  </div>
                  <Input
                    id="logo"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </div>

                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold gradient-text">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        placeholder="First name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-80 border-primary/10 focus:border-primary/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="middleName">Middle Name</Label>
                      <Input
                        id="middleName"
                        placeholder="Middle name (optional)"
                        value={middleName}
                        onChange={(e) => setMiddleName(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        placeholder="Last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-80 border-primary/10 focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title">Professional Title</Label>
                    <Input
                      id="title"
                      placeholder="Professional title (e.g. Product Designer)"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                    />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold gradient-text">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Phone number (e.g. +1 555 555 5555)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="link">Website</Label>
                    <Input
                      id="link"
                      placeholder="Website or portfolio (e.g. https://example.com)"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                    />
                  </div>
                </div>

                {/* Company Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold gradient-text">Company Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      placeholder="Company name (optional)"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      placeholder="Short tagline (optional)"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Short description about you or your company (optional)"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-60 border-primary/10 focus:border-primary/50 min-h-[100px] resize-none"
                    />
                  </div>
                </div>

                {/* Social Media */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold gradient-text">Social Media</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <Input
                        id="linkedin"
                        placeholder="LinkedIn URL (e.g. linkedin.com/in/username)"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="instagram">Instagram</Label>
                      <Input
                        id="instagram"
                        placeholder="Instagram handle (e.g. @username)"
                        value={instagram}
                        onChange={(e) => setInstagram(e.target.value)}
                        className="bg-background/10 placeholder:text-gray-400 placeholder:opacity-70 border-primary/10 focus:border-primary/50"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!canProceed()}
                  className="w-full gradient-primary hover:opacity-90 hover-scale text-white font-semibold shadow-lg hover:shadow-xl transition-all h-12"
                  size="lg"
                >
                  Continue to Templates
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Step 2: Template Selection */}
        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text animate-fade-in-up">Choose Template</h2>
              <p className="text-muted-foreground animate-fade-in-up-delay-1">Select a style that represents you</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {templates.map((template, index) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`glass p-6 rounded-2xl cursor-pointer transition-all hover-lift hover:glow-strong hover-scale animate-fade-in-up-delay-${index + 1} ${
                    selectedTemplate === template.id ? "glow-strong border-2 border-primary ring-2 ring-primary/20" : ""
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedTemplate(template.id)}
                  aria-label={`Select ${template.name} template`}
                >
                  <div className="aspect-[4/3] mb-4 rounded-xl overflow-hidden bg-background/50 flex items-center justify-center relative">
                    <div className="scale-[0.5] origin-center transition-transform duration-300 hover:scale-[0.55]">
                      {template.id === "code" && <CodeEditorCard cardData={cardData} firstname={firstName} side="front" />}
                      {template.id === "minimal" && <MinimalCard cardData={cardData} side="front" />}
                      {template.id === "neon" && <NeonCard cardData={cardData} side="front" />}
                      {template.id === "vscode" && <VSCodeCard cardData={cardData} firstname={firstName} side="front" />}
                    </div>
                    {selectedTemplate === template.id && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{template.name}</h3>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-4 max-w-md mx-auto animate-fade-in-up-delay-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 hover-scale transition-all"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1 gradient-primary hover:opacity-90 hover-scale text-white font-semibold shadow-lg hover:shadow-xl transition-all"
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
              <div className="inline-flex items-center gap-2 mb-2 animate-fade-in-up">
                <Sparkles className="w-6 h-6 text-neon-blue animate-pulse-slow" />
                <h2 className="text-3xl md:text-4xl font-bold gradient-text">Your Card is Ready!</h2>
                <Sparkles className="w-6 h-6 text-rose animate-pulse-slow" />
              </div>
              <p className="text-muted-foreground animate-fade-in-up-delay-1">Download and share your beautiful contact card</p>
            </div>

            <div className="space-y-6 animate-fade-in-up-delay-2">
              {/* Front/Back Toggle */}
              <div className="flex justify-center gap-4">
                <Button
                  onClick={() => setShowBack(false)}
                  variant={!showBack ? "default" : "outline"}
                  className={!showBack ? "gradient-primary text-white" : ""}
                >
                  Front Side
                </Button>
                <Button
                  onClick={() => setShowBack(true)}
                  variant={showBack ? "default" : "outline"}
                  className={showBack ? "gradient-primary text-white" : ""}
                >
                  Back Side
                </Button>
              </div>

              <div className="flex justify-center">
                <div className="hover-lift transition-all duration-500">
                  {showBack ? renderTemplate('back') : renderTemplate('front')}
                </div>
              </div>

              {/* Hidden refs for download */}
              <div className="hidden">
                {renderTemplate('front')}
                {renderTemplate('back')}
              </div>
            </div>

            <div className="flex gap-4 max-w-md mx-auto animate-fade-in-up-delay-3">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1 hover-scale transition-all"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Change Template
              </Button>
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-1 gradient-primary hover:opacity-90 hover-scale text-white font-semibold shadow-lg hover:shadow-xl transition-all"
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
