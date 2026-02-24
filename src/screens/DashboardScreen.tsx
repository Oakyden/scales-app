import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { useDeviceStore } from '../store/useDeviceStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { mockDeviceService } from '../services/mockDeviceService';
import { notificationService } from '../services/notificationService';
import DeviceSwitcher from '../components/DeviceSwitcher';
import CameraCard from '../components/cards/CameraCard';
import BatteryCard from '../components/cards/BatteryCard';
import StatusCardsRow from '../components/cards/StatusCardsRow';
import MetricsGrid from '../components/cards/MetricsGrid';
import TrendGraphCard from '../components/cards/TrendGraphCard';
import ScAIlesCard from '../components/cards/ScAIlesCard';
import NotificationBanner from '../components/NotificationBanner';

export default function DashboardScreen() {
  const {
    devices,
    selectedDeviceId,
    setDevices,
    setSelectedDeviceId,
    setTrendData,
    setAlerts,
    loading,
  } = useDeviceStore();

  const { notifications, addNotification, removeNotification } =
    useNotificationStore();

  const selectedDevice = devices.find((d) => d.id === selectedDeviceId);

  // Initialize devices on mount
  useEffect(() => {
    const initializeDevices = async () => {
      try {
        // Request notification permissions but don't block if it fails
        try {
          await Notifications.requestPermissionsAsync();
        } catch (error) {
          console.log('Notifications permission error (continuing anyway):', error);
        }

        const devicesData = await mockDeviceService.getDevices();
        setDevices(devicesData);
        if (devicesData.length > 0) {
          setSelectedDeviceId(devicesData[0].id);
        }

        // Load trend data and alerts
        const trendData = await mockDeviceService.getTrendData();
        setTrendData(trendData);

        const alerts = await mockDeviceService.getAlerts();
        setAlerts(alerts);
      } catch (error) {
        console.error('Failed to initialize devices:', error);
      }
    };

    initializeDevices();
  }, []);

  if (!selectedDevice) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No devices found</Text>
        <StatusBar barStyle="light-content" />
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>Hibernaculum</Text>
              <Text style={styles.subtitle}>Environmental Monitor</Text>
            </View>
            <TouchableOpacity
              style={styles.testButton}
              onPress={() => {
                addNotification({
                  title: 'Test Alert',
                  message: 'Temperature alert: 34.2°C (above safe range)',
                  type: 'warning',
                });
              }}
            >
              <Text style={styles.testButtonText}>🔔 Test</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Device Switcher */}
        <DeviceSwitcher
          devices={devices}
          selectedDeviceId={selectedDeviceId}
          onSelectDevice={setSelectedDeviceId}
        />

        {/* Device Info */}
        <View style={styles.deviceInfo}>
          <Text style={styles.deviceName}>{selectedDevice.name}</Text>
          <Text style={styles.deviceType}>
            {selectedDevice.enclosureType} • {selectedDevice.housingType}
          </Text>
        </View>

        {/* Camera Feed */}
        <CameraCard />

        {/* Battery & Status Cards */}
        <BatteryCard batteryLevel={selectedDevice.batteryLevel} />
        <StatusCardsRow device={selectedDevice} />

        {/* Current Metrics */}
        <MetricsGrid
          temperature={selectedDevice.currentTemperature}
          humidity={selectedDevice.currentHumidity}
        />

        {/* Trend Graph */}
        <TrendGraphCard />

        {/* scAIles Card */}
        <ScAIlesCard deviceId={selectedDevice.id} />

        {/* Footer spacing */}
        <View style={styles.footer} />
      </View>
      </ScrollView>

      {/* Notification Banners */}
      {notifications.map((notification) => (
        <NotificationBanner
          key={notification.id}
          title={notification.title}
          message={notification.message}
          type={notification.type}
          duration={notification.duration}
          onDismiss={() => removeNotification(notification.id)}
        />
      ))}

      <StatusBar barStyle="light-content" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
    marginTop: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  testButton: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  testButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
  },
  deviceInfo: {
    marginBottom: 16,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  deviceType: {
    fontSize: 12,
    color: '#666',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 50,
  },
  footer: {
    height: 32,
  },
});
