import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface MetricsGridProps {
  temperature: number;
  humidity: number;
}

export default function MetricsGrid({
  temperature,
  humidity,
}: MetricsGridProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Temperature Card */}
        <LinearGradient
          colors={['#1a1a1a', '#0a0a0a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, styles.flex]}
        >
          <Text style={styles.label}>Temperature</Text>
          <Text style={styles.value}>{temperature}°C</Text>
          <Text style={styles.range}>Optimal: 28-32°C</Text>
        </LinearGradient>

        {/* Humidity Card */}
        <LinearGradient
          colors={['#1a1a1a', '#0a0a0a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, styles.flex]}
        >
          <Text style={styles.label}>Humidity</Text>
          <Text style={styles.value}>{humidity}%</Text>
          <Text style={styles.range}>Optimal: 50-80%</Text>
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
    flex: 1,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'center',
  },
  flex: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
    fontWeight: '500',
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: '#f59e0b',
    marginBottom: 8,
  },
  range: {
    fontSize: 10,
    color: '#666',
  },
});
