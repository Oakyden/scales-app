import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ScAIlesCardProps {
  deviceId: string;
}

export default function ScAIlesCard({ deviceId }: ScAIlesCardProps) {
  const handleConfigureClimate = () => {
    Alert.alert(
      'scAIles Configuration',
      'Select your animal\'s region and season to replicate natural climate patterns.\n\nPro Feature Coming Soon!',
      [
        {
          text: 'Learn More',
          onPress: () => console.log('Learn more about scAIles'),
        },
        {
          text: 'Dismiss',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#7c3aed33', '#1a1a1a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🧠 PRO</Text>
        </View>

        <Text style={styles.title}>scAIles Climate Engine</Text>
        <Text style={styles.subtitle}>
          AI-powered climate replication for natural animal behaviour
        </Text>

        <View style={styles.features}>
          <FeatureItem text="Geographic climate simulation" />
          <FeatureItem text="Seasonal temperature curves" />
          <FeatureItem text="Adaptive humidity control" />
          <FeatureItem text="Natural day/night cycles" />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleConfigureClimate}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#8b5cf6', '#7c3aed']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Configure Climate</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Premium feature • Available on Pro plan
        </Text>
      </LinearGradient>
    </View>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureBullet}>✓</Text>
      <Text style={styles.featureText}>{text}</Text>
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
    borderColor: '#7c3aed66',
    overflow: 'hidden',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#7c3aed',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 16,
    lineHeight: 18,
  },
  features: {
    marginBottom: 16,
    gap: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  featureBullet: {
    fontSize: 14,
    color: '#8b5cf6',
    marginTop: 2,
  },
  featureText: {
    fontSize: 12,
    color: '#ccc',
    flex: 1,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  buttonGradient: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  footer: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
});
