# ✈️ Travel Buddy

**Travel Buddy** is a comprehensive React Native application designed to be your ultimate travel companion. Seamlessly plan trips, manage itineraries, track expenses with real-time currency conversion, and preserve your favorite travel memories.

## 🌟 Features

### 1. Trip Management
- **Create Trips**: Set your destination, start date, and end date.
- **Validation**: Smart date validation ensures your trip timeline makes sense (End Date > Start Date).
- **Dashboard**: View all your upcoming and past trips in a sleek, card-based interface.

### 2. Interactive Itinerary Planner
- **Timeline View**: Visual timeline of your activities organized by date and time.
- **Deep Formatting**: Dates are formatted clearly (e.g., "18 Dec"), and times use AM/PM.
- **Smart Inputs**: "Add Activity" panel stays accessible and respects the keyboard layout.

### 3. Expense Tracker (with Currency Conversion)
- **Multi-Currency Support**: Add expenses in any currency (USD, EUR, GBP, JPY, etc.).
- **Auto-Conversion**: The app automatically converts foreign currency inputs to your base currency (INR) using real-time exchange rates.
- **Live Total**: View your total spend in different currencies with a simple toggle selector.
- **Smart Layout**: Optimized input section for quick entry without UI clutter.

### 4. Photo Gallery
- **Memory Keeper**: Upload photos directly from your device's media library.
- **Grid Layout**: Beautiful generic grid view for browsing your travel snaps.
- **Management**: Easily delete photos with a long-press or tap (with confirmation dialogs to prevent accidents).
- **Permissions**: Explicit permission handling ensures user privacy.

## 🛠 Tech Stack

- **Framework**: React Native (via Expo)
- **Navigation**: React Navigation (Native Stack)
- **Styling**: `StyleSheet` with a custom Premium Design System (Shadows, Rounded UI, Glassmorphism-inspired elements)
- **Icons**: Ionicons (@expo/vector-icons)
- **API**: `exchangerate-api` (for real-time currency conversion) using `axios`
- **Device Features**: 
  - `expo-image-picker` (Camera Roll)
  - `react-native-get-random-values` (UUID Polyfill)

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- Expo Go app on your phone (or a simulator)

### Installation

1. **Clone the repository** (if applicable) or download source.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the server**:
   ```bash
   npx expo start -c
   ```

### Running the App
- **Physical Device**: Scan the QR code with the Expo Go app (Android/iOS).
- **Simulator**: Press `i` for iOS Simulator or `a` for Android Emulator.



### Created By
**Tamanna Mohan**  

