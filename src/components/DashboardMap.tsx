import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Alert } from "@/lib/alertStore";

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface DashboardMapProps {
  alerts: Alert[];
}

export default function DashboardMap({ alerts }: DashboardMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [34.74, 10.76],
      zoom: 4,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; CARTO',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers when alerts change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    alerts.forEach((alert) => {
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="position: relative; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; width: 40px; height: 40px; border-radius: 50%; background: rgba(220, 38, 38, 0.3); animation: marker-pulse 2s ease-out infinite;"></div>
            <div style="width: 24px; height: 24px; background: #dc2626; border-radius: 50%; border: 2px solid white; box-shadow: 0 4px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
              <svg style="width: 12px; height: 12px; color: white;" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20],
      });

      const marker = L.marker([alert.lat, alert.lng], { icon })
        .addTo(mapRef.current!)
        .bindPopup(`
          <div style="min-width: 180px; padding: 4px; font-family: system-ui, sans-serif;">
            <div style="font-weight: bold; color: #dc2626; margin-bottom: 8px;">
              ${alert.msg} - ${alert.id}
            </div>
            <div style="font-size: 12px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span style="color: #9ca3af;">Location:</span>
                <span style="font-family: monospace;">${alert.lat.toFixed(4)}, ${alert.lng.toFixed(4)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span style="color: #9ca3af;">Battery:</span>
                <span style="color: ${alert.battery < 30 ? '#dc2626' : 'inherit'};">${alert.battery}%</span>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span style="color: #9ca3af;">Time:</span>
                <span>${new Date(alert.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        `);

      markersRef.current.push(marker);
    });

    // Fly to latest alert
    if (alerts.length > 0 && mapRef.current) {
      mapRef.current.flyTo([alerts[0].lat, alerts[0].lng], 10, { duration: 1.5 });
    }
  }, [alerts]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full"
      style={{ background: 'hsl(220 20% 6%)', minHeight: '400px' }}
    />
  );
}
