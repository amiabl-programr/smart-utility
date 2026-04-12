# 📱 Productivity App

A clean, minimal productivity app built with **React Native (Expo)** featuring a To-Do list, Notes, and a Unit Converter — with full dark/light mode support.

---

## ✨ Features

- **To-Do** — Add tasks grouped by Today/Upcoming, check off and delete with a long press
- **Notes** — Create and edit notes with auto-save and a formatting toolbar
- **Converter** — Convert Length, Temperature, Weight, and Speed with recent history
- **Dark / Light Mode** — Toggle from the home screen, powered by Zustand
- **Quick Actions** — FAB on home screen for instant access to any feature

---

## 📸 Screenshots

> _Add your screenshots here_

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| [Expo](https://expo.dev) | Framework & build tooling |
| [Expo Router v4](https://expo.github.io/router) | File-based navigation |
| [Zustand](https://zustand-demo.pmnd.rs) | Global state management |
| [@expo/vector-icons](https://icons.expo.fyi) | Ionicons + MaterialCommunityIcons |
| TypeScript | Type safety throughout |

---

## 📁 Folder Structure

```
ProductivityApp/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root Stack navigator
│   ├── index.tsx           # Home screen
│   ├── todo.tsx            # To-Do screen
│   ├── converter.tsx       # Converter screen
│   └── notes/
│       ├── index.tsx       # Notes list
│       └── edit.tsx        # Note editor
│
├── components/
│   └── ScreenHeader.tsx    # Shared header with back button
│
├── src/
│   ├── hooks/
│   │   └── useTheme.ts     # Theme hook
│   ├── store/
│   │   └── useAppStore.ts  # Zustand store
│   └── theme/
│       └── colors.ts       # Dark & light theme tokens
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo Go app on your phone **or** an Android/iOS simulator

### Installation

```bash
git clone https://github.com/amiabl-programr/hng14-stage0-smart-utility-app.git
cd productivity-app
npm install
npx expo start
```

Scan the QR code with Expo Go or press `i` / `a` for a simulator.

---

## 📦 Building

### APK (Android)

```bash
# Cloud build via EAS (recommended)
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

```bash
# Local build (requires Android Studio)
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
```

### iOS

```bash
eas build -p ios --profile preview
```

---

## 🎨 Theming

The app ships with a dark and light theme defined in `src/theme/colors.ts`. The active theme is stored in Zustand and toggled via the sun/moon icon on the home screen. Every screen consumes it through the `useTheme()` hook.

---
