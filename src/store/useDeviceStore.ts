import { create } from 'zustand';
import { Device, Alert, TrendData } from '../types';

interface DeviceStore {
  devices: Device[];
  selectedDeviceId: string | null;
  alerts: Alert[];
  trendData: TrendData[];
  loading: boolean;
  error: string | null;

  // Device actions
  setDevices: (devices: Device[]) => void;
  setSelectedDeviceId: (deviceId: string) => void;
  updateDevice: (device: Device) => void;
  addDevice: (device: Device) => void;

  // Alert actions
  setAlerts: (alerts: Alert[]) => void;
  addAlert: (alert: Alert) => void;
  resolveAlert: (alertId: string) => void;

  // Trend data actions
  setTrendData: (data: TrendData[]) => void;

  // UI state
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Getters
  selectedDevice: () => Device | undefined;
}

export const useDeviceStore = create<DeviceStore>((set, get) => ({
  devices: [],
  selectedDeviceId: null,
  alerts: [],
  trendData: [],
  loading: false,
  error: null,

  setDevices: (devices) => set({ devices }),
  
  setSelectedDeviceId: (deviceId) => set({ selectedDeviceId: deviceId }),
  
  updateDevice: (device) => set((state) => ({
    devices: state.devices.map((d) => (d.id === device.id ? device : d)),
  })),
  
  addDevice: (device) => set((state) => ({
    devices: [...state.devices, device],
  })),

  setAlerts: (alerts) => set({ alerts }),
  
  addAlert: (alert) => set((state) => ({
    alerts: [alert, ...state.alerts],
  })),
  
  resolveAlert: (alertId) => set((state) => ({
    alerts: state.alerts.map((a) =>
      a.id === alertId ? { ...a, resolved: true } : a
    ),
  })),

  setTrendData: (data) => set({ trendData: data }),

  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),

  selectedDevice: () => {
    const state = get();
    return state.devices.find((d) => d.id === state.selectedDeviceId);
  },
}));
