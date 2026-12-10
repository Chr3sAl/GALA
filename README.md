# GALA — Super App for Turkmenistan

GALA is a mobile-first, four-language super-app concept for Turkmenistan. One app brings together travel, taxi, marketplace, classifieds, local businesses and services.

## Current mobile preview

The Expo app currently includes:
- A redesigned GALA home screen with service shortcuts.
- Travel hub: flights, trains and hotels (clearly marked demo).
- Taxi hub: passenger ride and independent driver entry points (demo).
- Explore hub: marketplace, classifieds, business directory, local services and advertising.
- Existing sample product catalogue.
- Turkmen, Russian, English and Turkish interface language selection.

**This is a UI preview, not a live service.** No real flight/train/hotel inventory, taxi dispatch, customer accounts, product checkout, messaging or payment provider is connected. Demo content must not be used to make real bookings or payments.

## Product decisions

- Launch market: Turkmenistan first.
- Languages: Turkmen (tk), Russian (ru), English (en), Turkish (tr).
- Travel: domestic and international flights, trains and hotels.
- Taxi: passenger booking and independent driver onboarding.
- Advertising: classifieds and paid business promotions.
- Payments: direct local-provider payments plus a future GALA wallet direction. Wallet activation is gated by legal/regulatory and licensed-provider approval.
- Delivery: seller-managed fulfillment at launch.

## Architecture and roadmap

- [Technical architecture](docs/architecture/GALA-TECHNICAL-ARCHITECTURE.md)
- [Implementation plan](docs/planning/IMPLEMENTATION-PLAN.md)

The target backend is a NestJS modular monolith with PostgreSQL/Prisma, Redis/BullMQ and provider adapters. The mobile client uses Expo/React Native. Admin and partner portals are planned Next.js apps. Keep the existing Expo app at the repository root until a dedicated, verified workspace migration.

## Run locally

Requirements: Node.js LTS, npm, and Expo Go.

```bash
npm install
npx expo start
```

On Windows PowerShell, use `npm.cmd install` and `npx.cmd expo start` if PowerShell blocks the npm scripts. Scan the QR code using Expo Go on your phone; both devices should be on a reachable network.

## Safety and production gates

Before launch, GALA needs approved local payment providers, supplier agreements/APIs for travel, taxi operations and driver verification, legal/privacy review, security testing, support/moderation operations and production monitoring. Never commit API keys, real identity documents or payment credentials.
