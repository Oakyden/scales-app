// Type definitions for the Hibernaculum app

export interface Device {
  id: string;
  name: string;
  enclosureType: string;
  housingType: string;
  batteryLevel: number;
  heaterState: boolean;
  fanState: boolean;
  currentTemperature: number;
  currentHumidity: number;
  isOnline: boolean;
}

export interface Reading {
  id: string;
  deviceId: string;
  temperature: number;
  humidity: number;
  timestamp: Date;
}

export interface Alert {
  id: string;
  deviceId: string;
  type: 'temperature' | 'humidity' | 'battery' | 'offline';
  message: string;
  timestamp: Date;
  resolved: boolean;
}

export interface AIProfile {
  id: string;
  deviceId: string;
  region: string;
  month: number;
  scheduleConfig: Record<string, unknown>;
  isActive: boolean;
}

export interface TrendData {
  timestamp: Date;
  temperature: number;
  humidity: number;
}

export interface DeviceStatus {
  deviceId: string;
  isConnected: boolean;
  lastUpdate: Date;
  signalStrength: number;
}
