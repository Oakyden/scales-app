# 🦎 Hibernaculum Monitoring App

A React Native mobile application for monitoring and managing connected hibernaculum devices for reptiles and other animals.

This app allows owners to remotely monitor environmental conditions, view live infrared camera feeds, and eventually use AI-driven temperature scheduling via **scAIles**.

Built using:
- React Native
- TypeScript
- React Native Reusables (https://reactnativereusables.com/)
- React Navigation
- Victory Native / React Native Chart Kit (for graphs)

---

# 🎯 Purpose

The app provides a real-time dashboard for users who want to:

- View live infrared footage inside the hibernaculum
- Monitor temperature and humidity
- Check battery life of the device
- See whether heating and ventilation systems are active
- Track 7-day environmental trends
- Configure AI-powered climate replication (scAIles)

The goal is to create a clean, modern, investor-ready IoT companion app.

---

# 🧠 Core Features

## 1️⃣ Live Infrared Camera Feed

- Displays a live infrared image or video feed from inside the hibernaculum
- Designed to support:
  - Static demo image (MVP)
  - Live MJPEG/RTSP feed (future)
- Optional overlays:
  - “LIVE” badge
  - Timestamp
  - Recording indicator

Implemented using:
- `Card`
- `Image`
- `Badge`

---

## 2️⃣ Battery Profile

Displays:
- Current battery percentage
- Visual progress bar
- Estimated remaining time (future enhancement)

Components:
- `Card`
- `Progress`

Future:
- Charging indicator
- Low battery alert banner

---

## 3️⃣ Heater Status

Shows:
- Whether heating element is ON or OFF
- Switch control (if manual override allowed)
- Status badge (“Heating Active”, “Heating Idle”)

Logic:
- Heater automatically activates if temperature drops below thermostat threshold
- Manual override optional

Components:
- `Card`
- `Switch`
- `Badge`
- `Separator`

---

## 4️⃣ Fan Status

Shows:
- Whether humidity-triggered fan is ON or OFF
- Status badge (“Ventilating”, “Humidity Stable”)

Logic:
- Fan activates automatically when humidity > 90%
- Manual override optional

Components:
- `Card`
- `Switch`
- `Badge`

---

## 5️⃣ Live Temperature & Humidity

Displays:
- Current temperature (°C)
- Current humidity (%)
- Clean metric cards
- Large readable values for quick glance

Components:
- `Card`
- Grid layout

---

## 6️⃣ 7-Day Trend Graph

Displays:
- Temperature fluctuations over 7 days
- Humidity fluctuations over 7 days
- Toggle between datasets

Planned:
- Segmented control for:
  - Temperature
  - Humidity

Libraries:
- `victory-native`
  OR
- `react-native-chart-kit`

Wrapped in:
- `Card`

---

## 7️⃣ scAIles (AI Climate Engine)

Premium AI feature allowing:

- Pre-programmed temperature schedules
- Wild climate replication
- Geographic simulation
- Seasonal simulation

Example:
If animal is from Tasmania, system replicates temperature curve for specific month.

UI:
- Dedicated AI-themed card
- Gradient styling
- CTA button: “Configure Climate”

Future:
- AI-generated summaries
- Adaptive adjustments
- Predictive environmental modeling

---

# 📱 UX Architecture

Instead of left-side numbered tabs, the redesigned UX includes:

## Device Switching

Users can connect multiple hibernaculums.

Implemented as:
- Horizontal device selector (Tabs)
  OR
- Bottom Sheet device picker

Each device shows:
- Name (e.g., Bruce, Sheila)
- Mini temperature preview
- Status indicator (green/yellow/red)

---

# 🧱 Component Architecture

## Folder Structure

src/
├── components/
│ ├── cards/
│ ├── ui/
│ ├── charts/
│ └── layout/
├── screens/
├── navigation/
└── theme/



---

## Key Reusable Components

### Layout
- `Screen`
- `ScrollArea`
- `Section`

### Cards
- `CameraCard`
- `BatteryCard`
- `StatusCard`
- `MetricsGrid`
- `TrendGraphCard`
- `ScAIlesCard`

### UI
- `Switch`
- `Badge`
- `Progress`
- `Tabs`
- `SegmentedControl`
- `Separator`
- `Sheet`

---

# 🎨 Design System Direction

Dark mode focused (recommended for infrared theme).

### Colors
- Background: Near-black
- Cards: Charcoal
- Accent: Warm amber
- Success: Green
- Warning: Amber
- Critical: Red

Design Goals:
- Clean
- Scientific
- Modern
- Investor-grade polish

---

# 📊 Dashboard Layout
Device Switcher
Enclosure + Housing Type

[ Infrared Camera Card ]

[ Battery + Heater + Fan Status Card ]

[ Temperature | Humidity Metrics ]

[ 7-Day Graph Card ]

[ scAIles AI Card ]


Fully scrollable.

---

# 🔔 Future Enhancements

- Push notifications
- Event timeline
- Automatic alerts
- Remote firmware updates
- Subscription AI climate plans
- Historical export (CSV / PDF)
- Admin dashboard (web)

---

# 💡 Technical Considerations

- WebSocket or polling for live data
- Optimistic UI for control toggles
- Offline caching
- Device authentication
- Secure token handling
- Role-based access (future)

---

# 🚀 Strategic Positioning

This app represents:

- IoT hardware integration
- Animal welfare technology
- Subscription AI opportunity
- Scalable multi-device ecosystem

Potential revenue:
- Hardware sales
- Premium AI subscriptions (scAIles)
- Data-driven animal care analytics

---

# 🧪 Demo Mode

For investor demos:
- Use static infrared image
- Mock temperature/humidity data
- Simulated 7-day dataset
- Simulated alerts

This ensures reliability during presentations.

---

# 📌 Status

MVP Dashboard:
- UI complete
- Mock data enabled
- Graph rendering functional

Next Phase:
- Hardware integration
- Real-time data streaming
- AI scheduling engine
