# GALA — Implementation Plan

**Companion specification:** [Technical Architecture](../architecture/GALA-TECHNICAL-ARCHITECTURE.md)  
**Approach:** small, reviewable milestones; preserve a runnable mobile preview throughout.

## Guiding rules

1. Inspect the current repository before each implementation milestone.
2. Keep the existing Expo app runnable; do not combine large migrations with feature work.
3. Build one vertical slice at a time: UI, API, persistence, validation, tests and documentation.
4. Use synthetic/demo data until a real provider or supplier integration is authorized.
5. Every milestone ends with typecheck/tests/build checks and a Git commit.
6. No real payments, wallet funds, travel tickets or live taxi dispatch until their integration and legal gates pass.
7. Prefer a modular monolith; do not introduce microservices without measured need.

## Phase 0 — Architecture and repository baseline

**Goal:** establish a documented, stable starting point.

- [x] Confirm Turkmenistan-first launch.
- [x] Confirm direct payments plus wallet as product direction, with wallet activation gated.
- [x] Confirm seller-managed delivery for launch.
- [x] Document product modules, domain boundaries, data model, workflows, API conventions, security and deployment.
- [ ] Verify current Expo dependency compatibility on the developer machine and lock a reproducible dependency set.
- [ ] Add architecture decision records for material changes.
- [ ] Add CI checks for formatting, typecheck and tests.

**Exit criteria:** architecture documents committed; current mobile demo still runs; no unsupported claim that integrations are live.

## Phase 1 — Mobile preview foundation

**Goal:** turn the current marketplace prototype into a credible GALA super-app preview using clearly marked demo content.

- Refresh app branding and information architecture for Home, Travel, Taxi, Marketplace, Classifieds, Services and Profile.
- Add service entry cards and distinct screens for each service.
- Keep current product catalogue as demo marketplace content.
- Add clear “Demo preview” labels on mock travel offers, taxi estimates and sample listings.
- Complete language coverage for all visible navigation and service flows in tk/ru/en/tr.
- Add empty, loading, error and unavailable states.
- Preserve favorites and local language preference.
- Avoid collecting real identity/payment information in preview.

**Exit criteria:** Expo Go preview works on iOS/Android; all primary screens navigate; all four locales render; no screen implies a live booking/payment service where none exists.

## Phase 2 — Monorepo and backend foundation

**Goal:** introduce a maintainable API without destabilizing the mobile app.

- Add pnpm workspace/Turborepo in a dedicated migration.
- Move current Expo app to `apps/mobile` only after a verified migration commit.
- Create NestJS `apps/api` with health endpoint, configuration validation, Swagger and structured logging.
- Add PostgreSQL + Prisma migrations and Redis/BullMQ.
- Add shared contracts/validation/i18n packages.
- Configure local Docker Compose, development/staging/production environment templates.
- Add CI: lint, typecheck, unit tests, integration tests and builds.

**Exit criteria:** clean clone can install, run mobile app and start API/database locally using documented commands.

## Phase 3 — Identity, permissions and geography

- Phone verification adapter (provider selected after local route/provider review).
- User profile, sessions, role assignment and account recovery.
- Role/ownership authorization tests.
- Turkmenistan geography dataset and address model.
- Locale preference synced between account and device.
- Admin audit trail and privileged access controls.

**Exit criteria:** customer, seller, driver and staff roles can authenticate in a test environment and cannot access each other's protected resources.

## Phase 4 — Marketplace and seller-managed fulfillment

- Store and seller onboarding.
- Product/category/variant/inventory management.
- Search, product detail, favorites and cart.
- Transactional checkout and immutable order-item snapshots.
- Seller order acceptance/rejection and order status timeline.
- Seller-configured delivery fee/coverage/window and delivery status/proof.
- Customer order history and notifications.
- Admin moderation and dispute/support basics.

**Exit criteria:** complete sandbox order lifecycle with seller-managed fulfillment, transactional inventory and automated tests. Payments remain sandbox/mock until provider integration is approved.

## Phase 5 — Classifieds, directory and advertising

- Classified categories, listing create/edit/expire, media uploads and contact controls.
- Listing reporting, moderation queue and enforcement actions.
- Business profiles, hours, location and service catalogue.
- Paid promotion campaign draft, review, scheduling, placement and reporting.
- Campaign charging only through approved payment adapter.
- Abuse prevention and ad disclosure.

**Exit criteria:** listings and businesses are manageable; paid campaigns cannot activate without moderation approval and valid payment authorization.

## Phase 6 — Payment orchestration and wallet approval track

**Provider payments**
- Select local provider(s) after commercial/API/legal discovery.
- Implement provider adapter, checkout, signed webhooks, idempotency, refunds and settlement reconciliation.
- Test duplicate callbacks, delayed callbacks, failures and refund edge cases.

**Wallet**
- Obtain written legal advice and a licensed partner/issuer arrangement.
- Define KYC/AML, safeguarding, limits, disputes, fees, refunds and ledger controls.
- Implement double-entry/immutable ledger and reconciliation only against the approved operating model.
- Keep wallet disabled behind a server-side feature flag until approvals and audits are complete.

**Exit criteria:** provider payments pass end-to-end sandbox certification and reconciliation tests. Wallet has a separate approval gate and is not enabled merely because the UI exists.

## Phase 7 — Taxi

- Driver application, document verification and vehicle registration.
- Driver availability and passenger ride request.
- Fare estimate policy and transparent price display.
- Dispatch/matching engine, acceptance timeout and cancellation rules.
- Ride state machine, authorized location sharing and realtime updates.
- Driver earnings/reporting and support/dispute workflow.
- Start with manual/partner dispatch if a reliable automated dispatch network is not yet available.

**Exit criteria:** simulated rides pass lifecycle, authorization, cancellation and location-privacy tests; real dispatch begins only with operational/legal readiness.

## Phase 8 — Travel

- Partner/supplier discovery and contracts.
- Supplier adapters for flight, train and hotel search.
- Offer snapshots, price revalidation, booking holds and expiry.
- Passenger/guest details, payment orchestration, confirmation and ticket/voucher delivery.
- Change, cancellation and refund workflows.
- Supplier reconciliation and support tooling.
- Label non-integrated content as informational/demo only.

**Exit criteria:** each travel vertical has an authorized supplier and passes sandbox-to-production certification. No fake live availability.

## Phase 9 — Messaging, notifications, events and growth

- Persisted conversations, membership checks, block/report and attachment controls.
- Push/in-app notifications and approved SMS/email channels.
- Events, ticket types and validation if commercial demand warrants.
- Reviews, ratings, referral/loyalty experiments and analytics with privacy review.

**Exit criteria:** messaging and notifications are reliable, abuse-reportable and observable; events remain separately scoped.

## Phase 10 — Production readiness and launch

- Legal/privacy/security review and terms/policies.
- Penetration testing and dependency/security scanning.
- Backup restoration and disaster recovery exercise.
- Load testing, monitoring, alerting and on-call procedures.
- Payment/provider reconciliation and incident runbooks.
- Moderation/support staffing and escalation policies.
- App store listing, release signing, staged rollout and rollback plan.
- Launch by city/service cohort; measure reliability and customer outcomes before expansion.

**Exit criteria:** signed launch checklist, approved providers/suppliers, tested support operations, reviewed data handling and verified rollback.

## Suggested first 10 engineering milestones

| Milestone | Deliverable | Verification |
|---|---|---|
| M0 | Architecture docs and repo baseline | docs reviewed; existing app unaffected |
| M1 | Super-app home/navigation preview | Expo Go smoke test |
| M2 | Travel preview screens | demo labels and all locales |
| M3 | Taxi passenger/driver preview | role-aware mock flows |
| M4 | Classifieds/services preview | create/browse mock listings |
| M5 | Four-language completion | locale audit |
| M6 | Workspace migration | clean install/build |
| M7 | NestJS + PostgreSQL foundation | health check and migrations |
| M8 | Identity + roles | authorization tests |
| M9 | Marketplace vertical slice | tested seller order lifecycle |

## Definition of done for every milestone

- Scope and non-goals stated.
- Existing files inspected before edits.
- No secrets or real personal data committed.
- Formatting, lint, typecheck and relevant tests pass.
- Mobile preview smoke-tested when UI changes.
- README/docs updated when setup or behavior changes.
- Commit message describes the milestone.
- Known limitations and next milestone recorded.
