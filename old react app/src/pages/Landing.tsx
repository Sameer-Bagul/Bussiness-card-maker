import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Code2, Download, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-12 md:py-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4 animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-neon-blue animate-pulse-slow" />
              <span className="text-sm text-muted-foreground">Digital Business Cards</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
              <span className="animate-fade-in-up">Create Stunning</span>
              <br />
              <span className="gradient-text animate-fade-in-up-delay-1">Contact Cards</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up-delay-2">
              Design beautiful digital business cards with a modern code editor aesthetic.
              Choose from multiple templates and download instantly.
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up-delay-3">
            <Button
              onClick={() => navigate("/create")}
              size="lg"
              className="gradient-primary hover:opacity-90 hover-scale transition-all text-white font-semibold text-lg px-8 py-6 shadow-lg hover:shadow-xl rounded-xl flex items-center justify-center"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="glass p-6 rounded-2xl space-y-3 hover-lift hover:glow transition-all cursor-pointer animate-fade-in-up-delay-1">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center hover-scale">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Code Style</h3>
              <p className="text-muted-foreground text-sm">
                Unique code editor aesthetic that stands out from traditional business cards
              </p>
            </div>

            <div className="glass p-6 rounded-2xl space-y-3 hover-lift hover:glow transition-all cursor-pointer animate-fade-in-up-delay-2">
              <div className="w-12 h-12 rounded-xl gradient-secondary flex items-center justify-center hover-scale">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Multiple Templates</h3>
              <p className="text-muted-foreground text-sm">
                Choose from various stunning templates to match your style
              </p>
            </div>

            <div className="glass p-6 rounded-2xl space-y-3 hover-lift hover:glow transition-all cursor-pointer animate-fade-in-up-delay-3">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center hover-scale">
                <Download className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Instant Download</h3>
              <p className="text-muted-foreground text-sm">
                Download your card as a high-quality PNG and share anywhere
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 gradient-primary opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 gradient-secondary opacity-20 blur-3xl rounded-full"></div>
      </div>
    </div>
  );
};

export default Landing;
