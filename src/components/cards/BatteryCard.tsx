import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface BatteryCardProps {
  batteryLevel: number;
}

export default function BatteryCard({ batteryLevel }: BatteryCardProps) {
  const getStatusColor = (level: number) => {
    if (level >= 70) return '#10b981';
    if (level >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getStatusLabel = (level: number) => {
    if (level >= 70) return 'Good';
    if (level >= 40) return 'Fair';
    return 'Critical';
  };

  const statusColor = getStatusColor(batteryLevel);
  const progressWidth = (batteryLevel / 100) * (Dimensions.get('window').width - 64);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#0a0a0a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.header}>
        <View>
            <Text style={styles.title}>Battery Level</Text>
            <Text style={styles.batteryPercent}>{batteryLevel}%</Text>
          </View>
          <Text style={[styles.status, { color: statusColor }]}>
            {getStatusLabel(batteryLevel)}
          </Text>
        </View>

        <View style={styles.progressBackground}>
          <LinearGradient
            colors={[statusColor, statusColor]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.progressBar, { width: `${batteryLevel}%` }]}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.estimate}>
            Est. {Math.ceil((batteryLevel / 100) * 7)} days remaining
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  batteryPercent: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  status: {
    fontSize: 13,
    fontWeight: '600',
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#2a2a2a',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  estimate: {
    fontSize: 11,
    color: '#666',
  },
});
