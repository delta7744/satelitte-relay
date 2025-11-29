import { useState, useEffect } from "react";
import { Alert, getAlerts, subscribeToAlerts } from "@/lib/alertStore";
import { AlertCard } from "@/components/AlertCard";
import { StatusBadge } from "@/components/StatusBadge";
import { SatelliteIcon } from "@/components/SatelliteIcon";
import { Button } from "@/components/ui/button";
import { Satellite, Radio, AlertTriangle, List, Map as MapIcon } from "lucide-react";
import { Link } from "react-router-dom";

// Lazy load the map component to avoid SSR issues
import { lazy, Suspense } from "react";
const DashboardMap = lazy(() => import("@/components/DashboardMap"));

export default function Dashboard() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [newAlertIds, setNewAlertIds] = useState<Set<string>>(new Set());
  const [showList, setShowList] = useState(true);

  useEffect(() => {
    setAlerts(getAlerts());

    const unsubscribe = subscribeToAlerts((newAlert) => {
      setAlerts((prev) => [newAlert, ...prev]);
      setNewAlertIds((prev) => new Set([...prev, `${newAlert.id}-${newAlert.timestamp}`]));
      
      setTimeout(() => {
        setNewAlertIds((prev) => {
          const next = new Set(prev);
          next.delete(`${newAlert.id}-${newAlert.timestamp}`);
          return next;
        });
      }, 3000);
    });

    const pollInterval = setInterval(() => {
      setAlerts(getAlerts());
    }, 2000);

    return () => {
      unsubscribe();
      clearInterval(pollInterval);
    };
  }, []);

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm z-50 shrink-0">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Satellite className="w-6 h-6 text-accent" />
              <h1 className="font-display font-bold text-lg text-foreground hidden sm:block">
                RESCUE DASHBOARD
              </h1>
            </div>
            <div className="h-6 w-px bg-border hidden sm:block" />
            <div className="flex items-center gap-2 bg-success/10 border border-success/20 rounded-full px-3 py-1">
              <StatusBadge status="active" />
              <span className="text-xs font-medium text-success hidden sm:inline">
                (simulated)
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={showList ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setShowList(true)}
              className="sm:hidden"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={!showList ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setShowList(false)}
              className="sm:hidden"
            >
              <MapIcon className="w-4 h-4" />
            </Button>
            <Link to="/device">
              <Button variant="outline" size="sm">
                <Radio className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Device Simulator</span>
                <span className="sm:hidden">Device</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col sm:flex-row min-h-0">
        {/* Alert List Panel */}
        <aside className={`w-full sm:w-80 lg:w-96 border-r border-border/50 bg-card/20 flex flex-col shrink-0 ${
          showList ? 'flex' : 'hidden sm:flex'
        }`}>
          <div className="p-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-primary" />
                <h2 className="font-display font-semibold text-sm">ACTIVE ALERTS</h2>
              </div>
              <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-medium">
                {alerts.length}
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {alerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <SatelliteIcon className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground text-sm">No active alerts</p>
                <p className="text-muted-foreground/60 text-xs mt-1">
                  Send an SOS from the device simulator
                </p>
              </div>
            ) : (
              alerts.map((alert) => (
                <AlertCard
                  key={`${alert.id}-${alert.timestamp}`}
                  alert={alert}
                  isNew={newAlertIds.has(`${alert.id}-${alert.timestamp}`)}
                />
              ))
            )}
          </div>
        </aside>

        {/* Map */}
        <div className={`flex-1 relative min-h-[400px] ${!showList ? 'flex' : 'hidden sm:flex'}`}>
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center bg-card/20">
              <div className="text-muted-foreground text-sm">Loading map...</div>
            </div>
          }>
            <DashboardMap alerts={alerts} />
          </Suspense>
          
          {/* Map Overlay Stats */}
          <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 space-y-2 z-[1000]">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-muted-foreground">Active Emergencies:</span>
              <span className="font-display font-bold text-foreground">{alerts.length}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-muted-foreground">Satellite Link:</span>
              <span className="font-display font-bold text-accent">ACTIVE</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
