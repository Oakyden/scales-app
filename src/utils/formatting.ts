/**
 * Utility functions for data formatting and conversion
 */

export const formatTemperature = (temp: number, unit: 'C' | 'F' = 'C'): string => {
  if (unit === 'F') {
    return `${(temp * 9/5 + 32).toFixed(1)}°F`;
  }
  return `${temp.toFixed(1)}°C`;
};

export const formatHumidity = (humidity: number): string => {
  return `${humidity.toFixed(0)}%`;
};

export const formatBattery = (level: number): string => {
  return `${Math.round(level)}%`;
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const getStatusColor = (
  value: number,
  type: 'temperature' | 'humidity' | 'battery'
): string => {
  if (type === 'temperature') {
    if (value >= 28 && value <= 32) return '#10b981'; // Good
    if (value >= 25 && value <= 35) return '#f59e0b'; // Warning
    return '#ef4444'; // Critical
  }

  if (type === 'humidity') {
    if (value >= 50 && value <= 80) return '#10b981'; // Good
    if (value >= 40 && value <= 90) return '#f59e0b'; // Warning
    return '#ef4444'; // Critical
  }

  if (type === 'battery') {
    if (value >= 70) return '#10b981'; // Good
    if (value >= 40) return '#f59e0b'; // Warning
    return '#ef4444'; // Critical
  }

  return '#888888';
};

export const calculateRemainingBatteryDays = (
  batteryLevel: number,
  drainRatePerDay: number = 10
): number => {
  return Math.ceil(batteryLevel / drainRatePerDay);
};
