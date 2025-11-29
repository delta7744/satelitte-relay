import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { SatelliteIcon } from "@/components/SatelliteIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { addAlert } from "@/lib/alertStore";
import { Radio, MapPin, Battery, Send, CheckCircle, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

type TransmissionPhase = "idle" | "connecting" | "receiving" | "relayed" | "success";

export default function Device() {
  const [victimId, setVictimId] = useState("");
  const [battery, setBattery] = useState([75]);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [geoStatus, setGeoStatus] = useState<"loading" | "success" | "fallback">("loading");
  const [phase, setPhase] = useState<TransmissionPhase>("idle");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLat(position.coords.latitude);
          setLng(position.coords.longitude);
          setGeoStatus("success");
        },
        () => {
          // Fallback coordinates
          setLat(34.74);
          setLng(10.76);
          setGeoStatus("fallback");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setLat(34.74);
      setLng(10.76);
      setGeoStatus("fallback");
    }
  }, []);

  const handleSendSOS = async () => {
    if (!victimId.trim() || lat === null || lng === null) return;

    // Simulate satellite transmission sequence
    setPhase("connecting");
    await new Promise((r) => setTimeout(r, 1200));
    
    setPhase("receiving");
    await new Promise((r) => setTimeout(r, 1500));
    
    setPhase("relayed");
    await new Promise((r) => setTimeout(r, 1000));

    // Actually save the alert
    addAlert({
      id: victimId.trim(),
      lat,
      lng,
      battery: battery[0],
      msg: "SOS",
    });

    setPhase("success");
    
    // Reset after showing success
    setTimeout(() => {
      setPhase("idle");
    }, 3000);
  };

  const getPhaseMessage = () => {
    switch (phase) {
      case "connecting":
        return "Connecting to satellite…";
      case "receiving":
        return "Satellite receiving signal…";
      case "relayed":
        return "Message relayed to ground station…";
      case "success":
        return "SOS transmitted successfully!";
      default:
        return null;
    }
  };

  const isTransmitting = phase !== "idle" && phase !== "success";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Radio className="w-6 h-6 text-primary" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-ping" />
            </div>
            <h1 className="font-display font-bold text-lg text-foreground">
              SATELLITE DEVICE
            </h1>
          </div>
          <Link to="/dashboard">
            <Button variant="outline" size="sm">
              View Dashboard
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-md">
        <div className="space-y-8">
          {/* Device Status Card */}
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-foreground">Device Status</h2>
              <StatusBadge status="active" label="ONLINE" />
            </div>

            {/* Location Display */}
            <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  {geoStatus === "loading" ? "Acquiring GPS…" : 
                   geoStatus === "success" ? "GPS Location (Real)" : 
                   "Fallback Coordinates"}
                </span>
              </div>
              {lat !== null && lng !== null ? (
                <div className="font-mono text-xl text-foreground">
                  <div>{lat.toFixed(6)}°</div>
                  <div>{lng.toFixed(6)}°</div>
                </div>
              ) : (
                <div className="text-muted-foreground">Acquiring location...</div>
              )}
            </div>

            {/* Victim ID Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Victim ID
              </label>
              <Input
                placeholder="Enter your identifier..."
                value={victimId}
                onChange={(e) => setVictimId(e.target.value)}
                className="bg-secondary/50 border-border/50 font-mono"
                disabled={isTransmitting}
              />
            </div>

            {/* Battery Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Battery className="w-4 h-4" />
                  Battery Level
                </label>
                <span className={`font-mono text-sm ${
                  battery[0] < 20 ? 'text-primary' : 
                  battery[0] < 50 ? 'text-warning' : 
                  'text-success'
                }`}>
                  {battery[0]}%
                </span>
              </div>
              <Slider
                value={battery}
                onValueChange={setBattery}
                max={100}
                step={1}
                disabled={isTransmitting}
                className="w-full"
              />
            </div>
          </div>

          {/* Transmission Status */}
          {phase !== "idle" && (
            <div className={`bg-card/50 backdrop-blur-sm border rounded-xl p-6 text-center animate-fade-in ${
              phase === "success" ? "border-success/50" : "border-primary/50"
            }`}>
              <div className="flex flex-col items-center gap-4">
                {phase === "success" ? (
                  <CheckCircle className="w-12 h-12 text-success" />
                ) : (
                  <div className="relative">
                    <SatelliteIcon className="w-12 h-12 text-accent" animated />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-primary animate-spin" />
                    </div>
                  </div>
                )}
                <p className={`font-display text-sm tracking-wider ${
                  phase === "success" ? "text-success" : "text-accent"
                }`}>
                  {getPhaseMessage()}
                </p>
              </div>
            </div>
          )}

          {/* SOS Button */}
          <Button
            variant="emergency"
            size="xl"
            className="w-full h-20 text-xl animate-pulse-glow"
            onClick={handleSendSOS}
            disabled={!victimId.trim() || lat === null || isTransmitting}
          >
            {isTransmitting ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                TRANSMITTING...
              </>
            ) : (
              <>
                <Send className="w-6 h-6" />
                SEND SOS TO SATELLITE
              </>
            )}
          </Button>

          {/* Info Text */}
          <p className="text-center text-xs text-muted-foreground">
            Simulation Mode • No real satellite connection
          </p>
        </div>
      </main>
    </div>
  );
}
