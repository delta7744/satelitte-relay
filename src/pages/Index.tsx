import { Button } from "@/components/ui/button";
import { SatelliteIcon } from "@/components/SatelliteIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { Radio, Monitor, ArrowRight, Zap, Globe, Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Logo & Status */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border/50">
                <SatelliteIcon className="w-12 h-12 text-accent" animated />
              </div>
              <div className="absolute -bottom-1 -right-1">
                <StatusBadge status="active" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground text-glow-primary">
                DISASTER COMM
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base max-w-md">
                Satellite-based emergency communication system simulation
              </p>
            </div>
          </div>

          {/* Flow Diagram */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 py-6 text-xs sm:text-sm">
            <div className="flex items-center gap-2 px-3 py-2 bg-secondary/50 rounded-lg border border-border/50">
              <Radio className="w-4 h-4 text-primary" />
              <span className="text-foreground">Device</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <div className="flex items-center gap-2 px-3 py-2 bg-accent/10 rounded-lg border border-accent/30">
              <SatelliteIcon className="w-4 h-4 text-accent" />
              <span className="text-accent">Satellite</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <div className="flex items-center gap-2 px-3 py-2 bg-secondary/50 rounded-lg border border-border/50">
              <Zap className="w-4 h-4 text-warning" />
              <span className="text-foreground">Server</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <div className="flex items-center gap-2 px-3 py-2 bg-success/10 rounded-lg border border-success/30">
              <Monitor className="w-4 h-4 text-success" />
              <span className="text-success">Dashboard</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/device">
              <Button variant="emergency" size="lg" className="w-full sm:w-auto">
                <Radio className="w-5 h-5" />
                Open Device Simulator
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="accent" size="lg" className="w-full sm:w-auto">
                <Monitor className="w-5 h-5" />
                Open Rescue Dashboard
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
            <div className="p-4 bg-card/30 rounded-lg border border-border/30 text-left">
              <Globe className="w-6 h-6 text-accent mb-2" />
              <h3 className="font-display text-sm font-semibold text-foreground mb-1">
                Real Geolocation
              </h3>
              <p className="text-xs text-muted-foreground">
                Uses your actual browser GPS coordinates
              </p>
            </div>
            <div className="p-4 bg-card/30 rounded-lg border border-border/30 text-left">
              <Zap className="w-6 h-6 text-warning mb-2" />
              <h3 className="font-display text-sm font-semibold text-foreground mb-1">
                Real-time Updates
              </h3>
              <p className="text-xs text-muted-foreground">
                Cross-tab communication simulates live relay
              </p>
            </div>
            <div className="p-4 bg-card/30 rounded-lg border border-border/30 text-left">
              <Shield className="w-6 h-6 text-success mb-2" />
              <h3 className="font-display text-sm font-semibold text-foreground mb-1">
                Full Simulation
              </h3>
              <p className="text-xs text-muted-foreground">
                Complete emergency workflow demonstration
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-4">
        <p className="text-center text-xs text-muted-foreground">
          Simulation Mode • No real satellite connection • For demonstration purposes only
        </p>
      </footer>
    </div>
  );
};

export default Index;
