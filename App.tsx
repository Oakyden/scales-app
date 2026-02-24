import React from 'react';
import { View } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      <RootNavigator />
    </View>
  );
}
