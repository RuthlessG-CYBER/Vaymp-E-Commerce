# Vaymp E-Commerce

Vaymp E-Commerce is a mobile-first shopping app built with Expo and React Native. It fetches product data from the Fake Store API and provides a clean catalog flow with sorting, filtering, bag management, and persisted local state.


## Tech Stack

- Expo
- React Native
- Expo Router
- TypeScript
- Redux Toolkit
- Redux Persist
- NativeWind
- Axios

## Prerequisites

Before running the project, install the following on your system:

- Node.js LTS
- npm
- Expo Go on your Android/iPhone, or
- Android Studio / Xcode Simulator for emulator-based testing

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Vaymp-E-Commerce
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the project root and add:

```env
EXPO_PUBLIC_ENV_URL=https://fakestoreapi.com
```

This app reads the product API base URL from `EXPO_PUBLIC_ENV_URL`.

### 4. Start the development server

```bash
npx expo start
```

## How to Run on Your System

### Android device

1. Install Expo Go from the Play Store.
2. Run `npx expo start`.
3. Scan the QR code shown in the terminal or browser.

### Android emulator

1. Open Android Studio and start an emulator.
2. Run:

```bash
npx expo run:android
```


## Project Structure

```text
Vaymp-E-Commerce/
├── app/                    # Expo Router screens
│   ├── _layout.tsx
│   ├── index.tsx
│   └── bag.tsx
├── src/
│   ├── api/                # API integration
│   ├── components/         # UI components and modals
│   ├── redux/              # Store, slices, selectors, hooks
│   ├── types/              # TypeScript models
│   └── utils/              # Filtering and pricing helpers
├── assets/                 # App images and branding assets
├── global.css              # NativeWind global styles
├── app.json                # Expo app configuration
├── package.json
└── README.md
```

## API Configuration

The product list is loaded from:

```text
https://fakestoreapi.com/products
```

The base URL is configured through:

```env
EXPO_PUBLIC_ENV_URL
```

## Troubleshooting

### Metro or dependency issues

If the app fails to start, try:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Environment variable not loading

Make sure:

- the file is named `.env`
- `EXPO_PUBLIC_ENV_URL` is spelled exactly
- you restart Expo after changing environment variables


## License

This project is for learning and development purposes unless you define a separate license for it.
