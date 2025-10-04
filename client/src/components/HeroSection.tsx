import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">AI-Powered Life Science Innovation</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            TELSTP
          </span>
          <br />
          <span className="text-foreground">
            Unified Digital Ecosystem
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Tawasol Egypt Life Science Technology Park - A comprehensive AI/human collaborative platform connecting 12+ specialized portals for research, education, and innovation
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="text-lg px-8" data-testid="button-explore-portals">
            Explore Portals
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-learn-more">
            Learn More
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto">
          <div className="space-y-2">
            <p className="text-3xl font-bold text-primary">12+</p>
            <p className="text-sm text-muted-foreground">Specialized Portals</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-primary">50</p>
            <p className="text-sm text-muted-foreground">Research Institutes</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-primary">4.2TB/hr</p>
            <p className="text-sm text-muted-foreground">Data Processing</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-primary">6</p>
            <p className="text-sm text-muted-foreground">AI Companions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
