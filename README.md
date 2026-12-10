# GALA Marketplace

A mobile-first marketplace foundation for Turkmenistan, built with Expo, React Native and TypeScript.

## Current foundation
- Expo Router navigation
- Home, categories, saved items, inbox and profile tabs
- Turkmenistan-focused sample catalogue with prices in TMT
- Reusable product cards and shared design tokens
- Strict TypeScript configuration

## Requirements
- Node.js LTS
- npm
- Expo Go on an Android phone, or Android Studio with an Android emulator
- For local iOS Simulator builds, a Mac with Xcode is required. EAS Build can produce iOS builds in the cloud.

## Run locally
```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` to open an Android emulator.

## Project structure
```
app/              Expo Router screens
components/       Reusable UI
constants/        Theme tokens
data/             Temporary demo data
types/            Shared TypeScript types
```

## Important
The current catalogue is demo content only. No real products, accounts, payments, messaging service or backend are connected yet. Do not collect real customer data or accept payments until the API, security, legal requirements and local payment-provider integrations have been implemented and tested.
