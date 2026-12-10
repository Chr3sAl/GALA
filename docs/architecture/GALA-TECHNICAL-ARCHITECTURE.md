# GALA — Technical Architecture Specification

**Status:** Architecture baseline  
**Launch market:** Turkmenistan  
**Product:** Mobile-first, multilingual, multi-service platform  
**Initial architecture style:** Modular monolith with explicit domain boundaries

## 1. Product definition

GALA is a unified digital platform for discovering and using services in Turkmenistan. It is not only an online shop. A single GALA account gives access to distinct service areas:

- Travel: domestic and international flights, trains and hotels.
- Taxi: passenger ride requests and independent driver onboarding.
- Marketplace: products, stores, carts and orders.
- Classifieds: user and business listings such as vehicles, property and jobs.
- Advertising: classified visibility plus paid business campaigns.
- Business directory and local services.
- Payments and, subject to legal/provider approval, a GALA wallet.
- Events and tickets (later release).
- Messaging, notifications, customer support and administration.

Each service has its own lifecycle and rules. A taxi ride is not an order; a flight reservation is not a marketplace checkout. Shared identity, localization, notifications and payment infrastructure must not collapse these domain workflows into one generic transaction.

## 2. Confirmed product decisions and constraints

| Decision | Baseline |
|---|---|
| Geography | Turkmenistan first; design data model for future countries |
| Currency | TMT as launch display/settlement currency where supported |
| Languages | Turkmen (tk), Russian (ru), English (en), Turkish (tr) |
| Payments | Direct local-provider payments and GALA wallet |
| Delivery | Seller-managed delivery in initial release |
| Taxi | Passenger app flow and independent driver onboarding |
| Travel | Flights, trains and hotels |
| Advertising | Classified listings and paid sponsored campaigns |

### Important launch gates

1. **Wallet:** “Both” is the product direction, not permission to hold customer funds. Before wallet balances, top-ups, transfers, withdrawals or stored value go live, obtain written legal/regulatory advice and a licensed banking/payment partner's approval. Until then, implement the payment-provider abstraction and a disabled wallet module/feature flag. Never represent an internal ledger as a licensed wallet.
2. **Payment providers:** Integrate only providers that have approved GALA, documented APIs, merchant agreements, settlement terms and test credentials. Do not assume Stripe, PayPal or any specific local provider is available.
3. **Travel inventory:** Live prices, seats, rooms, reservations, ticket issuance, changes and refunds require supplier contracts and authorized APIs or an approved booking intermediary. Clearly label any mock data in previews.
4. **Taxi:** Real dispatch and location tracking require driver consent, operational procedures, mapping/location services and local legal review.
5. **Delivery:** Seller is responsible for fulfillment, delivery charges, delivery promises and proof of delivery in the first release. GALA records and communicates order status; it does not claim to provide a courier service.
6. **Privacy and hosting:** Confirm applicable Turkmenistan requirements for personal data, payment data, cross-border transfers, consumer protection, advertising and data hosting before production launch.

## 3. Users, roles and access

One person may hold multiple roles under one account.

- Guest: browse public listings and directory.
- Customer: manage profile, favorites, bookings, rides, orders and payments.
- Seller: manage store, products, inventory, orders and seller delivery.
- Classified advertiser: create and manage listings.
- Business advertiser: manage business profile and paid campaigns.
- Driver: submit identity/vehicle details, manage availability and accept/complete rides.
- Travel partner/agent: manage approved travel inventory and bookings within assigned permissions.
- Support agent: handle support cases with limited access.
- Moderator: review reports, listings, media and campaigns.
- Administrator: manage configuration, access, risk, audit and operational dashboards.

Use role-based access control plus resource ownership checks. Roles alone are not enough: a seller may update only their own store and orders; a driver may access only assigned rides; support access must be scoped and audited. Administrative actions require audit records.

## 4. Target system architecture

Start with a **modular monolith**, not microservices. One API deployment and one relational database reduce operational complexity while domain modules keep boundaries clear. Extract a module into a service only when measured scale, team ownership or reliability needs justify it.

### Applications

- `apps/mobile`: Expo + React Native + TypeScript; customer experience and role-aware driver experience.
- `apps/admin`: Next.js web console for operations, moderation, finance and support.
- `apps/partner`: Next.js portal for sellers, businesses, travel partners and (where appropriate) drivers.
- `apps/api`: NestJS REST API, OpenAPI/Swagger, background jobs and realtime gateway.

### Shared packages

- `packages/contracts`: API DTOs, generated/shared types and event contracts.
- `packages/validation`: shared schemas and input validation.
- `packages/i18n`: locale dictionaries, formatting and translation keys.
- `packages/config`: lint, TypeScript and environment configuration.
- `packages/ui`: reusable UI primitives where cross-app reuse is practical.

### Infrastructure

- PostgreSQL: transactional source of truth.
- Prisma: schema, migrations and typed database access.
- Redis: cache, rate-limit counters, short-lived coordination and BullMQ queues.
- BullMQ: asynchronous notifications, booking expiry, payment reconciliation, campaign metrics and other retryable work.
- Socket.IO or equivalent: taxi status/location updates and chat delivery; persist messages/events before emitting.
- S3-compatible object storage: listing images, identity documents (private bucket), receipts and business media.
- Observability: structured logs, error tracking, metrics, health checks and alerting.
- CI: formatting, linting, type checking, tests, migration checks and build validation.

### High-level request flow

1. Mobile/web clients call the NestJS API over HTTPS.
2. API validates input, authenticates the user and enforces role/ownership policy.
3. Domain service applies business rules and persists state in PostgreSQL through Prisma.
4. Transactional outbox records events that must be delivered reliably.
5. Workers process notifications, provider callbacks, reconciliation and scheduled tasks.
6. Realtime gateway informs connected clients after durable state changes.
7. External providers are accessed only through isolated adapters.

## 5. Suggested repository structure

Preserve the current Expo app while evolving the repository into a pnpm workspace. Do not move or rename existing app files until the workspace migration is planned and tested.

```text
GALA/
  apps/
    mobile/                 # Expo Router app (migrate current root app here in a dedicated step)
    admin/                  # Next.js operations console
    partner/                # seller/business/partner portal
    api/                    # NestJS modular monolith
  packages/
    contracts/
    validation/
    i18n/
    config/
    ui/
  docs/
    architecture/
      GALA-TECHNICAL-ARCHITECTURE.md
    planning/
      IMPLEMENTATION-PLAN.md
  infrastructure/
    docker/
    database/
    deployment/
  .github/
    workflows/
  package.json
  pnpm-workspace.yaml
  turbo.json
```

**Migration note:** Current repository has Expo files at the root. Keep the current app runnable until a separate, verified commit moves it to `apps/mobile`. Avoid combining workspace migration with major UI or backend changes.

## 6. Domain modules and responsibilities

| Module | Main responsibilities |
|---|---|
| Identity & Access | phone verification, accounts, profiles, sessions, roles, permissions |
| Geography | country, region, city, address, service coverage |
| Localization | four locales, translated labels/content, search aliases, formatting |
| Catalog & Search | categories, indexing, filters, ranking and discovery |
| Marketplace | stores, products, variants, inventory, carts, orders |
| Seller Fulfillment | delivery method, delivery fee, promised window, dispatch/contact, proof/status |
| Classifieds | listing lifecycle, images, expiry, contact, reports and moderation |
| Advertising | campaign purchase, budget/duration, placements, targeting, impressions/clicks |
| Business Directory | business profile, hours, locations, reviews and services |
| Taxi | driver onboarding, vehicles, availability, ride requests, matching, trip lifecycle |
| Travel | supplier connections, search offers, booking, ticketing, cancellation/refund |
| Payments | provider adapters, payment intents, callbacks, ledger, refunds, reconciliation |
| Wallet | account ledger and balance operations, feature-gated pending regulatory approval |
| Messaging | conversations, messages, attachments, read state and abuse controls |
| Notifications | push, in-app, SMS/email adapters and delivery status |
| Events | event listings, ticket types, reservations and validation (later phase) |
| Support | customer cases, dispute workflow and internal notes |
| Moderation | listing/media/campaign review, reports, enforcement actions |
| Audit & Reporting | immutable audit trail, operational metrics and exports |

Each module owns its services, persistence rules and API surface. Cross-module communication should use explicit application interfaces or domain events, not direct access to another module's internal tables/services.

## 7. Core data model

Use UUID primary keys, explicit foreign keys, created/updated timestamps, soft deletion only where justified, and database constraints for invariants. Store money as integer minor units only if the currency/provider precision is unambiguous; otherwise use Prisma Decimal with a documented scale. Never use floating-point numbers for money.

### Shared entities

- User, UserProfile, UserRole, Permission, Session, PhoneVerification
- Country, Region, City, Address
- MediaAsset, DeviceToken, Notification
- AuditLog, SupportTicket, ModerationCase

### Marketplace and seller delivery

- Store, StoreMember, Product, ProductVariant, Category, Inventory
- Cart, CartItem, Order, OrderItem, OrderStatusHistory
- SellerFulfillment, DeliveryAddressSnapshot, DeliveryStatusEvent

Order items must snapshot product title, SKU/variant, unit price, tax/fee details and seller identity at purchase time. Inventory reservation and order creation must be transactional. Seller-managed delivery must capture seller responsibility, delivery fee, promised time/window, tracking/contact details where supplied, and proof/status. Do not assume every seller offers delivery to every address.

### Classifieds and advertising

- Listing, ListingCategory, ListingMedia, ListingAttribute, ListingReport
- Business, BusinessLocation, BusinessService, BusinessHours, Review
- AdCampaign, AdPlacement, AdTargeting, AdImpression, AdClick, CampaignCharge

A classified listing is not a product order. A paid campaign is not simply a listing status: it has its own budget, schedule, payment and reporting lifecycle.

### Taxi

- DriverProfile, DriverDocument, Vehicle, DriverAvailability
- RideRequest, RideOffer, Ride, RideStatusEvent, DriverLocationSample, FareQuote

Keep location retention minimal and policy-driven. Store only the precision and duration required for dispatch, safety and legal purposes. Do not expose a driver's live location outside an active authorized ride.

### Travel

- TravelSupplier, SupplierCredentialReference, Airport, RailwayStation, Hotel, Room
- TravelSearch, TravelOfferSnapshot, TravelBooking, Passenger, Ticket, BookingStatusEvent

Supplier credentials belong in a secrets manager/environment, never in the database as plaintext or in the client. Store the offer/pricing snapshot and supplier booking reference. External supplier state must be reconciled.

### Payments and wallet

- PaymentProvider, PaymentIntent, PaymentAttempt, ProviderWebhookEvent
- Refund, Settlement, ReconciliationRun
- WalletAccount, WalletLedgerEntry, WalletHold (only after approval)

Payment status and business status are separate state machines. A payment success does not automatically mean a flight ticket has been issued or an order fulfilled. Use idempotency keys, unique provider event IDs, verified webhook signatures, immutable ledger entries and reconciliation. Never update a wallet balance without a corresponding balanced ledger transaction. Wallet withdrawals/transfers are disabled until approved.

### Messaging

- Conversation, ConversationParticipant, Message, MessageAttachment, MessageReadReceipt, Block, AbuseReport

Messages must be authorized by conversation membership. Apply upload scanning, abuse reporting, retention policy and rate limits.

## 8. API conventions

- Versioned REST base path: `/api/v1`.
- JSON request/response bodies; ISO 8601 UTC timestamps.
- TMT prices represented as decimal strings or integer minor units with explicit currency code; never JS floating point.
- Standard response/error envelope and stable machine-readable error codes.
- Pagination: cursor-based for feeds and large lists.
- Filtering/sorting allowlists; never pass client-supplied Prisma query fragments.
- OpenAPI/Swagger generated from NestJS DTOs.
- Idempotency-Key required for payment creation, checkout, booking confirmation and other retry-sensitive commands.
- Authenticated endpoints use short-lived access tokens and rotating refresh sessions; secure storage on mobile.
- Rate-limit OTP, login, search, messaging, listing creation, payment and webhook endpoints.
- Webhooks are signature-verified, replay-protected, persisted, and acknowledged quickly; processing happens asynchronously.

Example API areas:

```text
/api/v1/auth
/api/v1/me
/api/v1/catalog
/api/v1/stores
/api/v1/products
/api/v1/carts
/api/v1/orders
/api/v1/listings
/api/v1/ads
/api/v1/businesses
/api/v1/taxi/rides
/api/v1/taxi/drivers
/api/v1/travel/flights
/api/v1/travel/trains
/api/v1/travel/hotels
/api/v1/payments
/api/v1/wallet             # disabled until legal/provider approval
/api/v1/conversations
/api/v1/notifications
/api/v1/support
/api/v1/admin
```

## 9. Key workflows and state machines

### Marketplace order

`DRAFT → PENDING_PAYMENT → PAID → ACCEPTED_BY_SELLER → PREPARING → READY_FOR_DELIVERY → OUT_FOR_DELIVERY → DELIVERED`

Alternative terminal/exception states: `CANCELLED`, `REJECTED`, `PAYMENT_FAILED`, `REFUND_PENDING`, `REFUNDED`, `DISPUTED`. Exact transitions are policy-controlled. Seller-managed delivery means seller confirms dispatch and delivery; GALA records the events.

### Taxi ride

`REQUESTED → SEARCHING → OFFERED → ACCEPTED → DRIVER_ARRIVING → IN_PROGRESS → COMPLETED`

Exception states: `NO_DRIVER`, `CANCELLED_BY_CUSTOMER`, `CANCELLED_BY_DRIVER`, `EXPIRED`, `DISPUTED`. State changes must be authorized and audited.

### Travel booking

`SEARCHED → OFFER_SELECTED → HOLD_REQUESTED → HELD → PAYMENT_PENDING → CONFIRMED → TICKETED`

Exception states include `HOLD_EXPIRED`, `PAYMENT_FAILED`, `SUPPLIER_REJECTED`, `CANCELLATION_PENDING`, `CANCELLED`, `REFUND_PENDING`, `REFUNDED`. Supplier confirmation and ticket issuance are distinct.

### Advertising campaign

`DRAFT → PENDING_REVIEW → APPROVED → SCHEDULED → ACTIVE → COMPLETED`

Exception states: `REJECTED`, `PAUSED`, `CANCELLED`, `PAYMENT_FAILED`. Campaign activation requires payment/credit authorization and moderation approval.

## 10. Payment design: both provider payments and wallet

Implement a provider-neutral payment orchestration module first:

1. Client requests checkout with an idempotency key.
2. API calculates authoritative amount and creates a payment intent.
3. Provider adapter creates a provider checkout/payment request.
4. Client completes provider flow.
5. Provider sends signed callback/webhook.
6. API verifies signature, deduplicates event and persists it.
7. Worker applies payment state and emits a domain event.
8. Domain workflow advances only when its own confirmation rules are met.
9. Reconciliation checks GALA records against provider settlement reports.

Wallet is a separate ledger-backed domain, not a payment-provider field. Before activation, define legal issuer/custodian, safeguarding, KYC/AML obligations, limits, disputes, refunds, dormant balances, reconciliation and customer disclosures. Until signed-off, show no ability to top up, transfer or withdraw wallet funds. A non-custodial “payment methods” screen must not be presented as a wallet balance.

## 11. Security, privacy and reliability

- TLS everywhere; secrets in deployment secret storage; rotate credentials.
- Passwordless phone OTP or another approved authentication method; OTP expiry, attempt limits and abuse detection.
- Encrypt sensitive data at rest where supported; private object storage for identity documents.
- Least privilege for staff and service accounts; MFA for admin/partner privileged access.
- Validate and normalize all input; protect against injection, mass assignment, IDOR and unsafe uploads.
- Verify provider webhooks and enforce idempotency.
- Audit privileged changes, financial events, moderation and support access.
- Backups with tested restoration; migration rollback strategy; disaster recovery objectives.
- Centralized structured logs with secrets/PII redaction.
- Define retention and deletion policies before collecting identity/location data.
- Separate development, staging and production environments and credentials.
- Never use real personal data or real payment credentials in demo previews.

## 12. Localization, geography and search

- Locale codes: `tk`, `ru`, `en`, `tr`; default locale can be Turkmen with user-selectable preference.
- Persist user language preference; fallback to English only when a translation is missing.
- Localize dates, numbers, currency, pluralization, validation and notifications.
- Store canonical category/business data separately from translated display labels.
- Search aliases and transliterations should support Turkmen/Russian/Latin/Cyrillic variants.
- Use a normalized geography hierarchy for Turkmenistan (country, regions/velayat, cities/districts, addresses); validate the final official administrative dataset before loading it.
- Store timestamps in UTC and render in the user's selected/local timezone. Confirm operational timezone rules for Turkmenistan in deployment/configuration.

## 13. Mobile and web experience

### Mobile navigation proposal

- Home: global discovery, search and service shortcuts.
- Travel: flights, trains and hotels.
- Taxi: request ride / driver mode entry.
- Marketplace: products, stores and orders.
- Classifieds: browse and publish listings.
- Inbox: messages and notifications.
- Profile: account, language, bookings, rides, orders, settings and help.

Keep navigation task-oriented; do not overcrowd the first screen. Driver workflows should be role-aware and clearly separated from passenger booking screens. Admin and partner operational tools belong on the web portals, not inside the customer tab bar.

### Accessibility and usability

- Support dynamic text, screen readers, keyboard focus on web, clear loading/empty/error states and low-bandwidth conditions.
- Never make critical status identifiable by color alone.
- Confirm destructive actions and display prices/fees before purchase.

## 14. Environments and delivery pipeline

- Local: Docker Compose for PostgreSQL and Redis; seeded synthetic data.
- Development: shared team environment with isolated test provider credentials.
- Staging: production-like deployment and provider sandbox integrations.
- Production: separate credentials, backups, alerts, access policies and reviewed migrations.

CI gates: formatting, lint, TypeScript, unit tests, integration tests, API contract tests, migration validation and build. Release through reviewed pull requests and tagged deployable versions. Use feature flags for unfinished modules, wallet activation and external supplier integrations.

## 15. Architecture decisions still requiring external validation

The product direction is decided, but these facts are not yet verified and must not be invented:

- Which Turkmen banks/payment providers will contract with GALA and expose merchant APIs.
- Whether GALA can legally issue or operate a stored-value wallet and under what licensed arrangement.
- Which airlines, railway booking systems, hotel aggregators or local travel agencies will provide authorized inventory APIs.
- Which maps/geocoding/routing provider reliably covers Turkmenistan and permits commercial use.
- Applicable personal-data localization, cross-border transfer, consumer, tax, advertising and KYC/AML requirements.
- Hosting region, data residency, SMS OTP routes and local push-notification delivery constraints.

Track each as an integration/legal discovery item with owner, evidence, decision and date before production enablement.

## 16. Non-goals for the first production release

- Microservices and Kubernetes.
- GALA-owned courier fleet.
- Unapproved wallet deposits, withdrawals or peer-to-peer transfers.
- Scraping supplier websites or showing fabricated live inventory.
- Unmoderated paid advertisements.
- Public access to private identity documents or driver location.
- Real-money production transactions before provider certification and end-to-end reconciliation tests.
