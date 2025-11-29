import { cn } from "@/lib/utils";

interface SatelliteIconProps {
  className?: string;
  animated?: boolean;
}

export function SatelliteIcon({ className, animated = false }: SatelliteIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("w-6 h-6", animated && "animate-satellite", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2L13.09 8.26L19 7L14.74 11.26L21 12L14.74 12.74L19 17L13.09 15.74L12 22L10.91 15.74L5 17L9.26 12.74L3 12L9.26 11.26L5 7L10.91 8.26L12 2Z"
        fill="currentColor"
        className="text-accent"
      />
      <circle cx="12" cy="12" r="3" fill="currentColor" className="text-primary" />
    </svg>
  );
}
