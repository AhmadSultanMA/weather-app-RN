# ⛅ Weather App (React Native CLI & Vite Web)

A modern, responsive Weather Application built with **React Native CLI**, **Vite**, and **React Native Web**, integrated with the **StormGlass REST API** using **Axios**.

## 🌟 Key Features

- 📍 **Location & Geocoding Search**: Search locations globally or pick preset coordinates.
- 🌡️ **Comprehensive Weather Metrics**: Air & water temperature, humidity, wind speed & direction, precipitation, cloud cover, and atmospheric pressure.
- 📊 **Hourly Forecast**: Dynamic horizontal hourly weather scroll view with status icons and indicators.
- ⚡ **Quota & Caching Management**: Built-in 30-minute local caching mechanism and daily API quota usage counter to optimize StormGlass API limit consumption.
- 📱 **Cross-Platform**: Operates seamlessly on both Mobile (Android/iOS via React Native CLI) and Web (via Vite + React Native Web).

## 🛠️ Tech Stack

- **Framework**: React 18 / React Native CLI (v0.76)
- **Web Bundler**: Vite 6
- **Styling & UI Components**: Lucide React Icons, Glassmorphism CSS / React Native Styles
- **HTTP Client**: Axios
- **Storage**: LocalStorage / Async Storage

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Android Studio / React Native environment (for Android build)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AhmadSultanMA/weather-app-RN.git
   cd weather-app-RN
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory based on `.env.example`:
   ```env
   VITE_API_KEY=your_stormglass_api_key_here
   api_key=your_stormglass_api_key_here
   ```

### Running the App

#### Web (Vite Dev Server)
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

#### Android (React Native CLI)
```bash
npm run android
```

#### Start Metro Bundler
```bash
npm start
```

## 📄 License

MIT License. Created for educational and project purposes.
