import { Alert } from "@/lib/alertStore";
import { cn } from "@/lib/utils";
import { Battery, MapPin, Clock, AlertTriangle } from "lucide-react";

interface AlertCardProps {
  alert: Alert;
  className?: string;
  isNew?: boolean;
}

export function AlertCard({ alert, className, isNew }: AlertCardProps) {
  const batteryColor = 
    alert.battery > 50 ? "text-success" :
    alert.battery > 20 ? "text-warning" :
    "text-primary";

  const formattedTime = new Date(alert.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div
      className={cn(
        "p-4 rounded-lg border border-border bg-card/50 backdrop-blur-sm transition-all duration-300",
        isNew && "border-primary/50 glow-primary animate-fade-in",
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-primary" />
          <span className="font-display font-semibold text-sm text-foreground">
            {alert.id}
          </span>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
          {alert.msg}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-3.5 h-3.5" />
          <span className="font-mono text-xs">
            {alert.lat.toFixed(6)}, {alert.lng.toFixed(6)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">{formattedTime}</span>
          </div>

          <div className={cn("flex items-center gap-1", batteryColor)}>
            <Battery className="w-4 h-4" />
            <span className="text-xs font-medium">{alert.battery}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
