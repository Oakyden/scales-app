// Mock data service for demo purposes

import { Device, Reading, Alert, TrendData } from '../types';

export const mockDevices: Device[] = [
  {
    id: 'device_001',
    name: 'Bruce',
    enclosureType: 'Glass Terrarium',
    housingType: 'Desert',
    batteryLevel: 78,
    heaterState: true,
    fanState: false,
    currentTemperature: 32.5,
    currentHumidity: 45,
    isOnline: true,
  },
  {
    id: 'device_002',
    name: 'Sheila',
    enclosureType: 'Wooden Vivarium',
    housingType: 'Tropical',
    batteryLevel: 92,
    heaterState: false,
    fanState: true,
    currentTemperature: 28.0,
    currentHumidity: 78,
    isOnline: true,
  },
];

export const generateMockTrendData = (): TrendData[] => {
  const data: TrendData[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Generate 24 hourly data points per day
    for (let hour = 0; hour < 24; hour++) {
      const hourDate = new Date(date);
      hourDate.setHours(hour);

      // Realistic temperature pattern: warmer during day, cooler at night
      const baseTemp = 30 + Math.sin((hour - 6) * Math.PI / 12) * 5;
      const temp = baseTemp + (Math.random() - 0.5) * 2;

      // Humidity inverse to temperature
      const humidity = 50 - (temp - 28) * 2 + (Math.random() - 0.5) * 5;

      data.push({
        timestamp: hourDate,
        temperature: Math.round(temp * 10) / 10,
        humidity: Math.max(20, Math.min(100, Math.round(humidity * 10) / 10)),
      });
    }
  }

  return data;
};

export const generateMockAlerts = (): Alert[] => [
  {
    id: 'alert_001',
    deviceId: 'device_001',
    type: 'temperature',
    message: 'Temperature slightly elevated above target range',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    resolved: false,
  },
  {
    id: 'alert_002',
    deviceId: 'device_002',
    type: 'humidity',
    message: 'High humidity detected - fan activated',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    resolved: false,
  },
];

export const mockDeviceService = {
  getDevices: async (): Promise<Device[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockDevices), 500);
    });
  },

  getDevice: async (id: string): Promise<Device | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const device = mockDevices.find((d) => d.id === id);
        resolve(device || null);
      }, 300);
    });
  },

  getTrendData: async (): Promise<TrendData[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(generateMockTrendData()), 800);
    });
  },

  getAlerts: async (): Promise<Alert[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(generateMockAlerts()), 400);
    });
  },

  updateDeviceSetting: async (
    deviceId: string,
    setting: string,
    value: unknown
  ): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Updated ${setting} on device ${deviceId} to ${value}`);
        resolve(true);
      }, 300);
    });
  },
};
