# CycleFit - Mobile Application

CycleFit is a modern, high-performance cycling tracker built with React Native and Expo. It allows users to track their rides in real-time, visualize their routes on an interactive map, and monitor key metrics like speed, distance, and calories burned.

## 🚀 Features

- **Real-time Tracking**: Live monitoring of speed, distance, duration, and calories.
- **Interactive Maps**: Live route drawing on a map using `react-native-maps`.
- **Ride History**: Automatically saves ride data to a persistent history log.
- **Smooth Animations**: High-performance UI transitions powered by `react-native-reanimated`.
- **Tactile Feedback**: Enhanced user experience with `expo-haptics`.
- **Responsive Styling**: Beautiful, modern UI built with NativeWind (Tailwind CSS).
- **Persistent State**: Reliable data management using Zustand and AsyncStorage.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) / [React Native](https://reactnative.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Maps**: [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- **Location**: [Expo Location](https://docs.expo.dev/versions/latest/sdk/location/)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)

## 📁 Project Structure

```text
my-app/
├── app/                 # Expo Router file-based navigation
│   ├── (tabs)/          # Main tab-based screens (Home, Ride, History, Profile)
│   ├── _layout.tsx      # Root layout configuration
│   └── summary.tsx      # Post-ride summary screen
├── src/
│   ├── components/      # Reusable UI components (MetricCard, StatPill, etc.)
│   ├── hooks/           # Custom React hooks (useRideTracking)
│   ├── store/           # Zustand state management (rideStore)
│   └── utils/           # Utility functions (Haversine formula, formatters)
├── assets/              # Static assets (images, fonts, icons)
└── tailwind.config.js   # Tailwind CSS configuration
```

## 🏁 Getting Started

### Prerequisites

- Node.js (LTS)
- npm or yarn
- Expo Go app on your mobile device (or an emulator)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/adi-de9/Cycle_Fit-Mobile-app.git
   cd Cycle_Fit-Mobile-app/my-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Scan the QR code with Expo Go (Android) or the Camera app (iOS) to run the app.

## 📱 Screenshots

*(Add screenshots here once available)*

## 📄 License

This project is private and for educational purposes.
