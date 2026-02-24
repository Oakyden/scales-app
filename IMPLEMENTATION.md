# 🦎 Hibernaculum Monitoring App – First Draft Implementation

A fully-featured React Native Expo app for monitoring hibernaculum devices. This implementation includes a complete UI framework, mock data, state management, and real-time data visualization.

## 📋 Project Structure

```
src/
├── components/
│   ├── cards/
│   │   ├── CameraCard.tsx          # Infrared camera feed display
│   │   ├── BatteryCard.tsx         # Battery status & progress
│   │   ├── StatusCardsRow.tsx      # Heater & Fan controls
│   │   ├── MetricsGrid.tsx         # Temperature & Humidity display
│   │   ├── TrendGraphCard.tsx      # 7-day trend visualization
│   │   └── ScAIlesCard.tsx         # Premium AI climate feature
│   └── DeviceSwitcher.tsx          # Multi-device selector
├── screens/
│   └── DashboardScreen.tsx         # Main dashboard layout
├── navigation/
│   └── RootNavigator.tsx           # React Navigation setup
├── store/
│   └── useDeviceStore.ts           # Zustand state management
├── services/
│   ├── mockDeviceService.ts        # Mock API for demo data
│   ├── userService.ts              # User authentication/profile
│   └── notificationService.ts      # Push notifications
├── hooks/
│   └── useDevicePolling.ts         # Custom polling hook
├── utils/
│   └── formatting.ts               # Utility functions
├── constants/
│   └── theme.ts                    # Design tokens & colors
└── types/
    └── index.ts                    # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. **Install dependencies:**
   ```bash
   cd /Users/alanoakden/Documents/Repositories/scales-app
   npm install
   ```

2. **Start Expo development server:**
   ```bash
   npm start
   ```

3. **Run on simulator/device:**
   - **iOS:** Press `i` in terminal (requires Xcode)
   - **Android:** Press `a` in terminal (requires Android Studio)
   - **Web:** Press `w` in terminal

## 🎨 Features Implemented

### ✅ Core Dashboard
- **Device Switcher** – Horizontal carousel for multi-device support
- **Infrared Camera Card** – Placeholder for live thermal imaging
- **Battery Status** – Visual progress bar with status label
- **Heater/Fan Controls** – Toggle switches for device control
- **Temperature & Humidity Metrics** – Large readable values with thresholds
- **7-Day Trend Graph** – Victory Native chart with temperature/humidity toggle
- **scAIles Card** – Premium AI climate feature showcase

### ✅ State Management
- **Zustand Store** – Global device state, alerts, and trend data
- **Mock Device Service** – Realistic 7-day simulated data
- **Device Polling Hook** – Ready for real-time updates

### ✅ Design System
- **Dark Theme** – Optimized for infrared aesthetics
- **Gradient Cards** – LinearGradient components throughout
- **Color Palette** – Semantic colors (success, warning, danger)
- **Responsive Layout** – ScrollView-based adaptive design

### ✅ TypeScript
- Full type safety across components
- Comprehensive type definitions
- Service interfaces

## 🔌 Configuration

### Device Data
Edit mock data in `src/services/mockDeviceService.ts`:

```typescript
export const mockDevices: Device[] = [
  {
    id: 'device_001',
    name: 'Bruce',
    currentTemperature: 32.5,
    currentHumidity: 45,
    batteryLevel: 78,
    // ...
  }
];
```

### Colors & Theme
Customize in `src/constants/theme.ts`:

```typescript
export const colors = {
  primary: '#f59e0b',      // Amber
  secondary: '#7c3aed',    // Purple
  success: '#10b981',      // Green
  danger: '#ef4444',       // Red
};
```

## 📡 Future Integration Points

### Backend API
Replace `mockDeviceService` with real API calls:

```typescript
// src/services/deviceService.ts (future)
export const apiClient = axios.create({
  baseURL: 'https://api.hibernaculum.io',
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
});
```

### WebSocket Real-Time Updates
```typescript
// For live temperature/humidity streams
const ws = new WebSocket('wss://api.hibernaculum.io/devices/device_001');
```

### Push Notifications
Already integrated via `notificationService.ts`:

```typescript
await notificationService.sendLocalNotification(
  'High Temperature Alert',
  'Temperature exceeds safe range'
);
```

## 🧪 Demo Mode

The app runs in **demo mode by default** with:
- 2 sample devices (Bruce & Sheila)
- Realistic 7-day trend data
- Simulated alerts
- Mock temperature/humidity updates

Perfect for investor presentations without network connectivity.

## 📦 Dependencies

### Core
- `expo`: React Native framework
- `react-native`: Native components
- `react-navigation`: Navigation framework

### UI
- `expo-linear-gradient`: Gradient backgrounds
- `react-native-reanimated`: Smooth animations

### Data Visualization
- `victory-native`: Trend graphs

### State Management
- `zustand`: Lightweight store

### Utilities
- `expo-notifications`: Push notifications
- `expo-constants`: App configuration

## 🛠 Scripts

```bash
npm start              # Start development server
npm run ios           # Run on iOS simulator
npm run android       # Run on Android emulator
npm run web           # Run on web browser
npm run lint          # Check code style
npm run type-check    # TypeScript validation
```

## 🎯 Next Steps

1. **Backend Integration**
   - Replace mock data service with real API calls
   - Set up WebSocket connection for live updates

2. **Authentication**
   - Add login/signup screens
   - JWT token management

3. **Additional Screens**
   - Analytics dashboard
   - Alert history
   - Device settings
   - User profile

4. **Hardware Integration**
   - Firmware update mechanism
   - Device pairing flow

5. **Testing**
   - Unit tests (Jest)
   - Component tests (React Native Testing Library)
   - E2E tests (Detox)

## 📱 Supported Platforms

- iOS 13.0+
- Android 8.0+
- Web (via Expo Web)

## 🔐 Security Considerations

- Environment variables for API keys
- Secure token storage (Expo SecureStore)
- Encrypted device communication
- CORS handling for backend

## 📄 License

Proprietary – Hibernaculum System

---

**Built with ❤️ using Expo & React Native**

For detailed architecture docs, see [ARCHITECTURE.md](ARCHITECTURE.md) and [AGENTS.md](AGENTS.md)
