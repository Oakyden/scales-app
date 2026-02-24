# 📐 Hibernaculum App – System Architecture

This document describes the technical architecture for the Hibernaculum Monitoring App.

The system consists of:

1. IoT Hardware Device
2. Cloud Backend
3. Mobile Application (React Native)
4. AI Engine (scAIles)

---

# 🏗 High-Level Architecture
Hibernaculum Device
↓
IoT Gateway / Firmware
↓
Secure API (REST / WebSocket)
↓
Cloud Backend
↓
Mobile App (React Native)


---

# 🧱 1. IoT Device Layer

The physical hibernaculum contains:

- Temperature sensor
- Humidity sensor
- Heating element (thermostat-controlled)
- Ventilation fan (humidity-triggered)
- Infrared camera
- Battery monitoring module
- Microcontroller (e.g. ESP32 / Raspberry Pi)

## Device Responsibilities

- Sample sensor data (e.g. every 30 seconds)
- Trigger heater/fan via threshold logic
- Capture infrared camera frames
- Report:
  - Temperature
  - Humidity
  - Battery level
  - Heater state
  - Fan state
- Maintain offline safety fallback

---

# ☁️ 2. Backend Architecture

Recommended stack:

- Node.js (NestJS or Express)
- PostgreSQL
- Redis (optional caching)
- WebSockets for real-time updates
- JWT-based authentication

## API Responsibilities

### REST Endpoints

- GET /devices
- GET /devices/:id/status
- GET /devices/:id/history
- POST /devices/:id/override
- POST /devices/:id/ai-config

### Real-Time

- WebSocket channel per device
- Push:
  - Temperature updates
  - Humidity updates
  - Device alerts

---

# 📊 Data Model

## Device

- id
- name
- enclosureType
- housingType
- batteryLevel
- heaterState
- fanState

## Reading

- id
- deviceId
- temperature
- humidity
- timestamp

## Alert

- id
- deviceId
- type
- message
- timestamp

## AIProfile (scAIles)

- id
- deviceId
- region
- month
- scheduleConfig
- isActive

---

# 📱 3. Mobile App Architecture

Built with:

- React Native
- TypeScript
- React Native Reusables
- React Navigation
- Victory Native / Chart Kit

---

# 📂 Frontend Structure
src/
├── components/
│ ├── cards/
│ ├── ui/
│ ├── charts/
│ └── layout/
├── screens/
│ ├── DashboardScreen.tsx
│ ├── DeviceScreen.tsx
│ ├── AnalyticsScreen.tsx
│ └── ScAIlesScreen.tsx
├── navigation/
├── hooks/
├── services/
└── store/


---

# 🧠 State Management

Recommended:

- Zustand OR Redux Toolkit

State slices:

- deviceSlice
- readingsSlice
- aiSlice
- authSlice

---

# 🔄 Data Flow

1. App loads device list
2. User selects device
3. WebSocket connects to device channel
4. Live updates push into state
5. UI re-renders via reactive store

---

# 📊 Graph Rendering

7-day data fetched via:

GET /devices/:id/history?range=7d

Graph library renders:

- Temperature line
- Humidity line
- Toggle via segmented control

---

# 🔐 Security Model

- JWT authentication
- Device-level access control
- Encrypted device-to-server communication
- Signed firmware updates

---

# 🧠 4. scAIles AI Engine

Future AI architecture:

User selects region + month
↓
Climate dataset retrieved
↓
AI generates temperature curve
↓
Schedule pushed to device
↓
Device adjusts heater threshold dynamically


AI may use:

- Historical climate APIs
- Seasonal pattern modeling
- Reinforcement feedback loop

---

# 🔔 Alerts Architecture

Triggers:

- Humidity > 90%
- Temp outside safe range
- Battery < 20%
- Device offline

Flow:

Device → Backend → Push Notification → App Alert Banner

---

# 📈 Scalability Considerations

- Multi-device per user
- Multi-user per device (future)
- Role-based access
- Subscription gating for scAIles
- Cloud auto-scaling

---

# 🚀 Deployment Strategy

Backend:
- Dockerized
- Deployed via AWS ECS / Fly.io / Railway

Mobile:
- Expo EAS build
- OTA updates via Expo Updates

---

# 🧪 Demo Mode

For investor demos:

- Mock sensor data
- Simulated 7-day dataset
- Static infrared image
- Simulated alerts
- Mock AI schedule

Ensures stable offline demo.