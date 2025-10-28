# IP Tracker & Crypto Market Mobile App

A React Native mobile application built with Expo that provides IP address detection, ISP information lookup, image selection, and real-time cryptocurrency market data.

## Features

### Dashboard Screen

- Automatically detects and displays your current IP address and ISP provider on app launch
- Enter any IP address to retrieve detailed information including location, ISP, and timezone
- Interactive horizontal image carousel with 5 landscape images
- Tap any image to select it and pass it to the Profile screen

### Profile Screen

- Displays comprehensive IP information from the Dashboard screen
- Shows the selected image from the carousel
- Organized cards with IP details, location information, ISP details, and timezone

### Market Data Screen

- Live WebSocket connection to Binance for real-time BTC/USDT data
- Current price display with color-coded up/down indicators
- Professional line chart showing price history
- Recent trades list with timestamps, prices, and trade amounts
- Connection status indicator with auto-reconnect functionality

## Technical Stack

- React Native 0.76.6
- React Navigation 6
- Expo SDK 52
- TypeScript
- Jest for testing
- React Context API for state management
- WebSocket for real-time data
- Axios for HTTP requests

## Prerequisites

Before running this app, make sure you have:

- Node.js v18 or higher
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`
- Android Studio (for Android development)
- Android SDK and emulator or physical device

## Installation and Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd amega-assessment
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

## Running on Android

### Using Android Emulator

1. Start Android Studio and open AVD Manager
2. Create or start an Android Virtual Device
3. Run the app:

```bash
npm run android
```

### Using Physical Android Device

1. Enable Developer Mode on your Android device:

   - Go to Settings > About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings > Developer Options
   - Enable "USB Debugging"

2. Connect your device via USB

3. Run the app:

```bash
npm run android
```

4. Alternative: Use Expo Go App
   - Install Expo Go from Play Store
   - Run `npm start` and scan the QR code with Expo Go

## Building APK for Android

### Using EAS Build (Recommended)

1. Install EAS CLI:

```bash
npm install -g eas-cli
```

2. Login to Expo:

```bash
eas login
```

3. Configure EAS:

```bash
eas build:configure
```

4. Build APK:

```bash
eas build --platform android --profile preview
```

The APK will be available for download from the Expo dashboard.

### Local Build

1. Generate native code:

```bash
npx expo prebuild
```

2. Build the APK:

```bash
cd android
./gradlew assembleRelease
```

3. Find the APK at:

```
android/app/build/outputs/apk/release/app-release.apk
```

## Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:coverage
```

The test suite includes:

- Unit tests for services and utilities
- Component tests for React components
- Integration tests for context and hooks
- Error handling tests

## Project Structure

```
Tech_Lead_Assessment/
├── app/                        # Main application screens
│   ├── (tabs)/                # Tab-based navigation
│   │   ├── index.tsx         # Dashboard screen
│   │   ├── data.tsx          # Profile screen
│   │   └── market.tsx        # Market Data screen
│   └── _layout.tsx           # Root layout
├── components/                # Reusable components
├── context/                   # React Context
├── services/                  # API services
├── types/                     # TypeScript definitions
├── constants/                 # App constants
├── __tests__/                # Test files
├── assets/                    # Static assets
└── app.json                  # Expo configuration
```

## Architecture

The app follows a component-based architecture with:

- React Context API for global state management
- Service layer for API calls
- TypeScript for type safety
- Custom hooks for context access
- Error boundaries for graceful error handling

## API Integrations

### IP Detection Service

- Uses ipwho.is API for IP geolocation
- Automatically detects current IP on app launch
- Provides detailed location and ISP information
- No API key required

### Crypto Market Data

- Connects to Binance WebSocket API
- Real-time BTC/USDT price data
- Auto-reconnect on connection loss
- No API key required

## Configuration

The app is configured for:

- Portrait orientation only
- Android package: com.assessment.iptrackerapp
- Required permissions: INTERNET, ACCESS_NETWORK_STATE
- Adaptive icon support for Android 12+

## Troubleshooting

### Metro Bundler Issues

```bash
npx expo start --clear
```

### Android Build Failures

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Dependency Issues

```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### WebSocket Connection Issues

- Ensure device has internet access
- Check firewall settings
- App will automatically attempt to reconnect

## Development Notes

The app is built with:

- Strict TypeScript configuration
- ESLint for code quality
- Comprehensive test coverage
- Clear separation of concerns
- Error handling throughout

## Future Enhancements

Potential improvements:

- Persistent storage for IP lookup history
- Additional cryptocurrency pairs
- Price alerts and notifications
- Chart visualization improvements
- Dark mode support
- Custom image upload functionality

## License

This project is created for assessment purposes.

---

**Note**: This app requires an active internet connection to function properly as it relies on external APIs for IP detection and real-time cryptocurrency data.
