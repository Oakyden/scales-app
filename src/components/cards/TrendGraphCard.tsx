import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDeviceStore } from '../../store/useDeviceStore';

type DataType = 'temperature' | 'humidity';

export default function TrendGraphCard() {
  const [activeTab, setActiveTab] = useState<DataType>('temperature');
  const { trendData, loading } = useDeviceStore();

  if (loading) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#1a1a1a', '#0a0a0a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          <ActivityIndicator size="large" color="#f59e0b" />
        </LinearGradient>
      </View>
    );
  }

  // Aggregate data for simple visualization
  const chartData = trendData.map((point) => ({
    x: point.timestamp.getHours(),
    y: activeTab === 'temperature' ? point.temperature : point.humidity,
    timestamp: point.timestamp,
  }));

  // Get min/max for chart range
  const yValues = chartData.map(d => d.y);
  const yMin = Math.floor(Math.min(...yValues) - 2);
  const yMax = Math.ceil(Math.max(...yValues) + 2);

  // Create bars for visualization
  const renderBars = () => {
    const bars: React.ReactNode[] = [];
    const barWidth = 4;
    const spacing = 2;
    const chartHeight = 150;
    const range = yMax - yMin;

    for (let i = 0; i < Math.min(chartData.length, 50); i++) {
      const value = chartData[i].y;
      const normalizedHeight = ((value - yMin) / range) * chartHeight;
      const color = activeTab === 'temperature' ? '#f59e0b' : '#3b82f6';

      bars.push(
        <View
          key={i}
          style={[
            styles.bar,
            {
              height: normalizedHeight,
              backgroundColor: color,
              width: barWidth,
              marginRight: spacing,
            },
          ]}
        />
      );
    }
    return bars;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#0a0a0a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.header}>
          <Text style={styles.title}>7-Day Trend</Text>
        </View>

        {/* Tab Control */}
        <View style={styles.tabs}>
          <View
            style={[
              styles.tab,
              activeTab === 'temperature' && styles.tabActive,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'temperature' && styles.tabTextActive,
              ]}
              onPress={() => setActiveTab('temperature')}
            >
              Temperature
            </Text>
          </View>
          <View
            style={[styles.tab, activeTab === 'humidity' && styles.tabActive]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'humidity' && styles.tabTextActive,
              ]}
              onPress={() => setActiveTab('humidity')}
            >
              Humidity
            </Text>
          </View>
        </View>

        {/* Simple Bar Chart */}
        {chartData.length > 0 ? (
          <View style={styles.chartContainer}>
            <View style={styles.barChart}>
              {renderBars()}
            </View>
            <View style={styles.chartAxis}>
              <Text style={styles.axisLabel}>
                Min: {Math.min(...yValues).toFixed(1)}{activeTab === 'temperature' ? '°C' : '%'} | Max: {Math.max(...yValues).toFixed(1)}{activeTab === 'temperature' ? '°C' : '%'}
              </Text>
            </View>
          </View>
        ) : (
          <Text style={styles.noData}>No data available</Text>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Last 7 days • Hourly updates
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
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  tabs: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  tabActive: {
    backgroundColor: '#f59e0b33',
    borderWidth: 1,
    borderColor: '#f59e0b',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
  tabTextActive: {
    color: '#f59e0b',
  },
  chartContainer: {
    marginBottom: 16,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 150,
    marginBottom: 8,
    backgroundColor: '#0f0f0f',
    borderRadius: 8,
    padding: 8,
  },
  bar: {
    borderRadius: 2,
  },
  chartAxis: {
    paddingHorizontal: 8,
  },
  axisLabel: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
  noData: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    paddingVertical: 20,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#2a2a2a',
    paddingTop: 12,
  },
  footerText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
});
