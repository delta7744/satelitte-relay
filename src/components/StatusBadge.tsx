import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "active" | "connecting" | "offline";
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const statusConfig = {
    active: {
      color: "bg-success",
      text: "ACTIVE",
      pulse: true,
    },
    connecting: {
      color: "bg-warning",
      text: "CONNECTING",
      pulse: true,
    },
    offline: {
      color: "bg-muted-foreground",
      text: "OFFLINE",
      pulse: false,
    },
  };

  const config = statusConfig[status];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <div className={cn("w-2.5 h-2.5 rounded-full", config.color)} />
        {config.pulse && (
          <div
            className={cn(
              "absolute inset-0 w-2.5 h-2.5 rounded-full animate-ping",
              config.color,
              "opacity-75"
            )}
          />
        )}
      </div>
      <span className="text-xs font-display font-medium tracking-wider text-muted-foreground">
        {label || config.text}
      </span>
    </div>
  );
}
