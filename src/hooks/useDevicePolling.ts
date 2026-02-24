import { useEffect } from 'react';
import { useDeviceStore } from '../store/useDeviceStore';

/**
 * Hook for polling device data at regular intervals
 */
export const useDevicePolling = (intervalMs: number = 30000) => {
  useEffect(() => {
    const interval = setInterval(() => {
      // Poll for device updates
      // In production, this would fetch real data
      console.log('Polling device data...');
    }, intervalMs);

    return () => clearInterval(interval);
  }, [intervalMs]);
};
