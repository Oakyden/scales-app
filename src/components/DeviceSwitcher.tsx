import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Device } from '../types';

interface DeviceSwitcherProps {
  devices: Device[];
  selectedDeviceId: string | null;
  onSelectDevice: (deviceId: string) => void;
}

export default function DeviceSwitcher({
  devices,
  selectedDeviceId,
  onSelectDevice,
}: DeviceSwitcherProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {devices.map((device) => (
        <TouchableOpacity
          key={device.id}
          style={[
            styles.deviceButton,
            selectedDeviceId === device.id && styles.deviceButtonActive,
          ]}
          onPress={() => onSelectDevice(device.id)}
          activeOpacity={0.7}
        >
          <View style={styles.deviceCard}>
            <View style={styles.deviceHeader}>
              <Text style={styles.deviceName}>{device.name}</Text>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: device.isOnline ? '#10b981' : '#ef4444' },
                ]}
              />
            </View>

            <Text style={styles.temperature}>
              {device.currentTemperature}°C
            </Text>

            <View style={styles.deviceFooter}>
              <Text style={styles.deviceSubText}>
                H: {device.currentHumidity}%
              </Text>
              <Text style={styles.deviceSubText}>
                B: {device.batteryLevel}%
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  content: {
    paddingHorizontal: 0,
    gap: 12,
  },
  deviceButton: {
    minWidth: 150,
  },
  deviceButtonActive: {},
  deviceCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  deviceCardActive: {
    borderColor: '#f59e0b',
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  deviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  temperature: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f59e0b',
    marginBottom: 8,
  },
  deviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  deviceSubText: {
    fontSize: 11,
    color: '#666',
  },
});
