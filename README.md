# FoodGo — Food Ordering & Delivery Status

### APP-04 | Mobile Application Development Assessment

![React Native](https://img.shields.io/badge/React_Native-0.88.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.3.0-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-State_Management-764ABC?style=for-the-badge)

## Project Overview

FoodGo is a mobile food ordering and delivery tracking application developed using React Native, Expo, TypeScript, Node.js, Express and SQLite.

The application allows customers to browse food items, view product details, manage a persistent shopping cart, validate checkout prices, place mock orders and track simulated delivery progress.

FoodGo focuses on reliable order processing, server-authoritative pricing, persistent application state, duplicate-order prevention and recovery from interrupted network requests.

The project was developed for the APP-04 Mobile Application Development Assessment.

All menu items, customer identities and delivery activities are fictional. The application does not collect payment credentials or process real financial transactions.

---

## Submission Resources

| Resource | Link |
|---|---|
| Source Code | [GitHub Repository](https://github.com/masfak914-coder/foodgo) |
| Test Results | [View Test Results](./TEST_RESULTS.md) |
| Application Screenshots | [View Screenshots](./screenshots/) |
| Android APK | [Download FoodGo APK](https://expo.dev/accounts/mohair/projects/foodgo/builds/6f5c28e6-9557-47f1-b56d-371c123e1537) |
| Demonstration Video | [Watch Demonstration Video](https://drive.google.com/file/d/1-3nUeMOa1XWyqjSGT5FPzs9mUF-vkALC/view?usp=sharing)
| Developer Portfolio | [View Portfolio](https://portfolio-kappa-olive-43.vercel.app) |

---

## Project Status

| Component | Status |
|---|---|
| Mobile Application | ✅ Implemented |
| REST API | ✅ Implemented |
| SQLite Database | ✅ Implemented |
| Cart Persistence | ✅ Verified |
| Checkout Validation | ✅ Verified |
| Duplicate Order Prevention | ✅ Verified |
| Lost-Response Recovery | ✅ Verified |
| Delivery Tracking | ✅ Verified |
| Network Recovery | ✅ Verified |
| Session Recovery | ✅ Verified |
| Responsive UI | ✅ Verified |
| TypeScript Compilation | ✅ Passed |
| Backend Smoke Tests | ✅ Passed |
| Android Bundle Export | ✅ Passed |
| Native Android APK | Pending build and installation |
| Demonstration Video | Pending recording |

---

## Table of Contents

- [Application Preview](#application-preview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Application Navigation](#application-navigation)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Configuration](#environment-configuration)
- [Android APK Build and Installation](#android-apk-build-and-installation)
- [State Management and Persistence](#state-management-and-persistence)
- [Database Design](#database-design)
- [REST API Documentation](#rest-api-documentation)
- [Demo Credentials](#demo-credentials)
- [Checkout and Order Reliability](#checkout-and-order-reliability)
- [Delivery Status Tracking](#delivery-status-tracking)
- [Demo Data and Testing Scenarios](#demo-data-and-testing-scenarios)
- [Responsive UI](#responsive-ui)
- [Testing and Verification](#testing-and-verification)
- [Assumptions and Limitations](#assumptions-and-limitations)
- [AI and Development Tools Disclosure](#ai-and-development-tools-disclosure)
- [Developer](#developer)

---

## Application Preview

### Menu and Food Discovery

| Home | Food Details | Quantity Selection |
|:---:|:---:|:---:|
| <img src="./screenshots/home.jpeg" width="220" alt="FoodGo home screen"> | <img src="./screenshots/food-details.jpeg" width="220" alt="Food details"> | <img src="./screenshots/quantity.jpeg" width="220" alt="Quantity selection"> |

### Shopping Cart and Checkout

| Shopping Cart | Empty Cart | Checkout |
|:---:|:---:|:---:|
| <img src="./screenshots/cart.jpeg" width="220" alt="Shopping cart"> | <img src="./screenshots/empty-cart.jpeg" width="220" alt="Empty shopping cart"> | <img src="./screenshots/checkout.jpeg" width="220" alt="Checkout review"> |

### Server-Side Price Validation

| Original Total | Price Change | Updated Price Accepted |
|:---:|:---:|:---:|
| <img src="./screenshots/original-total.jpeg" width="220" alt="Original total of Rs. 450"> | <img src="./screenshots/price-change.jpeg" width="220" alt="Price changed from Rs. 450 to Rs. 490"> | <img src="./screenshots/updated-total.jpeg" width="220" alt="Updated total accepted"> |

### Order Processing

| Order Confirmation | Delivery Tracking | Delivered Order |
|:---:|:---:|:---:|
| <img src="./screenshots/confirmation.jpeg" width="220" alt="Order confirmation"> | <img src="./screenshots/tracking.jpeg" width="220" alt="Delivery tracking"> | <img src="./screenshots/delivered.jpeg" width="220" alt="Delivered order"> |

### Error Handling

| Unavailable Item | Network Error | Session Expiration |
|:---:|:---:|:---:|
| <img src="./screenshots/unavailable.jpeg" width="220" alt="Unavailable item warning"> | <img src="./screenshots/network-error.jpeg" width="220" alt="Network error"> | <img src="./screenshots/session-expired.jpeg" width="220" alt="Expired session"> |

### Lost-Response Recovery

| Retry Order | Recovered Order | Duplicate Prevention |
|:---:|:---:|:---:|
| <img src="./screenshots/retry.jpeg" width="220" alt="Retry order"> | <img src="./screenshots/order-recovered.jpeg" width="220" alt="Recovered order confirmation"> | <img src="./screenshots/duplicate-prevention.jpeg" width="220" alt="Order history following recovery"> |

### Order History and Availability

| Order History | Cancelled Order | Sold-Out Item |
|:---:|:---:|:---:|
| <img src="./screenshots/history.jpeg" width="220" alt="Order history"> | <img src="./screenshots/cancelled.jpeg" width="220" alt="Cancelled order"> | <img src="./screenshots/sold-out.jpeg" width="220" alt="Sold-out food item"> |

---

## Key Features

### Menu and Food Discovery

- Dynamic menu retrieval from a REST API.
- Food category filtering.
- Individual food detail screens.
- Food images with fallback handling.
- Current food availability indicators.
- Disabled ordering for unavailable items.
- Pull-to-refresh functionality.
- Loading, empty and error states.

### Shopping Cart

- Add food items to the cart.
- Increase and decrease item quantities.
- Remove individual cart items.
- Merge repeated items into a single cart line.
- Automatic subtotal calculation.
- Positive integer quantity validation.
- Empty cart handling.
- Persistent cart storage using AsyncStorage.
- Protection against cart modifications during unresolved checkout attempts.

### Checkout

- Server-authoritative checkout validation.
- Current item price and availability verification.
- Server-calculated subtotal, delivery fee and final total.
- Previous and updated price comparison.
- Explicit customer acceptance of changed prices.
- Unavailable-item rejection.
- Checkout loading and error states.

### Order Processing

- Unique checkout request IDs.
- Persistent pending checkout requests.
- Duplicate submission prevention.
- Transactional SQLite order creation.
- Safe retry after network interruptions.
- Recovery from lost order responses.
- Order confirmation with a unique order reference.
- Cart clearing after receiving a verified order response.

### Delivery Tracking

- Simulated delivery status progression.
- Order status timeline.
- Automatic order status polling.
- Manual refresh and retry.
- Refresh when returning to the application.
- Customer-specific order history.
- Cancelled-order identification.
- Historical order price preservation.

### Reliability and Error Recovery

- Network interruption recovery.
- HTTP 401 session recovery demonstration.
- Server-side quantity and availability validation.
- Idempotent order submission.
- Customer order ownership verification.
- Persistent checkout recovery after application restart.
- User-friendly error messages.

---

## Technology Stack

| Category | Technology | Version |
|---|---|---|
| Mobile Framework | React Native | 0.88.2 |
| Development Framework | Expo | 58.1.4 |
| UI Library | React | 19.3.0 |
| Programming Language | TypeScript | 6.0.3 |
| Navigation | Expo Router | 58.1.1 |
| State Management | Zustand | 5.1.0 |
| Local Storage | AsyncStorage | 2.2.0 |
| HTTP Client | Axios | 1.22.0 |
| Backend Runtime | Node.js | 24 recommended |
| Backend Framework | Express.js | 5.3.0 |
| Database | SQLite | Built-in node:sqlite |
| Request ID Generation | Expo Crypto | Expo-compatible |
| API Testing | Node.js Test Runner | Built-in |
| Android Build | Expo Application Services | EAS Build |
| Version Control | Git and GitHub | — |

Dependency versions are recorded in the mobile and backend package lockfiles.

### Development Environment

- macOS
- Visual Studio Code
- Node.js and npm
- Expo Go
- Android Studio
- Git and GitHub

---

## System Architecture

FoodGo follows a client-server architecture with separate responsibilities for presentation, application state, API communication, checkout validation and database persistence.

```mermaid
flowchart TD
    A[React Native Application] --> B[Expo Router Screens]
    B --> C[Zustand Stores]
    C --> D[AsyncStorage]
    B --> E[Axios API Services]
    C --> E
    E --> F[Express REST API]
    F --> G[Checkout Validation]
    F --> H[Order Management]
    F --> I[Delivery Tracking]
    G --> J[Menu JSON Fixture]
    H --> K[(SQLite Database)]
    I --> K
```

### Architecture Responsibilities

| Layer | Responsibility |
|---|---|
| Presentation | Screens, user interactions and visual feedback |
| Navigation | Screen transitions and dynamic routes |
| State Management | Menu, cart and pending checkout state |
| Local Persistence | Cart recovery and checkout references |
| API Services | HTTP communication and response handling |
| Backend | Business validation, pricing and order processing |
| Database | Persistent orders, order lines and status events |

The backend determines current item prices, availability, delivery fees, order totals and delivery statuses.

---

## Application Navigation

```mermaid
flowchart TD
    A[Home] --> B[Food Details]
    A --> C[Shopping Cart]
    B --> C
    C --> D[Checkout Review]
    D --> E{Server Validation}
    E -->|Price changed| F[Accept Updated Price]
    F --> G[Place Order]
    E -->|Valid| G
    E -->|Unavailable| C
    G --> H{Order Response}
    H -->|Confirmed| I[Order Confirmation]
    H -->|Uncertain| J[Retry Order]
    J --> G
    I --> K[Delivery Tracking]
    A --> L[Order History]
    L --> K
```

The application provides bottom navigation between Home, Cart and Orders.

Additional routes support food details, checkout review, order confirmation and individual delivery tracking.

---

## Project Structure

```text
foodgo/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── cart.tsx
│   ├── checkout.tsx
│   ├── confirmation.tsx
│   ├── food/
│   │   └── [id].tsx
│   └── orders/
│       ├── index.tsx
│       └── [id].tsx
├── backend/
│   ├── database.js
│   ├── demo.js
│   ├── menu.json
│   ├── server.js
│   ├── server.test.js
│   ├── test.js
│   ├── tracking.js
│   ├── package.json
│   └── package-lock.json
├── components/
├── data/
├── hooks/
│   └── useOrderQuery.ts
├── services/
│   ├── api.ts
│   ├── checkoutApi.ts
│   └── orderApi.ts
├── store/
│   ├── cartStore.ts
│   └── menuStore.ts
├── types/
├── screenshots/
├── .env.example
├── .gitignore
├── app.json
├── eas.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── TEST_RESULTS.md
```

### Main Application Files

| File | Purpose |
|---|---|
| `app/_layout.tsx` | Root navigation and cart hydration |
| `app/index.tsx` | Menu browsing and category filtering |
| `app/food/[id].tsx` | Individual food details |
| `app/cart.tsx` | Shopping cart management |
| `app/checkout.tsx` | Checkout validation and submission |
| `app/confirmation.tsx` | Successful order confirmation |
| `app/orders/index.tsx` | Customer order history |
| `app/orders/[id].tsx` | Delivery tracking |
| `store/cartStore.ts` | Persistent cart and checkout state |
| `store/menuStore.ts` | Menu loading and state management |
| `services/api.ts` | Axios configuration |
| `services/checkoutApi.ts` | Checkout API integration |
| `services/orderApi.ts` | Order history and tracking requests |
| `hooks/useOrderQuery.ts` | Refresh, polling and request lifecycle |
| `backend/server.js` | Express routes and checkout business rules |
| `backend/database.js` | SQLite schema and initialization |
| `backend/tracking.js` | Delivery status progression |
| `backend/demo.js` | Demonstration data management |

---

## Installation and Setup

### Prerequisites

Install the following tools before running the application.

- Node.js 24 recommended
- npm
- Git
- A compatible Android device or Android Studio emulator
- Expo Go compatible with Expo SDK 58

The backend uses the built-in `node:sqlite` module. A separate SQLite server installation is unnecessary.

### Step 1 — Clone the Repository

```bash
git clone https://github.com/masfak914-coder/foodgo.git
cd foodgo
```

### Step 2 — Install and Start the Backend

Open the first terminal in the project root.

```bash
cd backend
npm ci
npm start
```

The backend listens on port `3000` by default.

Keep this terminal running while using FoodGo.

### Step 3 — Verify the Backend

Open the following endpoints from the development computer.

| Endpoint | Expected Response |
|---|---|
| `http://localhost:3000/health` | API health response |
| `http://localhost:3000/menu` | Four menu items |

Alternatively, run the following commands.

```bash
curl http://localhost:3000/health
curl http://localhost:3000/menu
```

Expected health response:

```json
{
  "status": "ok"
}
```

The root URL `/` returns HTTP 404 because the backend provides specific REST API endpoints.

### Step 4 — Install Mobile Dependencies

Open a second terminal in the project root.

```bash
npm ci
```

### Step 5 — Configure Environment Variables

Create a root-level `.env` file using `.env.example` as a template.

On macOS or Linux:

```bash
cp -n .env.example .env
```

Configure the backend address according to the selected testing environment.

### Step 6 — Start the Mobile Application

```bash
npx expo start --clear
```

- Press `a` to open the application on a running Android emulator.
- Scan the QR code using a compatible Expo Go client on a physical device.

The backend must remain running and reachable from the testing device.

---

## Environment Configuration

### Android Studio Emulator

```dotenv
EXPO_PUBLIC_API_URL=http://10.0.2.2:3000
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

### Physical Android Device

Connect the computer and Android device to the same trusted Wi-Fi network.

Find the computer's local IPv4 address.

On macOS:

```bash
ipconfig getifaddr en0
```

On Windows:

```bash
ipconfig
```

Configure the root `.env` file using the computer's reachable LAN address.

```dotenv
EXPO_PUBLIC_API_URL=http://192.168.1.105:3000
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

The IP address above is an example. Replace it with the actual backend host address.

Verify connectivity from the phone's browser.

```text
http://HOST_LAN_IP:3000/health
```

Restart Expo after changing environment variables.

```bash
npx expo start --clear
```

### API Address Reference

| Environment | API Base URL |
|---|---|
| Android Studio Emulator | `http://10.0.2.2:3000` |
| iOS Simulator | `http://localhost:3000` |
| Local Web Browser | `http://localhost:3000` |
| Physical Android Device | `http://HOST_LAN_IP:3000` |
| Distributed Android APK | A backend URL reachable by the reviewer |

### Environment Variables

| Variable | Purpose | Normal Value |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | Backend API address | Environment-dependent |
| `EXPO_PUBLIC_DEMO_401` | Simulate an expired order session | `0` |
| `EXPO_PUBLIC_DEMO_LOST_RESPONSE` | Simulate a lost order response | `0` |
| `PORT` | Backend listening port | `3000` |
| `FOODGO_DB` | SQLite database location | `backend/foodgo.db` |

The `EXPO_PUBLIC_` variables are embedded in the mobile application bundle.

Private credentials and sensitive information must not be stored in these variables.

Keep the local `.env` file outside version control.

---

## Android APK Build and Installation

FoodGo includes an EAS preview build profile for generating an Android APK.

### Configure the Backend Address

Before generating a distributed APK, configure a backend address that the intended reviewer can access.

Set `EXPO_PUBLIC_API_URL` through the EAS preview environment or provide a valid URL through the preview build profile.

Remove any placeholder API URL from `eas.json` before building.

Keep the normal demonstration flags disabled.

```dotenv
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

The Android emulator address `10.0.2.2` is intended for local emulator testing.

### Build the APK

Sign in to Expo using an account with access to the configured EAS project.

```bash
npx eas-cli@latest login
```

Generate the Android preview APK.

```bash
npx eas-cli@latest build --platform android --profile preview
```

Developers using a separate Expo account may need to associate their local copy with their own EAS project.

### Install the APK

1. Download the APK from the completed EAS build.
2. Transfer the APK to an Android device.
3. Allow installation from the selected trusted source if prompted.
4. Install and open FoodGo.
5. Verify that the backend is reachable.
6. Complete a test order.
7. Open the delivery timeline and order history.

Alternatively, install using Android Debug Bridge.

```bash
adb install -r FoodGo.apk
```

The API address is embedded during the build.

The APK download link will be added after native build and installation verification.

---

## State Management and Persistence

FoodGo uses Zustand for application state and AsyncStorage for persistent cart storage.

### Persisted State

- Shopping cart items.
- Selected quantities.
- Original draft prices.
- Pending checkout request.
- Last confirmed order ID.

Storage key:

```text
foodgo-cart
```

### Cart Hydration

The root layout restores persisted cart state during application startup.

Customers can resume shopping after reopening the application.

The application also restores unresolved checkout attempts so that the original request can be safely retried.

### Cache Strategy

| Data | Storage Strategy |
|---|---|
| Menu | Retrieved from the backend and held in memory |
| Shopping Cart | Zustand and AsyncStorage |
| Draft Prices | Retained until checkout validation |
| Pending Checkout | Persisted locally for recovery |
| Order History | Retrieved from the backend |
| Delivery Status | Refreshed through polling and lifecycle events |
| Historical Prices | Stored independently in SQLite |

The backend revalidates current item prices and availability before creating a new order.

### Cart Persistence Evidence

| Before Restart | After Restart |
|:---:|:---:|
| <img src="./screenshots/cart-before-restart.jpeg" width="240" alt="Cart before restart"> | <img src="./screenshots/cart-after-restart.jpeg" width="240" alt="Cart after restart"> |

Cart restoration was manually verified by terminating and reopening the application.

---

## Database Design

FoodGo uses SQLite for persistent order storage.

The database schema is initialized automatically when the backend starts.

Default location:

```text
backend/foodgo.db
```

### Database Tables

| Table | Responsibility |
|---|---|
| `orders` | Order identity, customer ownership, request ID, totals and current status |
| `order_lines` | Purchased items, quantities and original unit prices |
| `status_events` | Delivery status changes and timestamps |

### Database Relationships

```mermaid
erDiagram
    ORDERS ||--|{ ORDER_LINES : contains
    ORDERS ||--|{ STATUS_EVENTS : records

    ORDERS {
        TEXT id PK
        TEXT customer_id
        TEXT request_id
        TEXT fingerprint
        INTEGER subtotal
        INTEGER delivery_fee
        INTEGER total
        TEXT status
        TEXT created_at
    }

    ORDER_LINES {
        TEXT order_id FK
        TEXT menu_item_id
        TEXT name
        INTEGER unit_price
        INTEGER quantity
    }

    STATUS_EVENTS {
        TEXT order_id FK
        TEXT status
        TEXT occurred_at
    }
```

### Data Integrity

SQLite enforces a unique customer and request ID combination.

```sql
UNIQUE(customer_id, request_id)
```

This constraint supports duplicate-order prevention.

Order creation uses a database transaction to save order information, associated order lines and initial status consistently.

Historical order prices remain independent of later changes to the menu fixture.

---

## REST API Documentation

Local base URL:

```text
http://localhost:3000
```

### Available Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/health` | No | Check API health |
| GET | `/menu` | No | Retrieve menu items |
| POST | `/checkout/validate` | Yes | Validate current prices and availability |
| POST | `/orders` | Yes | Create or recover an order |
| GET | `/me/orders` | Yes | Retrieve customer order history |
| GET | `/orders/:id` | Yes | Retrieve individual order details |

### Retrieve Menu

```bash
curl http://localhost:3000/menu
```

### Validate Checkout

```bash
curl -X POST http://localhost:3000/checkout/validate \
  -H "Authorization: Bearer demo-token" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "menuItemId": "1",
        "quantity": 2,
        "expectedUnitPrice": 200
      }
    ],
    "expectedTotal": 450
  }'
```

Expected checkout values using the original menu fixture:

```json
{
  "lines": [
    {
      "menuItemId": "1",
      "name": "Chicken Burger",
      "unitPrice": 200,
      "quantity": 2,
      "lineTotal": 400
    }
  ],
  "subtotal": 400,
  "deliveryFee": 50,
  "total": 450,
  "priceChanged": false
}
```

### Create an Order

Run the following example against disposable demonstration data.

```bash
curl -X POST http://localhost:3000/orders \
  -H "Authorization: Bearer demo-token" \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "items": [
      {
        "menuItemId": "1",
        "quantity": 2,
        "expectedUnitPrice": 200
      }
    ],
    "expectedTotal": 450
  }'
```

Repeating an equivalent request with the same customer and request ID returns the original order.

Generate a new UUID for each genuinely new checkout attempt.

### Retrieve Order History

```bash
curl http://localhost:3000/me/orders \
  -H "Authorization: Bearer demo-token"
```

### Retrieve Order Details

Replace `ORDER_ID` with an existing order reference.

```bash
curl http://localhost:3000/orders/ORDER_ID \
  -H "Authorization: Bearer demo-token"
```

### HTTP Response Codes

| Status | Meaning |
|---|---|
| 200 | Successful request or recovered order |
| 201 | New order created |
| 400 | Invalid request or cart data |
| 401 | Invalid demonstration session |
| 404 | Resource unavailable or inaccessible |
| 409 | Price change, unavailable item or request conflict |
| 500 | Internal server error |

---

## Demo Credentials

FoodGo uses fixed fictional bearer tokens for assessment purposes.

| Customer | Token | Purpose |
|---|---|---|
| Primary Customer | `demo-token` | Main ordering workflow |
| Secondary Customer | `second-token` | Customer ownership verification |
| Expired Session | `expired-demo-token` | HTTP 401 recovery demonstration |

Example authentication header:

```http
Authorization: Bearer demo-token
```

Order endpoints restrict access to the corresponding customer.

These demonstration credentials are intended exclusively for assessment testing.

---

## Checkout and Order Reliability

### Server-Authoritative Pricing

The mobile application maintains draft prices while customers manage their carts.

During checkout, the backend retrieves the current menu and recalculates:

- Individual item prices.
- Item availability.
- Line totals.
- Subtotal.
- Delivery fee.
- Final order total.

If a price changes, FoodGo displays the previous and updated totals and requires explicit customer acceptance.

### Price Change Example

| Description | Original | Updated |
|---|---:|---:|
| Chicken Burger Unit Price | Rs. 200 | Rs. 220 |
| Quantity | 2 | 2 |
| Subtotal | Rs. 400 | Rs. 440 |
| Delivery Fee | Rs. 50 | Rs. 50 |
| **Final Total** | **Rs. 450** | **Rs. 490** |

The backend checks prices again during order creation to prevent stale checkout submissions.

### Duplicate Order Prevention

FoodGo implements an idempotent checkout workflow.

1. The customer validates the cart.
2. The customer accepts any changed prices.
3. The application generates a unique request ID.
4. The pending checkout request is persisted.
5. The backend checks for an existing order associated with the customer and request ID.
6. A new order is created inside a SQLite transaction when no matching order exists.
7. An equivalent retry returns the existing order.
8. Reusing the same request ID with different checkout data returns a conflict.

Rapid submission attempts and repeated requests were tested to verify duplicate-order prevention.

### Lost-Response Recovery

The backend supports a controlled failure scenario in which an order is committed before the client receives a response.

```mermaid
sequenceDiagram
    participant C as Customer
    participant A as FoodGo App
    participant S as Express API
    participant D as SQLite Database

    C->>A: Place Order
    A->>A: Persist pending request
    A->>S: Submit checkout request
    S->>D: Create order transaction
    D-->>S: Commit successful
    S--xA: Response withheld
    A-->>C: Display Retry Order
    C->>A: Retry Order
    A->>S: Resubmit same request ID
    S->>D: Retrieve existing order
    D-->>S: Return original order
    S-->>A: Return confirmed receipt
    A->>A: Save reference and clear cart
    A-->>C: Order confirmed
```

The API client uses an eight-second timeout.

The controlled lost-response scenario withholds the initial order response for twelve seconds.

A retry using the original request ID retrieves the committed order without creating another order.

Pending checkout recovery was also manually tested after application restart.

### Verified Recovery Result

| Verification | Result |
|---|---|
| Initial order committed | Yes |
| Client timeout reproduced | Yes |
| Pending checkout retained | Yes |
| Order count before retry | 1 |
| Original order ID recovered | Yes |
| Order count after retry | 1 |
| Duplicate order created | No |

---

## Delivery Status Tracking

FoodGo simulates delivery progression using server-side timestamps and stored status events.

| Status | Approximate Elapsed Time |
|---|---|
| Confirmed | 0 seconds |
| Preparing | 15 seconds |
| Out for Delivery | 30 seconds |
| Delivered | 45 seconds |
| Cancelled | Terminal demonstration status |

```mermaid
flowchart LR
    A[Confirmed] --> B[Preparing]
    B --> C[Out for Delivery]
    C --> D[Delivered]
    A --> E[Cancelled Demo Order]
```

The backend calculates elapsed delivery stages when order information is requested.

The tracking screen supports:

- Automatic polling approximately every five seconds.
- Refreshing when the application returns to the foreground.
- Manual refresh and retry.
- Stored delivery status events.
- Separate identification of cancelled orders.

Automatic delivery progression was manually verified through the delivered state.

Delivery tracking is simulated using timestamps. Live GPS tracking is outside the project scope.

---

## Demo Data and Testing Scenarios

### Default Menu Fixture

| ID | Food Item | Category | Price | Available |
|---|---|---|---:|---|
| 1 | Chicken Burger | Burgers | Rs. 200 | Yes |
| 2 | Beef Burger | Burgers | Rs. 350 | Yes |
| 3 | Cheese Pizza | Pizza | Rs. 450 | Yes |
| 4 | Chicken Pizza | Pizza | Rs. 500 | No |

Fixed delivery fee: Rs. 50.

Menu fixture:

```text
backend/menu.json
```

The backend reads the fixture during menu retrieval and checkout validation.

### Scenario 1 — Successful Order

1. Open FoodGo.
2. Select Chicken Burger.
3. Set the quantity to two.
4. Add the item to the cart.
5. Open Checkout.
6. Select Validate Checkout.
7. Verify the Rs. 450 total.
8. Select Place Order.
9. Verify the confirmation and order history.
10. Open the delivery timeline.

Expected calculation:

```text
2 × Rs. 200 = Rs. 400
Delivery fee = Rs. 50
Final total = Rs. 450
```

### Scenario 2 — Price Change

1. Add two Chicken Burgers at Rs. 200 each.
2. Open `backend/menu.json`.
3. Change the price of item ID `1` from `200` to `220`.
4. Save the file.
5. Validate the existing cart.
6. Review the previous total of Rs. 450 and updated total of Rs. 490.
7. Select Accept New Price.
8. Verify that Place Order becomes available.

Restore the original Rs. 200 price after testing.

Evidence:

- [Original total](./screenshots/original-total.jpeg)
- [Price change warning](./screenshots/price-change.jpeg)
- [Accepted updated total](./screenshots/updated-total.jpeg)

### Scenario 3 — Unavailable Food

1. Add an available Beef Burger to the cart.
2. Set its `available` property to `false` in `backend/menu.json`.
3. Save the fixture.
4. Validate checkout.
5. Verify that the application identifies the unavailable item.
6. Return to the cart and remove the item.
7. Restore the original availability value.

Evidence:

- [Unavailable item warning](./screenshots/unavailable.jpeg)
- [Sold-out food](./screenshots/sold-out.jpeg)

### Scenario 4 — Lost Response and Safe Retry

Set the following mobile environment variable.

```dotenv
EXPO_PUBLIC_DEMO_LOST_RESPONSE=1
```

Restart Expo.

```bash
npx expo start --clear
```

1. Add two Chicken Burgers to the cart.
2. Validate checkout.
3. Select Place Order.
4. Wait for the controlled response timeout.
5. Verify that the pending checkout is retained.
6. Select Retry Order.
7. Verify that the original order is recovered.
8. Open order history.
9. Confirm that the retry did not create another order.

Restore normal operation after testing.

```dotenv
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

Evidence:

- [Retry order](./screenshots/retry.jpeg)
- [Recovered order confirmation](./screenshots/order-recovered.jpeg)
- [Order history following recovery](./screenshots/duplicate-prevention.jpeg)

### Scenario 5 — Pending Checkout Recovery After Restart

1. Enable the lost-response simulation.
2. Submit a valid order.
3. Wait for the Retry Order option.
4. Completely close the application.
5. Reopen the application.
6. Resume the unresolved checkout.
7. Retry the original request.
8. Verify that the original order is recovered without duplication.

Disable the demonstration flag after testing.

### Scenario 6 — Expired Session

Set the following environment variable.

```dotenv
EXPO_PUBLIC_DEMO_401=1
```

Restart Expo and open Order History or Order Tracking.

The first order query uses an expired demonstration token. A subsequent retry uses the valid customer token.

Expected behaviour:

- A readable session-expiration message.
- A retry option.
- Successful recovery using the valid demonstration token.
- Existing cart data remains available.

Restore the configuration after testing.

```dotenv
EXPO_PUBLIC_DEMO_401=0
```

Evidence:

- [Session expired](./screenshots/session-expired.jpeg)

### Scenario 7 — Network Interruption

1. Add food items to the cart.
2. Stop the backend using `Ctrl+C`.
3. Refresh the menu or validate checkout.
4. Verify the network error message.
5. Restart the backend using `npm start`.
6. Select Retry.
7. Verify successful recovery and retained cart data.

Evidence:

- [Network error](./screenshots/network-error.jpeg)

### Scenario 8 — Cart Persistence

1. Add food items to the cart.
2. Record the item quantities and subtotal.
3. Completely close the application.
4. Reopen the application.
5. Open the cart.
6. Verify that saved items, quantities and draft prices remain available.

Evidence:

- [Cart before restart](./screenshots/cart-before-restart.jpeg)
- [Cart after restart](./screenshots/cart-after-restart.jpeg)

### Scenario 9 — Rapid Order Submission

1. Prepare a valid checkout.
2. Validate the current total.
3. Rapidly tap Place Order multiple times.
4. Open order history.
5. Verify that only one order was created for the checkout attempt.

### Scenario 10 — Cancelled Order

Run the following command from the backend directory.

```bash
node demo.js seed
```

Open Order History and verify that the cancelled order displays its original total and cancellation status.

Evidence:

- [Cancelled order](./screenshots/cancelled.jpeg)

### Reset Demonstration Data

Stop the backend before resetting the demonstration database.

Run the following commands from the backend directory.

```bash
node demo.js reset
node demo.js seed
npm start
```

**Warning:** The reset command permanently removes all orders, order lines and status events from the selected demonstration database.

Restore manually edited menu prices and availability values separately.

Resolve any pending checkout before clearing application storage.

---

## Responsive UI

FoodGo supports portrait mobile layouts with scrollable content, consistent spacing and accessible navigation controls.

Manual testing was completed across two screen sizes.

| Smaller Screen | Larger Screen |
|:---:|:---:|
| <img src="./screenshots/small-screen.png" width="240" alt="FoodGo smaller screen layout"> | <img src="./screenshots/large-screen.png" width="240" alt="FoodGo larger screen layout"> |
| 1080 × 2400 capture | 1280 × 2856 capture |

### Responsive Testing Coverage

| UI Component | Result |
|---|---|
| Home screen layout | PASS |
| Food card alignment | PASS |
| Category controls | PASS |
| Product information readability | PASS |
| Cart quantity controls | PASS |
| Checkout payment summary | PASS |
| Bottom navigation | PASS |
| Checkout action buttons | PASS |
| Content scrolling | PASS |
| Visible text overflow checks | PASS |

The screenshots demonstrate the Home screen presentation at two captured resolutions.

Cart and Checkout interactions were additionally tested manually across the two screen sizes.

---

## Testing and Verification

### TypeScript Verification

Run from the project root.

```bash
npm run typecheck
```

### Backend Automated Tests

Run from the backend directory.

```bash
npm test
```

For isolated testing with an in-memory SQLite database on macOS or Linux:

```bash
FOODGO_DB=:memory: npm test
```

### Android Bundle Verification

Run from the project root.

```bash
npx expo export --platform android
```

This command verifies Android JavaScript bundling and asset export.

A separate native build is required to generate an installable APK.

### Automated and API Verification

| Verification | Result |
|---|---|
| TypeScript compilation | ✅ PASS |
| Android bundle export | ✅ PASS |
| Backend automated test runner | ✅ PASS |
| Backend health endpoint | ✅ PASS |
| Menu fixture validation | ✅ PASS |
| Unknown API route handling | ✅ PASS |
| Original checkout total | ✅ PASS |
| Updated checkout total | ✅ PASS |
| Stale-price rejection | ✅ PASS |
| Unavailable-item rejection | ✅ PASS |
| Lost-response backend simulation | ✅ PASS |
| Duplicate order prevention | ✅ PASS |
| Conflicting request rejection | ✅ PASS |
| Customer ownership verification | ✅ PASS |
| Invalid-token rejection | ✅ PASS |
| Historical order total preservation | ✅ PASS |
| Delivery progression logic | ✅ PASS |
| Cancelled-order fixture | ✅ PASS |

### Manual Mobile Verification

| Verification | Result |
|---|---|
| Cart persistence after restart | ✅ PASS |
| Rapid repeated order submission | ✅ PASS |
| Network interruption recovery | ✅ PASS |
| Session expiration recovery | ✅ PASS |
| Pending checkout recovery after restart | ✅ PASS |
| Automatic delivery progression | ✅ PASS |
| Responsive Cart and Checkout layouts | ✅ PASS |

The repository's automated HTTP smoke tests cover the health endpoint, menu fixture and unknown routes.

Additional checkout, recovery, authentication and ownership checks were performed separately using an isolated SQLite database.

Manual functional testing was performed using the mobile application.

Detailed test cases, actual results, evidence and remaining verification activities are documented in [TEST_RESULTS.md](./TEST_RESULTS.md).

---

## Assumptions and Limitations

- FoodGo is a single-restaurant assessment prototype.
- Customer identities and menu information are fictional.
- The application uses a fixed delivery fee of Rs. 50.
- The backend must remain available for checkout and order tracking.
- Cart data is persisted locally, but complete offline ordering is outside the project scope.
- Customer authentication uses demonstration bearer tokens.
- Delivery statuses are simulated using server-side timestamps.
- Real payments, payment credential storage and live GPS tracking are outside the project scope.
- Remote food images depend on internet connectivity and include fallback handling.
- The APK requires a reachable backend address configured during the build.
- Local HTTP communication and permissive CORS are intended for trusted development environments.
- Fixed demonstration credentials are unsuitable for production use.
- Advanced recovery from device-storage failures remains a limitation.
- Automated repository test coverage currently focuses on backend smoke tests.
- Native APK installation and distribution verification remain separate release activities.

---

## AI and Development Tools Disclosure

ChatGPT and GitHub Copilot were used during development for project planning, substantial code generation, implementation guidance, debugging, test preparation and documentation.

Development and verification activities included:

- Application architecture planning.
- React Native component implementation.
- Backend REST API development.
- SQLite database integration.
- Checkout validation and order recovery logic.
- TypeScript compilation.
- Android bundle export.
- Backend API verification.
- Manual mobile application testing.
- Documentation preparation and review.

The developer performed manual application testing and is responsible for understanding, maintaining and demonstrating the submitted implementation.

Additional verification results and testing limitations are documented in [TEST_RESULTS.md](./TEST_RESULTS.md).

---

## Developer

**Mohammed Ashfak**

Aspiring Software Engineer | Mobile & Full-Stack Developer

- [GitHub Profile](https://github.com/masfak914-coder)
- [Portfolio](https://portfolio-kappa-olive-43.vercel.app)
- [FoodGo Repository](https://github.com/masfak914-coder/foodgo)

---

Developed for the APP-04 Mobile Application Development Assessment.