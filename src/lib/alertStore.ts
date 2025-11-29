export interface Alert {
  id: string;
  lat: number;
  lng: number;
  battery: number;
  msg: string;
  timestamp: string;
}

const STORAGE_KEY = 'disaster-alerts';
const CHANNEL_NAME = 'disaster-alerts-channel';

// BroadcastChannel for cross-tab real-time updates
let channel: BroadcastChannel | null = null;

try {
  channel = new BroadcastChannel(CHANNEL_NAME);
} catch (e) {
  console.warn('BroadcastChannel not supported');
}

export function getAlerts(): Alert[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addAlert(alert: Omit<Alert, 'timestamp'>): Alert {
  const newAlert: Alert = {
    ...alert,
    timestamp: new Date().toISOString(),
  };
  
  const alerts = getAlerts();
  alerts.unshift(newAlert);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  
  // Broadcast to other tabs
  if (channel) {
    channel.postMessage({ type: 'new-alert', alert: newAlert });
  }
  
  return newAlert;
}

export function subscribeToAlerts(callback: (alert: Alert) => void): () => void {
  if (!channel) return () => {};
  
  const handler = (event: MessageEvent) => {
    if (event.data.type === 'new-alert') {
      callback(event.data.alert);
    }
  };
  
  channel.addEventListener('message', handler);
  return () => channel?.removeEventListener('message', handler);
}

export function clearAlerts(): void {
  localStorage.removeItem(STORAGE_KEY);
  if (channel) {
    channel.postMessage({ type: 'clear-alerts' });
  }
}
