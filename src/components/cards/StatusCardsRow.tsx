import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { Device } from '../../types';
import { LinearGradient } from 'expo-linear-gradient';

interface StatusCardsRowProps {
  device: Device;
}

export default function StatusCardsRow({ device }: StatusCardsRowProps) {
  const [heaterEnabled, setHeaterEnabled] = React.useState(device.heaterState);
  const [fanEnabled, setFanEnabled] = React.useState(device.fanState);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Heater Card */}
        <LinearGradient
          colors={['#1a1a1a', '#0a0a0a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, styles.flex]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Heater</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: heaterEnabled ? '#7f1d1d' : '#1f2937',
                },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  { color: heaterEnabled ? '#fca5a5' : '#666' },
                ]}
              >
                {heaterEnabled ? 'ON' : 'OFF'}
              </Text>
            </View>
          </View>

          <View style={styles.switchContainer}>
            <Switch
              value={heaterEnabled}
              onValueChange={setHeaterEnabled}
              trackColor={{ false: '#2a2a2a', true: '#f59e0b33' }}
              thumbColor={heaterEnabled ? '#f59e0b' : '#666'}
            />
          </View>

          <Text style={styles.description}>
            {heaterEnabled ? 'Heating Active' : 'Heating Idle'}
          </Text>
        </LinearGradient>

        {/* Fan Card */}
        <LinearGradient
          colors={['#1a1a1a', '#0a0a0a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, styles.flex]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Fan</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: fanEnabled ? '#1e3a8a' : '#1f2937',
                },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  { color: fanEnabled ? '#93c5fd' : '#666' },
                ]}
              >
                {fanEnabled ? 'ON' : 'OFF'}
              </Text>
            </View>
          </View>

          <View style={styles.switchContainer}>
            <Switch
              value={fanEnabled}
              onValueChange={setFanEnabled}
              trackColor={{ false: '#2a2a2a', true: '#3b82f633' }}
              thumbColor={fanEnabled ? '#3b82f6' : '#666'}
            />
          </View>

          <Text style={styles.description}>
            {fanEnabled ? 'Ventilating' : 'Humidity Stable'}
          </Text>
        </LinearGradient>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  flex: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  switchContainer: {
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  description: {
    fontSize: 11,
    color: '#666',
  },
});
