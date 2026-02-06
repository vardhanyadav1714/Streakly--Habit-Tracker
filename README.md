# Streakly – Habit Tracking, Simplified 🚀

[![Play Store](https://img.shields.io/badge/Google_Play-410099?style=for-the-badge&logo=google-play&logoColor=white)](https://play.google.com/store/apps/details?id=in.innovatixhub.streakly)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)

**Streakly** is a high-performance, aesthetically pleasing habit tracker designed to help users build consistency and achieve their goals. Built with a focus on buttery-smooth UX and offline-first reliability, it empowers users to stay motivated through visual streaks and smart reminders.

## ✨ Features

- **🎯 Personalised Habits**: Create daily habits or custom schedules (specific days of the week).
- **🔥 Streak System**: Visualise progress with current and longest streak tracking for every habit.
- **🔔 Smart Notifications**: 
  - **Timed Reminders**: Gentle nudges at specific times.
  - **Interval Reminders**: Periodic check-ins to keep you on track.
- **🌓 Dynamic Themes**: Full support for Light, Dark, and System-based themes with premium gradients.
- **🎉 Interactive UX**: Haptic feedback, smooth animations (Reanimated), and confetti celebrations on task completion.
- **💾 Offline-First**: Instant data persistence using Zustand and AsyncStorage—no internet required.
- **📊 Progress Visuals**: Real-time progress bars and daily completion stats.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) / [React Native](https://reactnative.dev/)
- **Language**: TypeScript
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: Vanilla Stylesheet with dynamic theme tokens
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) & [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/)
- **Icons**: [Lucide React Native](https://lucide.dev/)
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Local Storage**: [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)

## 🚀 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/streakly.git
   cd streakly
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device**
   - Scan the QR code using Expo Go (Android) or the Camera app (iOS).

## 📂 Project Structure

```text
├── app/               # Expo Router file-based navigation
├── components/        # Reusable UI components (Cards, Modals, etc.)
├── constants/         # Theme tokens (Colors, Spacing, Shadows)
├── hooks/             # Custom React hooks (Theme, Notifications)
├── services/          # API/Feature services (Notifications logic)
├── store/             # Global state management (Zustand)
└── assets/            # Branding, icons, and fonts
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for better habits.

