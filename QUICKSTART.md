# 🚀 Quick Start Guide

## Project Initialization Complete ✓

All dependencies have been installed. The Hibernaculum Monitoring App is ready to run!

## Run the App

### Start Development Server
```bash
cd /Users/alanoakden/Documents/Repositories/scales-app
npm start
```

### Run on Simulator/Device
Once the dev server is running, press:
- **`i`** for iOS (requires Xcode)
- **`a`** for Android (requires Android Studio)  
- **`w`** for Web browser

## Project Structure Summary

```
scales-app/
├── src/
│   ├── screens/
│   │   └── DashboardScreen.tsx      ← Main app screen
│   ├── components/
│   │   ├── DeviceSwitcher.tsx       ← Multi-device selector
│   │   └── cards/
│   │       ├── CameraCard.tsx       ← Infrared feed
│   │       ├── BatteryCard.tsx      ← Battery status
│   │       ├── StatusCardsRow.tsx   ← Heater & Fan controls
│   │       ├── MetricsGrid.tsx      ← Temp & Humidity display
│   │       ├── TrendGraphCard.tsx   ← 7-day trends chart
│   │       └── ScAIlesCard.tsx      ← AI feature showcase
│   ├── store/
│   │   └── useDeviceStore.ts        ← Zustand state management
│   ├── services/
│   │   ├── mockDeviceService.ts     ← Mock API data
│   │   └── userService.ts           ← User auth mock
│   ├── navigation/
│   │   └── RootNavigator.tsx        ← React Navigation setup
│   ├── types/
│   │   └── index.ts                 ← Type definitions
│   ├── constants/
│   │   └── theme.ts                 ← Design tokens
│   ├── hooks/
│   │   └── useDevicePolling.ts      ← Custom hooks
│   └── utils/
│       └── formatting.ts            ← Utility functions
├── App.tsx                          ← Root component
├── app.json                         ← Expo config
├── package.json                     ← Dependencies
├── tsconfig.json                    ← TypeScript config
├── babel.config.js                  ← Babel config
└── metro.config.js                  ← Metro config
```

## Features Implemented

✅ **Dashboard UI**
- Device switcher with status indicators
- Infrared camera placeholder
- Battery status with progress bar
- Heater/Fan toggle controls
- Real-time temperature & humidity metrics
- 7-day trend visualization
- scAIles AI premium feature card

✅ **State Management**
- Zustand store for global device state
- Mock device service with realistic data
- Alert management
- Trend data aggregation

✅ **Design System**
- Dark theme optimized for infrared
- LinearGradient cards
- Semantic colors (success, warning, danger)
- Responsive layout
- TypeScript throughout

## Demo Data

The app comes with two sample devices:
- **Bruce** – Glass Terrarium, Desert housing
- **Sheila** – Wooden Vivarium, Tropical housing

Both have realistic mock data including:
- Current temperature & humidity
- Battery levels
- 7-day trend data
- Simulated alerts

## Next Steps

### 1. Backend Integration
Replace mock service with real API:
```typescript
// src/services/deviceService.ts (future)
const API_BASE = 'https://api.hibernaculum.io';
const devices = await fetch(`${API_BASE}/devices`);
```

### 2. WebSocket Real-Time Updates
```typescript
const ws = new WebSocket('wss://api.hibernaculum.io/devices/device_001');
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  useDeviceStore.updateDevice(data);
};
```

### 3. Additional Screens
- Analytics dashboard
- Alert history
- Device settings
- User profile/authentication

### 4. Push Notifications
Already hooked up via `notificationService.ts`

### 5. Hardware Integration
- Device pairing flow
- Firmware updates
- Offline fallback logic

## Useful Commands

```bash
npm start              # Start dev server
npm run ios           # Run on iOS simulator
npm run android       # Run on Android emulator
npm run web           # Run on web browser
npm run lint          # Check code style
npm run type-check    # TypeScript validation
```

## Architecture Notes

- **State:** Zustand for simple, flexible state management
- **Navigation:** React Navigation (native stack)
- **UI:** React Native native components + LinearGradient
- **Charts:** Custom bar chart (no victory-native complexity)
- **Types:** Full TypeScript for safety and IDE support

## Demo Mode

The app runs in **100% offline demo mode** by default. Perfect for:
- Investor presentations
- Development without network
- Testing UI flows
- Demos at trade shows

Simply swap the mock service with real API when backend is ready.

## File Size & Performance

- Minimal dependencies (Expo optimized)
- All assets are generated/mocked
- Tree-shakeable component imports
- Ready for production build

## Support

For detailed architecture, see:
- [ARCHITECTURE.md](ARCHITECTURE.md) – System design
- [AGENTS.md](AGENTS.md) – AI agent specs
- [IMPLEMENTATION.md](IMPLEMENTATION.md) – Implementation guide

---

**Happy coding! 🦎**

Build something amazing with Hibernaculum.
