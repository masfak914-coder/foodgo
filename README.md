# FoodGo — Food Ordering and Delivery Status

**APP-04 | Mobile App Development Assessment**

FoodGo is a React Native prototype for a restaurant ordering workflow. Customers can browse the menu, manage a persistent cart, review server-calculated prices, place an order and follow a simulated delivery timeline. The project uses fictional data and a reproducible local mock API. It does not collect payment details or process real payments.

## Features

- Category browsing, food details, availability indicators and menu refresh.
- Cart quantity adjustment, removal, subtotal, empty state and persistence across app restarts.
- Backend checkout validation, old/new pricing, explicit acceptance of changed prices and rejection of unavailable items.
- Stable checkout request IDs, duplicate-submit protection and retry of an uncertain order outcome.
- Order confirmation, history, simulated delivery status and cancelled-order labels.
- Loading, empty, error and retry states, image fallbacks and accessible control labels.
- Bottom navigation between Home, Cart and Orders.

## Tech stack

Versions below are resolved from the included lockfiles. Use the lockfiles for reproducible installation.

| Layer | Technology | Version |
| --- | --- | --- |
| Mobile | Expo | 58.1.4 |
| UI | React / React Native | 19.3.0 / 0.88.2 |
| Routing | Expo Router | 58.1.1 |
| Language | TypeScript | 6.0.3 |
| State | Zustand | 5.1.0 |
| Local persistence | AsyncStorage | 2.2.0 |
| HTTP client | Axios | 1.22.0 |
| Backend | Node.js / Express | Node 22+ / Express 5.3.0 |
| Database | SQLite via `node:sqlite` | Built into Node.js |

Node.js 24 LTS is recommended; the source checks below used Node.js 24.24.0. A recent Node.js version with `node:sqlite` support is required; no separate SQLite installation is needed.

## 1. Run the project locally

### Prerequisites

- Node.js 24 LTS and npm.
- Android Studio with an Android emulator, or a compatible Expo Go client and Android phone.
- The phone and host computer must be on the same trusted local network when testing on a physical device.

Clone the submitted repository or extract the source archive, then open its root folder (the folder that contains `app/`, `backend/` and `package.json`).

### Terminal 1 — Start the mock backend

```bash
cd backend
npm ci
npm start
```

The server listens on port **3000** by default. Leave this terminal running.

Open these URLs on the host computer:

- http://localhost:3000/health — expected: `{"status":"ok"}`
- http://localhost:3000/menu — expected: four seeded menu items.

The root URL (`/`) is not an API endpoint and intentionally responds with 404.

### Terminal 2 — Configure and start the mobile app

From the project root:

```bash
npm ci
```

Create a root-level `.env` file using `.env.example` as a template. Select the API address for your device:

| Device | EXPO_PUBLIC_API_URL |
| --- | --- |
| Android Studio emulator | `http://10.0.2.2:3000` |
| iOS simulator or browser on host | `http://localhost:3000` |
| Physical Android phone | `http://HOST_LAN_IP:3000` |

Example for an Android emulator:

```dotenv
EXPO_PUBLIC_API_URL=http://10.0.2.2:3000
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

For a physical phone, replace the example address with the host computer's actual LAN IP (for example, `http://192.168.1.105:3000`). On macOS, `ipconfig getifaddr en0` may return the Wi-Fi IP; on Windows, use `ipconfig` and find the active adapter's IPv4 address. The phone must be able to open `http://HOST_LAN_IP:3000/health` in its browser before the app can connect.

```bash
npx expo start --clear
```

Press `a` for the Android emulator or scan the QR code with a compatible Expo Go client. If Expo Go does not support the installed SDK version, use a compatible development build or the APK instructions below. Restart Expo after changing the environment configuration. Keep the backend running throughout testing.

## 2. Android APK build and installation

The `preview` profile in `eas.json` creates an internal-distribution Android APK.

**Important:** The submitted configuration contains a placeholder value for `EXPO_PUBLIC_API_URL`. Replace it with a valid API URL before building. For emulator builds use `http://10.0.2.2:3000`; for a physical phone use the backend host's reachable LAN IP.

Update the existing `build.preview.env` section in `eas.json`, for example:

```json
"env": {
  "EXPO_PUBLIC_API_URL": "http://192.168.1.105:3000",
  "EXPO_PUBLIC_DEMO_401": "0",
  "EXPO_PUBLIC_DEMO_LOST_RESPONSE": "0"
}
```

The IP above is illustrative. Do not leave it unchanged unless it is your server's actual address. Preserve the rest of the configuration. Run from the project root:

```bash
npx eas-cli@latest build --platform android --profile preview
```

An Expo account with access to the linked EAS project is required for cloud builds. A reviewer using their own Expo account can link their local copy to a new project instead of reusing the original project ID.

Once built, download the APK from the EAS build page or use the submitted APK if its configured API is reachable. Install it on Android and open FoodGo with the backend still running. Android may ask for permission to install the APK from the selected source.

The current APK's API address is embedded at build time, so the APK alone will not automatically connect to a different computer or network. To use another local backend, change the address and rebuild, or run the source using the `.env` method above. The app does not currently provide runtime server URL settings. The Android cleartext HTTP setting is enabled solely for the local mock API.

## 3. Screen and navigation flow

```text
Home / Menu
  ├─ Food Details ── Add to Cart
  ├─ Cart ── Checkout Review ── Confirmation ── Order Tracking
  └─ Orders / History ── Order Tracking
```

Bottom navigation links Home, Cart and Orders. Detail, checkout, confirmation and tracking routes have dedicated controls.

## 4. Architecture and project structure

```text
React Native UI / Expo Router
          |
Zustand + AsyncStorage (local draft cart)
          |
Axios REST API client
          |
Node.js / Express (authoritative checkout validation)
          |
SQLite (orders, order lines, status events)
```

```text
app/                     Screens and root navigation
components/              Reusable food cards, images and bottom navigation
hooks/useOrderQuery.ts   Order loading, refresh and polling
store/cartStore.ts      Persisted cart and pending checkout request
store/menuStore.ts      Menu loading and in-memory state
services/                Axios client and API calls
types/                   TypeScript data contracts
backend/server.js        Menu, checkout validation and order endpoints
backend/database.js      SQLite schema and database initialization
backend/tracking.js      History endpoints and simulated delivery progression
backend/menu.json        Editable menu fixture
backend/demo.js          Cancelled-order seed and demo reset
backend/server.test.js   HTTP smoke tests
app.json                 Expo and Android configuration
eas.json                 APK build profile
.env.example             Local environment template
TEST_RESULTS.md          Test evidence (update after completing final device tests)
```

### State, persistence and checkout consistency

- The mobile cart, pending checkout request and last confirmed order ID are stored in AsyncStorage using Zustand persistence. The root layout rehydrates this state before showing the app.
- Menu state is held in memory and can be refreshed from the server. The current menu and availability are authoritative on the server.
- Checkout validates quantities, availability and expected prices. The fictional delivery fee is Rs. 50. Changed prices require user acceptance before order creation.
- The client generates a UUID for an order request, keeps the pending request for retry, and clears the cart only after receiving and validating an order response.
- The backend uses a SQLite transaction and a unique customer/request-ID constraint to prevent duplicate orders. An identical retry returns the existing order; a conflicting payload with the same ID is rejected.
- Saved order lines retain the price at checkout rather than reflecting later menu changes. Order trackers refresh via the API; the detail screen polls approximately every five seconds.

## 5. Mock API and sample credentials

Base URL: `http://localhost:3000`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Server health |
| GET | `/menu` | Menu items and availability |
| POST | `/checkout/validate` | Calculate authoritative quote |
| POST | `/orders` | Create or retry an order |
| GET | `/me/orders` | Current customer's order history |
| GET | `/orders/:id` | Order details and status timeline |

Protected endpoints use the fictional header `Authorization: Bearer demo-token`. A second test customer uses `Bearer second-token` to demonstrate ownership separation. These are fixed **mock tokens**, not production credentials; there is no real login service.

Sample checkout validation request from the host:

```bash
curl -X POST http://localhost:3000/checkout/validate \
  -H "Authorization: Bearer demo-token" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"menuItemId":"1","quantity":2,"expectedUnitPrice":200}],"expectedTotal":450}'
```

The default Chicken Burger fixture costs Rs. 200. Quantity 2 produces a subtotal of Rs. 400, delivery fee Rs. 50 and total Rs. 450.

## 6. Reproducible demo and failure scenarios

### Reset and seed the demo

Stop the backend before resetting its data. In `backend/`:

```bash
node demo.js reset
node demo.js seed
npm start
```

**Reset deletes all local demo orders.** Use it only against a disposable demo database. The seed command adds a cancelled order. Restore any edited `backend/menu.json` values to their defaults, and clear the test app's storage if a completely fresh cart is needed. By default, the database file is `backend/foodgo.db`; it is created automatically and excluded from Git.

| Menu item | Category | Price (Rs.) | Available |
| --- | --- | ---: | --- |
| Chicken Burger | Burgers | 200 | Yes |
| Beef Burger | Burgers | 350 | Yes |
| Cheese Pizza | Pizza | 450 | Yes |
| Chicken Pizza | Pizza | 500 | No |

### A. Successful order and persistence

1. Add two Chicken Burgers at Rs. 200 per unit.
2. Fully close and reopen the app; verify cart quantity and subtotal persist.
3. Validate checkout. Verify the subtotal is Rs. 400, fee Rs. 50 and total Rs. 450.
4. Place the order. Verify the confirmation reference, cleared cart and matching order-history entry.
5. Open order tracking; the simulated statuses advance from Confirmed to Preparing, Out for Delivery and Delivered at approximately 0, 15, 30 and 45 seconds after creation when queried.
6. Restart the app and open the order from history again.

### B. Price change and unavailable item

1. Start with a cart containing two Chicken Burgers at Rs. 200 each.
2. Before validating checkout, change item ID `1` in `backend/menu.json` from 200 to 220. The backend reads the fixture for each request.
3. Validate checkout: old total Rs. 450, new total Rs. 490. Accept the changed price explicitly, then place the order.
4. Repeat with an initially available cart item, then change its `available` field to `false` before validation. Confirm checkout is blocked and the item must be removed.
5. Restore original fixture values after each test.

### C. Lost response and duplicate protection

Set `EXPO_PUBLIC_DEMO_LOST_RESPONSE=1` in the mobile `.env` (or the APK build profile). Restart Expo or rebuild the APK for the changed flag.

1. Validate a valid checkout and place the order.
2. The backend commits the order and intentionally drops the first response. Verify an error/retry state and that the cart is retained.
3. Tap Retry Order. The same pending request ID should recover the already-created order.
4. Confirm exactly one new order exists in the history, with the same total. Test rapid repeated taps separately.
5. Restore the flag to `0` and reload/rebuild for normal use.

### D. Network failure, expired session and cancelled order

- Stop the backend and refresh the app; restart it and tap Retry. Do not clear the draft cart on an uncertain checkout outcome.
- Set `EXPO_PUBLIC_DEMO_401=1` and restart Expo (or rebuild). Open order history or tracking. The first request deliberately sends an expired demo token; retry uses the valid demo token.
- Restore the flag to `0` after the demo.
- Run `node demo.js seed` in the backend folder and verify the cancelled order is clearly labelled and never progresses as an active delivery.

## 7. Testing and evidence

From the project root:

```bash
npm run typecheck
```

From the backend folder:

```bash
npm test
```

For isolated backend tests on macOS/Linux:

```bash
FOODGO_DB=:memory: npm test
```

The latest supplied source archive was checked in a development workspace using Node.js 24.24.0 and available dependencies matching its direct lockfile versions:

| Check | Result |
| --- | --- |
| TypeScript compilation check | Passed |
| Included HTTP smoke tests (health, menu, 404) | Passed |
| Additional API check: 450 → 490 price change and stale-price rejection | Passed |
| Additional API check: unavailable item rejection | Passed |
| Additional API check: committed order with lost response; same-ID retry; one order only | Passed |
| Additional API check: order ownership and expired-token/valid-token requests | Passed |
| Additional API check: seeded cancelled order | Passed |

The additional API checks were performed separately against an in-memory test database, not as part of the repository's `npm test` script. The repository's `backend/test.js` is empty; it should not be treated as meaningful automated coverage.

The above checks are not proof of native-device persistence, user-interface behavior, or APK installation. Complete the manual scenarios on the final APK, including two screen sizes, restart persistence, repeated taps and error recovery. Record each test's ID, preconditions, actions, expected result, actual result and pass/fail in `TEST_RESULTS.md`. The supplied test-results file was written for an earlier milestone and needs updating for final submission. Do not mark any unverified scenario as passed.

## 8. Assumptions and known limitations

- The application is a local, single-restaurant prototype with seeded fictional data, a fixed delivery fee and simulated statuses. It does not support real payments, live GPS, production authentication or delivery dispatch.
- The backend is required for menu retrieval, checkout and order status. Persisted cart data can remain available on-device, but the application is not a fully offline ordering system.
- The APK requires a reachable, correctly configured backend address. Local IPs may change when the host network changes.
- HTTP, permissive CORS and fixed sample tokens are acceptable only for the trusted local demo. Do not expose this backend publicly or store real customer or payment data.
- Remote sample food images depend on internet connectivity and have a fallback. Their suitability and licensing should be verified before production use.
- Cart persistence is implemented with queued AsyncStorage writes. Storage failures are not comprehensively handled in the current implementation; recovery after an actual device-storage failure is not guaranteed.
- Automated coverage is limited to the supplied backend smoke tests; full end-to-end UI and failure-injection automation is not included.

## 9. Submission evidence

Provide the repository together with the final APK/build link, a 3–5 minute screen recording, checkout pricing evidence, error/recovery screenshots and the completed `TEST_RESULTS.md`.

Suggested recording sequence: menu and cart, restart with saved cart, changed-price acceptance, successful order, delivery timeline/history, then one rejected action and a recoverable failure. Show the backend fixture or order-history response when demonstrating price changes and duplicate-order protection.

Add the actual APK and demo-video links to this section before submission. Neither a downloadable APK nor a recorded demo is included in the reviewed source ZIP.

## 10. AI/tool assistance

ChatGPT was used to generate substantial portions of the application source code and to assist with implementation guidance, debugging, test preparation and documentation. The development-workspace checks listed above verify selected behavior, not every aspect of the generated code. The final device tests and any additional manual edits should be recorded accurately by the submitter. AI assistance is disclosed in accordance with the assessment instructions.

---

FoodGo is an assessment prototype and is not intended for production restaurant operations.
