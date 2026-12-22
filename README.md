# FoodGo — Food Ordering & Delivery Status
# FoodGo — Food Ordering & Delivery Status

### APP-04 | Mobile Application Development Assessment

![React Native](https://img.shields.io/badge/React_Native-0.88.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24_LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.3.0-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

## Project Overview

FoodGo is a cross-platform food ordering and delivery tracking application developed using React Native, Expo, TypeScript, Node.js, Express and SQLite.

The application enables customers to browse restaurant menus, manage a persistent shopping cart, review server-calculated prices, place orders and track simulated delivery progress.

The project focuses on reliable order processing, server-side validation, persistent application state and recovery from network interruptions.

FoodGo was developed for the APP-04 Mobile Application Development Assessment.

All menu items, customer identities and delivery activities are fictional. The application does not collect payment credentials or process real financial transactions.

---

## Table of Contents

- [Key Features](#key-features)
- [Application Preview](#application-preview)
- [Submission Resources](#submission-resources)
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
- [Testing and Verification](#testing-and-verification)
- [Assumptions and Limitations](#assumptions-and-limitations)
- [AI and Development Tools Disclosure](#ai-and-development-tools-disclosure)
- [Developer](#developer)

---

## Key Features

### Menu and Food Discovery

- Dynamic menu retrieval from a REST API.
- Food category filtering.
- Individual food detail screens.
- Food images and fallback handling.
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

- Backend-authoritative checkout validation.
- Server-calculated item prices.
- Delivery fee and final total calculation.
- Previous and updated price comparison.
- Explicit customer acceptance of price changes.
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
- Cart clearing after receiving a confirmed order response.

### Delivery Tracking

- Simulated delivery status progression.
- Order status timeline.
- Automatic order status polling.
- Manual refresh and retry.
- Refresh when returning to the application.
- Customer-specific order history.
- Cancelled-order identification.
- Historical order price preservation.

### Reliability and Error Handling

- Network failure recovery.
- HTTP 401 session recovery demonstration.
- Server-side quantity and availability validation.
- Idempotent order creation.
- Customer order ownership verification.
- Persistent checkout recovery.
- User-friendly error messages.

---

## Application Preview

The following screenshots illustrate the main application workflow and failure recovery scenarios.

### Menu and Shopping

| Home | Food Details | Shopping Cart |
|:---:|:---:|:---:|
| <img src="./screenshots/home.jpeg" width="220" alt="FoodGo home screen"> | <img src="./screenshots/food-details.jpeg" width="220" alt="Food details screen"> | <img src="./screenshots/cart.jpeg" width="220" alt="Shopping cart screen"> |

### Checkout and Delivery

| Checkout | Order Confirmation | Delivery Tracking |
|:---:|:---:|:---:|
| <img src="./screenshots/checkout.jpeg" width="220" alt="Checkout review"> | <img src="./screenshots/confirmation.jpeg" width="220" alt="Order confirmation"> | <img src="./screenshots/tracking.jpeg" width="220" alt="Delivery tracking"> |

### Order History and Failure Recovery

| Order History | Price Change | Safe Retry |
|:---:|:---:|:---:|
| <img src="./screenshots/history.jpeg" width="220" alt="Order history"> | <img src="./screenshots/price-change.jpeg" width="220" alt="Price change confirmation"> | <img src="./screenshots/retry.jpeg" width="220" alt="Lost response recovery"> |

---

## Submission Resources

| Resource | Link |
|---|---|
| Source Code | [GitHub Repository](https://github.com/masfak914-coder/foodgo) |
| Android APK | [Download APK](YOUR_APK_DOWNLOAD_LINK) |
| Video Demonstration | [Watch Demonstration](YOUR_DEMO_VIDEO_LINK) |
| Test Results | [View Test Results](./TEST_RESULTS.md) |
| Application Screenshots | [View Screenshots](./screenshots/) |

---

## Technology Stack

The following package versions are resolved from the project's dependency lockfiles.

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
| Backend Runtime | Node.js | 24 LTS recommended |
| Backend Framework | Express.js | 5.3.0 |
| Database | SQLite | Built-in node:sqlite |
| Request ID Generation | Expo Crypto | Expo-compatible |
| API Testing | Node.js Test Runner | Built-in |
| Android Build | Expo Application Services | EAS Build |
| Version Control | Git and GitHub | — |

### Development Environment

- Visual Studio Code
- macOS
- Node.js and npm
- Android Studio
- Expo Go
- GitHub

---

## System Architecture

FoodGo follows a client-server architecture with separate responsibilities for presentation, application state, API communication, business validation and database persistence.

```mermaid
flowchart TD
    A[React Native Application] --> B[Expo Router Screens]
    B --> C[Zustand State Management]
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
| State Management | Cart, menu and pending checkout state |
| Local Persistence | Cart recovery and saved checkout references |
| API Services | HTTP requests and response handling |
| Backend | Business rules, validation and order processing |
| Database | Persistent orders, order lines and status events |

The backend is the authoritative source for current food prices, availability, delivery fees, order totals and delivery statuses.

---

## Application Navigation

```mermaid
flowchart TD
    A[Home] --> B[Food Details]
    A --> C[Shopping Cart]
    B --> C
    C --> D[Checkout Review]
    D --> E{Validation}
    E -->|Price Changed| F[Accept Updated Price]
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

Additional screens support food details, checkout review, order confirmation and individual order tracking.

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
│
├── backend/
│   ├── database.js
│   ├── demo.js
│   ├── menu.json
│   ├── server.js
│   ├── server.test.js
│   ├── tracking.js
│   ├── package.json
│   └── package-lock.json
│
├── components/
│   ├── BottomNav.tsx
│   ├── FoodCard.tsx
│   └── FoodImage.tsx
│
├── data/
│   └── menu.ts
│
├── hooks/
│   └── useOrderQuery.ts
│
├── services/
│   ├── api.ts
│   ├── checkoutApi.ts
│   └── orderApi.ts
│
├── store/
│   ├── cartStore.ts
│   └── menuStore.ts
│
├── types/
│   ├── menu.ts
│   └── order.ts
│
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

### Main Components

| File | Purpose |
|---|---|
| `app/_layout.tsx` | Root navigation and cart hydration |
| `app/index.tsx` | Menu browsing |
| `app/food/[id].tsx` | Individual food details |
| `app/cart.tsx` | Shopping cart management |
| `app/checkout.tsx` | Checkout validation and order submission |
| `app/confirmation.tsx` | Successful order confirmation |
| `app/orders/index.tsx` | Customer order history |
| `app/orders/[id].tsx` | Delivery tracking |
| `store/cartStore.ts` | Persistent cart and checkout state |
| `store/menuStore.ts` | Menu state and loading |
| `services/api.ts` | Axios configuration |
| `services/checkoutApi.ts` | Checkout API integration |
| `services/orderApi.ts` | Order history and tracking API |
| `hooks/useOrderQuery.ts` | Refresh, polling and request lifecycle |
| `backend/server.js` | Express API and checkout business logic |
| `backend/database.js` | SQLite initialization and schema |
| `backend/tracking.js` | Delivery status progression |
| `backend/demo.js` | Demo fixture management |

---

## Installation and Setup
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
| Backend Runtime | Node.js | 24 LTS recommended |
| Backend Framework | Express.js | 5.3.0 |
| Database | SQLite | Built-in node:sqlite |
| Request ID Generation | Expo Crypto | Expo-compatible |
| API Testing | Node.js Test Runner | Built-in |
| Android Build | Expo Application Services | EAS Build |
| Version Control | Git and GitHub | — |

### Development Environment

- Visual Studio Code
- macOS
- Node.js and npm
- Android Studio
- Expo Go
- GitHub

---

## System Architecture

FoodGo follows a client-server architecture with separate responsibilities for presentation, application state, API communication, business validation and database persistence.

```mermaid
flowchart TD
    A[React Native Application] --> B[Expo Router Screens]
    B --> C[Zustand State Management]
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
| State Management | Cart, menu and pending checkout state |
| Local Persistence | Cart recovery and saved checkout references |
| API Services | HTTP requests and response handling |
| Backend | Business rules, validation and order processing |
| Database | Persistent orders, order lines and status events |

The backend is the authoritative source for current food prices, availability, delivery fees, order totals and delivery statuses.

---

## Application Navigation

```mermaid
flowchart TD
    A[Home] --> B[Food Details]
    A --> C[Shopping Cart]
    B --> C
    C --> D[Checkout Review]
    D --> E{Validation}
    E -->|Price Changed| F[Accept Updated Price]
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

Additional screens support food details, checkout review, order confirmation and individual order tracking.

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
│
├── backend/
│   ├── database.js
│   ├── demo.js
│   ├── menu.json
│   ├── server.js
│   ├── server.test.js
│   ├── tracking.js
│   ├── package.json
│   └── package-lock.json
│
├── components/
│   ├── BottomNav.tsx
│   ├── FoodCard.tsx
│   └── FoodImage.tsx
│
├── data/
│   └── menu.ts
│
├── hooks/
│   └── useOrderQuery.ts
│
├── services/
│   ├── api.ts
│   ├── checkoutApi.ts
│   └── orderApi.ts
│
├── store/
│   ├── cartStore.ts
│   └── menuStore.ts
│
├── types/
│   ├── menu.ts
│   └── order.ts
│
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

### Main Components

| File | Purpose |
|---|---|
| `app/_layout.tsx` | Root navigation and cart hydration |
| `app/index.tsx` | Menu browsing |
| `app/food/[id].tsx` | Individual food details |
| `app/cart.tsx` | Shopping cart management |
| `app/checkout.tsx` | Checkout validation and order submission |
| `app/confirmation.tsx` | Successful order confirmation |
| `app/orders/index.tsx` | Customer order history |
| `app/orders/[id].tsx` | Delivery tracking |
| `store/cartStore.ts` | Persistent cart and checkout state |
| `store/menuStore.ts` | Menu state and loading |
| `services/api.ts` | Axios configuration |
| `services/checkoutApi.ts` | Checkout API integration |
| `services/orderApi.ts` | Order history and tracking API |
| `hooks/useOrderQuery.ts` | Refresh, polling and request lifecycle |
| `backend/server.js` | Express API and checkout business logic |
| `backend/database.js` | SQLite initialization and schema |
| `backend/tracking.js` | Delivery status progression |
| `backend/demo.js` | Demo fixture management |

---

## Installation and Setup

### Prerequisites

Install the following tools before running the project.

- Node.js 24 LTS recommended
- npm
- Git
- Visual Studio Code or another code editor
- Android Studio emulator or a compatible Android device
- Expo Go compatible with the project's Expo SDK

The backend uses the built-in `node:sqlite` module. A separate SQLite server installation is unnecessary.

### Step 1 — Clone the repository

```bash
git clone https://github.com/masfak914-coder/foodgo.git
```

```bash
cd foodgo
```

### Step 2 — Start the backend

Open the first terminal.
Install the following tools before running the project.

- Node.js 24 LTS recommended
- npm
- Git
- Visual Studio Code or another code editor
- Android Studio emulator or a compatible Android device
- Expo Go compatible with the project's Expo SDK

The backend uses the built-in `node:sqlite` module. A separate SQLite server installation is unnecessary.

### Step 1 — Clone the repository

```bash
git clone https://github.com/masfak914-coder/foodgo.git
```

```bash
cd foodgo
```

### Step 2 — Start the backend

Open the first terminal.

```bash
cd backend
```

```bash
```

```bash
npm ci
```

```bash
```

```bash
npm start
```

The backend starts on port `3000` by default.

Keep this terminal running while using the application.

### Step 3 — Verify the backend

Open the following URLs in a browser.

| Endpoint | Expected result |
|---|---|
| http://localhost:3000/health | API health response |
| http://localhost:3000/menu | Four seeded menu items |

Expected health response:

```json
{
  "status": "ok"
}
```
The backend starts on port `3000` by default.

Keep this terminal running while using the application.

### Step 3 — Verify the backend

Open the following URLs in a browser.

| Endpoint | Expected result |
|---|---|
| http://localhost:3000/health | API health response |
| http://localhost:3000/menu | Four seeded menu items |

Expected health response:

```json
{
  "status": "ok"
}
```

The root URL `/` intentionally returns HTTP 404 because the backend provides REST API endpoints.
The root URL `/` intentionally returns HTTP 404 because the backend provides REST API endpoints.

### Step 4 — Install mobile dependencies

Open a second terminal in the project root.
### Step 4 — Install mobile dependencies

Open a second terminal in the project root.

```bash
npm ci
```

### Step 5 — Configure environment variables

Create a root-level `.env` file using `.env.example` as a template.

On macOS or Linux:

```bash
cp -n .env.example .env
```

Configure the API address according to the testing environment described below.

### Step 6 — Start Expo

```bash
npx expo start --clear
```

- Press `a` to launch the Android emulator.
- Press `i` to launch the iOS simulator on macOS.
- Scan the QR code using a compatible Expo Go client on a physical device.

---

## Environment Configuration

### Android Studio Emulator
### Step 5 — Configure environment variables

Create a root-level `.env` file using `.env.example` as a template.

On macOS or Linux:

```bash
cp -n .env.example .env
```

Configure the API address according to the testing environment described below.

### Step 6 — Start Expo

```bash
npx expo start --clear
```

- Press `a` to launch the Android emulator.
- Press `i` to launch the iOS simulator on macOS.
- Scan the QR code using a compatible Expo Go client on a physical device.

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

Verify connectivity from the phone's browser using:

```text
http://HOST_LAN_IP:3000/health
```

Restart Expo after changing environment variables.

### API Address Reference

| Environment | API Base URL |
|---|---|
| Android Studio Emulator | `http://10.0.2.2:3000` |
| iOS Simulator | `http://localhost:3000` |
| Web Browser on Host | `http://localhost:3000` |
| Physical Android Device | `http://HOST_LAN_IP:3000` |

### Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | Backend API address | Platform-dependent |
| `EXPO_PUBLIC_DEMO_401` | Simulate an expired order session | `0` |
| `EXPO_PUBLIC_DEMO_LOST_RESPONSE` | Simulate a lost order response | `0` |
| `PORT` | Backend listening port | `3000` |
| `FOODGO_DB` | SQLite database location | `backend/foodgo.db` |

The `EXPO_PUBLIC_` variables are included in the application bundle. Never place private credentials or sensitive information in these variables.

---

## Android APK Build and Installation

FoodGo includes an EAS Build configuration for generating an Android APK.

### Configure the API URL

Before building, ensure that `build.preview.env.EXPO_PUBLIC_API_URL` in `eas.json` contains a reachable API URL.

Replace the existing placeholder value with the appropriate backend address.

Example emulator build configuration:
ipconfig
```

Configure the root `.env` file using the computer's reachable LAN address.

```dotenv
EXPO_PUBLIC_API_URL=http://192.168.1.105:3000
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

The IP address above is an example. Replace it with the actual backend host address.

Verify connectivity from the phone's browser using:

```text
http://HOST_LAN_IP:3000/health
```

Restart Expo after changing environment variables.

### API Address Reference

| Environment | API Base URL |
|---|---|
| Android Studio Emulator | `http://10.0.2.2:3000` |
| iOS Simulator | `http://localhost:3000` |
| Web Browser on Host | `http://localhost:3000` |
| Physical Android Device | `http://HOST_LAN_IP:3000` |

### Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | Backend API address | Platform-dependent |
| `EXPO_PUBLIC_DEMO_401` | Simulate an expired order session | `0` |
| `EXPO_PUBLIC_DEMO_LOST_RESPONSE` | Simulate a lost order response | `0` |
| `PORT` | Backend listening port | `3000` |
| `FOODGO_DB` | SQLite database location | `backend/foodgo.db` |

The `EXPO_PUBLIC_` variables are included in the application bundle. Never place private credentials or sensitive information in these variables.

---

## Android APK Build and Installation

FoodGo includes an EAS Build configuration for generating an Android APK.

### Configure the API URL

Before building, ensure that `build.preview.env.EXPO_PUBLIC_API_URL` in `eas.json` contains a reachable API URL.

Replace the existing placeholder value with the appropriate backend address.

Example emulator build configuration:

```json
{
  "cli": {
    "appVersionSource": "local"
  },
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      },
      "env": {
        "EXPO_PUBLIC_API_URL": "http://10.0.2.2:3000",
        "EXPO_PUBLIC_DEMO_401": "0",
        "EXPO_PUBLIC_DEMO_LOST_RESPONSE": "0"
      }
    }
  }
}
```

For a physical Android device, replace the emulator address with a reachable backend address.

### Build the APK

Log in to Expo:

```bash
npx eas-cli@latest login
```

Generate the Android APK:
{
  "cli": {
    "appVersionSource": "local"
  },
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      },
      "env": {
        "EXPO_PUBLIC_API_URL": "http://10.0.2.2:3000",
        "EXPO_PUBLIC_DEMO_401": "0",
        "EXPO_PUBLIC_DEMO_LOST_RESPONSE": "0"
      }
    }
  }
}
```

For a physical Android device, replace the emulator address with a reachable backend address.

### Build the APK

Log in to Expo:

```bash
npx eas-cli@latest login
```

Generate the Android APK:

```bash
npx eas-cli@latest build --platform android --profile preview
```

An Expo account with access to the linked EAS project is required. Developers using a separate Expo account may need to link their local copy to their own EAS project.

### Install the APK

1. Download the APK from the completed EAS build.
2. Transfer the APK to an Android device or emulator.
3. Allow installation from the selected source if prompted.
4. Install and open FoodGo.
5. Ensure the configured backend is running and reachable.

Alternatively, install using Android Debug Bridge:

```bash
adb install -r FoodGo.apk
```

The API address is embedded during the build. Changing the backend address requires rebuilding the APK or launching the source project with a different development configuration.

---

## State Management and Persistence

FoodGo uses Zustand for application state and AsyncStorage for persistent cart storage.

### Persisted State

The following values are stored locally:

- Shopping cart items
- Selected item quantities
- Original draft prices
- Pending checkout request
- Last confirmed order ID

Storage key:
An Expo account with access to the linked EAS project is required. Developers using a separate Expo account may need to link their local copy to their own EAS project.

### Install the APK

1. Download the APK from the completed EAS build.
2. Transfer the APK to an Android device or emulator.
3. Allow installation from the selected source if prompted.
4. Install and open FoodGo.
5. Ensure the configured backend is running and reachable.

Alternatively, install using Android Debug Bridge:

```bash
adb install -r FoodGo.apk
```

The API address is embedded during the build. Changing the backend address requires rebuilding the APK or launching the source project with a different development configuration.

---

## State Management and Persistence

FoodGo uses Zustand for application state and AsyncStorage for persistent cart storage.

### Persisted State

The following values are stored locally:

- Shopping cart items
- Selected item quantities
- Original draft prices
- Pending checkout request
- Last confirmed order ID

Storage key:

```text
foodgo-cart
```

### Cart Hydration

The root layout restores the persisted cart before rendering the main application screens.

This allows customers to resume shopping after reopening the application.

### Cache Strategy

- Menu data is retrieved from the backend and stored in memory.
- Cart items retain their original draft prices until checkout review.
- Current item availability and prices are validated by the backend.
- Order history is retrieved from the backend.
- Order details are refreshed through polling and application lifecycle events.
- Pending checkout information is retained for safe recovery after an uncertain response.

---

## Database Design

FoodGo uses SQLite for persistent order storage.

The database is initialized automatically when the backend starts.

Default location:
foodgo-cart
```

### Cart Hydration

The root layout restores the persisted cart before rendering the main application screens.

This allows customers to resume shopping after reopening the application.

### Cache Strategy

- Menu data is retrieved from the backend and stored in memory.
- Cart items retain their original draft prices until checkout review.
- Current item availability and prices are validated by the backend.
- Order history is retrieved from the backend.
- Order details are refreshed through polling and application lifecycle events.
- Pending checkout information is retained for safe recovery after an uncertain response.

---

## Database Design

FoodGo uses SQLite for persistent order storage.

The database is initialized automatically when the backend starts.

Default location:

```text
backend/foodgo.db
```

### Database Tables

| Table | Responsibility |
|---|---|
| `orders` | Order identity, customer ownership, request ID, totals and current status |
| `order_lines` | Purchased item details, quantities and original unit prices |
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

The database enforces a unique customer and request ID combination.

```sql
UNIQUE(customer_id, request_id)
```

This constraint supports duplicate-order prevention.

Order creation uses a SQLite transaction to ensure that order information and associated order lines are saved consistently.

Historical order prices are stored independently from the current menu fixture.

---

## REST API Documentation

Base URL:
backend/foodgo.db
```

### Database Tables

| Table | Responsibility |
|---|---|
| `orders` | Order identity, customer ownership, request ID, totals and current status |
| `order_lines` | Purchased item details, quantities and original unit prices |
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

The database enforces a unique customer and request ID combination.

```sql
UNIQUE(customer_id, request_id)
```

This constraint supports duplicate-order prevention.

Order creation uses a SQLite transaction to ensure that order information and associated order lines are saved consistently.

Historical order prices are stored independently from the current menu fixture.

---

## REST API Documentation

Base URL:

```text
http://localhost:3000
```

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/health` | No | Check API health |
| GET | `/menu` | No | Retrieve menu items |
| POST | `/checkout/validate` | Yes | Validate cart prices and availability |
| POST | `/orders` | Yes | Create or recover an order |
| GET | `/me/orders` | Yes | Retrieve customer order history |
| GET | `/orders/:id` | Yes | Retrieve individual order details |

### Retrieve Menu

```bash
curl http://localhost:3000/menu
```

### Validate Checkout
http://localhost:3000
```

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/health` | No | Check API health |
| GET | `/menu` | No | Retrieve menu items |
| POST | `/checkout/validate` | Yes | Validate cart prices and availability |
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

Expected response using the original menu fixture:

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

Run this example against disposable demonstration data.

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

Repeating the same request with the same customer, request ID and payload returns the original order.

Use a new UUID for each genuinely new checkout attempt.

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
| Expired Session | `expired-demo-token` | HTTP 401 recovery testing |

Authentication header:

```http
Authorization: Bearer demo-token
```

Each customer can access only their own orders through the order endpoints.

These demonstration credentials are intended exclusively for local assessment testing.

---

## Checkout and Order Reliability

### Server-Authoritative Pricing

The mobile application maintains draft prices while customers manage their carts.

During checkout, the backend retrieves current menu prices and recalculates:

- Individual item prices
- Line totals
- Subtotal
- Delivery fee
- Final order total

If a price changes, the application displays the previous and updated values and requests explicit customer acceptance.

### Duplicate Order Prevention

FoodGo uses an idempotent checkout workflow.

1. The customer validates the cart.
2. The customer accepts any changed prices.
3. The application generates a unique request ID.
4. The pending request is persisted before submission.
5. The backend checks for an existing order using the customer and request ID.
6. A new order is created inside a database transaction when no matching order exists.
7. An equivalent retry returns the original order.
8. A conflicting payload using the same request ID is rejected.

### Lost-Response Recovery

The backend supports a controlled failure scenario in which the order is successfully committed before the HTTP response is interrupted.

```mermaid
sequenceDiagram
    participant C as Customer
    participant A as FoodGo App
    participant S as Express API
    participant D as SQLite Database

    C->>A: Place Order
    A->>A: Persist checkout request ID
    A->>S: Submit order
    S->>D: Create order transaction
    D-->>S: Commit successful
    S--xA: Response lost
    A-->>C: Display retry option
    C->>A: Retry Order
    A->>S: Resubmit same request ID
    S->>D: Find existing order
    D-->>S: Return original order
    S-->>A: Return confirmed receipt
    A->>A: Save reference and clear cart
    A-->>C: Order confirmed
```

This workflow prevents duplicate orders when the original request succeeds but its response does not reach the customer.

---

## Delivery Status Tracking

FoodGo simulates delivery progression using server-side timestamps and stored status events.

| Status | Approximate Time |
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

The tracking screen:

- Polls approximately every five seconds.
- Suspends automatic polling while the application is inactive.
- Refreshes when the application returns to the foreground.
- Supports manual retry after request failures.
- Displays stored status events.
- Identifies cancelled orders separately.

Delivery tracking is simulated. No live location or GPS tracking service is used.

---

## Demo Data and Testing Scenarios

### Default Menu

| ID | Food Item | Category | Price | Available |
|---|---|---|---:|---|
| 1 | Chicken Burger | Burgers | Rs. 200 | Yes |
| 2 | Beef Burger | Burgers | Rs. 350 | Yes |
| 3 | Cheese Pizza | Pizza | Rs. 450 | Yes |
| 4 | Chicken Pizza | Pizza | Rs. 500 | No |

Delivery fee: Rs. 50.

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
7. Verify the calculated total.
8. Select Place Order.
9. Verify the order confirmation and history.
10. Open the delivery timeline.

Expected calculation:

| Description | Amount |
|---|---:|
| Chicken Burger | Rs. 200 |
| Quantity | 2 |
| Subtotal | Rs. 400 |
| Delivery Fee | Rs. 50 |
| **Total** | **Rs. 450** |

### Scenario 2 — Price Change

1. Add two Chicken Burgers at Rs. 200 each.
2. Open `backend/menu.json`.
3. Change the price of item ID `1` from `200` to `220`.
4. Save the file.
5. Validate the existing cart.
6. Review the previous and updated totals.
7. Select Accept New Price.
8. Select Place Order.

Expected calculation:

| Description | Original | Updated |
|---|---:|---:|
| Unit Price | Rs. 200 | Rs. 220 |
| Quantity | 2 | 2 |
| Subtotal | Rs. 400 | Rs. 440 |
| Delivery Fee | Rs. 50 | Rs. 50 |
| **Final Total** | **Rs. 450** | **Rs. 490** |

Restore the original fixture price after testing.

### Scenario 3 — Unavailable Food

1. Add an available food item to the cart.
2. Change its `available` property to `false` in `backend/menu.json`.
3. Validate checkout.
4. Verify that the backend rejects the unavailable item.
5. Remove the unavailable item.
6. Restore the original availability value.

### Scenario 4 — Lost Response and Safe Retry

Set the following mobile environment variable:

```dotenv
EXPO_PUBLIC_DEMO_LOST_RESPONSE=1
```

Restart Expo with:

```bash
npx expo start --clear
```

For an APK demonstration, configure the flag in the build profile and rebuild the APK.

1. Validate a valid checkout.
2. Place the order.
3. The backend commits the order and interrupts the response.
4. Verify that the application retains the cart and pending request.
5. Select Retry Order.
6. Verify that the original order is recovered.
7. Open order history.
8. Confirm that exactly one new order exists.

Restore the original configuration after testing.

```dotenv
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

### Scenario 5 — Expired Session

Set:

```dotenv
EXPO_PUBLIC_DEMO_401=1
```

Restart Expo and open Order History or Order Tracking.

The first order query uses an expired demonstration token. A subsequent retry uses the valid customer token.

Expected outcome:

- A readable session-expiration message.
- A retry option.
- Successful recovery using the valid demo token.
- Existing cart data remains available.

Restore the original configuration after testing.

```dotenv
EXPO_PUBLIC_DEMO_401=0
```

### Scenario 6 — Network Interruption

1. Add food items to the cart.
2. Stop the backend using `Ctrl+C`.
3. Refresh the menu or validate checkout.
4. Verify the error message.
5. Restart the backend using `npm start`.
6. Select Retry.
7. Verify successful recovery and retained cart data.

### Scenario 7 — Cancelled Order

From the backend directory:

```bash
node demo.js seed
```

Open Order History and verify that the cancelled order is displayed with its original total and cancellation status.

### Reset Demonstration Data

Stop the backend before resetting the database.

From the backend directory:
Expected response using the original menu fixture:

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

Run this example against disposable demonstration data.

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

Repeating the same request with the same customer, request ID and payload returns the original order.

Use a new UUID for each genuinely new checkout attempt.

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
| Expired Session | `expired-demo-token` | HTTP 401 recovery testing |

Authentication header:

```http
Authorization: Bearer demo-token
```

Each customer can access only their own orders through the order endpoints.

These demonstration credentials are intended exclusively for local assessment testing.

---

## Checkout and Order Reliability

### Server-Authoritative Pricing

The mobile application maintains draft prices while customers manage their carts.

During checkout, the backend retrieves current menu prices and recalculates:

- Individual item prices
- Line totals
- Subtotal
- Delivery fee
- Final order total

If a price changes, the application displays the previous and updated values and requests explicit customer acceptance.

### Duplicate Order Prevention

FoodGo uses an idempotent checkout workflow.

1. The customer validates the cart.
2. The customer accepts any changed prices.
3. The application generates a unique request ID.
4. The pending request is persisted before submission.
5. The backend checks for an existing order using the customer and request ID.
6. A new order is created inside a database transaction when no matching order exists.
7. An equivalent retry returns the original order.
8. A conflicting payload using the same request ID is rejected.

### Lost-Response Recovery

The backend supports a controlled failure scenario in which the order is successfully committed before the HTTP response is interrupted.

```mermaid
sequenceDiagram
    participant C as Customer
    participant A as FoodGo App
    participant S as Express API
    participant D as SQLite Database

    C->>A: Place Order
    A->>A: Persist checkout request ID
    A->>S: Submit order
    S->>D: Create order transaction
    D-->>S: Commit successful
    S--xA: Response lost
    A-->>C: Display retry option
    C->>A: Retry Order
    A->>S: Resubmit same request ID
    S->>D: Find existing order
    D-->>S: Return original order
    S-->>A: Return confirmed receipt
    A->>A: Save reference and clear cart
    A-->>C: Order confirmed
```

This workflow prevents duplicate orders when the original request succeeds but its response does not reach the customer.

---

## Delivery Status Tracking

FoodGo simulates delivery progression using server-side timestamps and stored status events.

| Status | Approximate Time |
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

The tracking screen:

- Polls approximately every five seconds.
- Suspends automatic polling while the application is inactive.
- Refreshes when the application returns to the foreground.
- Supports manual retry after request failures.
- Displays stored status events.
- Identifies cancelled orders separately.

Delivery tracking is simulated. No live location or GPS tracking service is used.

---

## Demo Data and Testing Scenarios

### Default Menu

| ID | Food Item | Category | Price | Available |
|---|---|---|---:|---|
| 1 | Chicken Burger | Burgers | Rs. 200 | Yes |
| 2 | Beef Burger | Burgers | Rs. 350 | Yes |
| 3 | Cheese Pizza | Pizza | Rs. 450 | Yes |
| 4 | Chicken Pizza | Pizza | Rs. 500 | No |

Delivery fee: Rs. 50.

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
7. Verify the calculated total.
8. Select Place Order.
9. Verify the order confirmation and history.
10. Open the delivery timeline.

Expected calculation:

| Description | Amount |
|---|---:|
| Chicken Burger | Rs. 200 |
| Quantity | 2 |
| Subtotal | Rs. 400 |
| Delivery Fee | Rs. 50 |
| **Total** | **Rs. 450** |

### Scenario 2 — Price Change

1. Add two Chicken Burgers at Rs. 200 each.
2. Open `backend/menu.json`.
3. Change the price of item ID `1` from `200` to `220`.
4. Save the file.
5. Validate the existing cart.
6. Review the previous and updated totals.
7. Select Accept New Price.
8. Select Place Order.

Expected calculation:

| Description | Original | Updated |
|---|---:|---:|
| Unit Price | Rs. 200 | Rs. 220 |
| Quantity | 2 | 2 |
| Subtotal | Rs. 400 | Rs. 440 |
| Delivery Fee | Rs. 50 | Rs. 50 |
| **Final Total** | **Rs. 450** | **Rs. 490** |

Restore the original fixture price after testing.

### Scenario 3 — Unavailable Food

1. Add an available food item to the cart.
2. Change its `available` property to `false` in `backend/menu.json`.
3. Validate checkout.
4. Verify that the backend rejects the unavailable item.
5. Remove the unavailable item.
6. Restore the original availability value.

### Scenario 4 — Lost Response and Safe Retry

Set the following mobile environment variable:

```dotenv
EXPO_PUBLIC_DEMO_LOST_RESPONSE=1
```

Restart Expo with:

```bash
npx expo start --clear
```

For an APK demonstration, configure the flag in the build profile and rebuild the APK.

1. Validate a valid checkout.
2. Place the order.
3. The backend commits the order and interrupts the response.
4. Verify that the application retains the cart and pending request.
5. Select Retry Order.
6. Verify that the original order is recovered.
7. Open order history.
8. Confirm that exactly one new order exists.

Restore the original configuration after testing.

```dotenv
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

### Scenario 5 — Expired Session

Set:

```dotenv
EXPO_PUBLIC_DEMO_401=1
```

Restart Expo and open Order History or Order Tracking.

The first order query uses an expired demonstration token. A subsequent retry uses the valid customer token.

Expected outcome:

- A readable session-expiration message.
- A retry option.
- Successful recovery using the valid demo token.
- Existing cart data remains available.

Restore the original configuration after testing.

```dotenv
EXPO_PUBLIC_DEMO_401=0
```

### Scenario 6 — Network Interruption

1. Add food items to the cart.
2. Stop the backend using `Ctrl+C`.
3. Refresh the menu or validate checkout.
4. Verify the error message.
5. Restart the backend using `npm start`.
6. Select Retry.
7. Verify successful recovery and retained cart data.

### Scenario 7 — Cancelled Order

From the backend directory:

```bash
node demo.js seed
```

Open Order History and verify that the cancelled order is displayed with its original total and cancellation status.

### Reset Demonstration Data

Stop the backend before resetting the database.

From the backend directory:

```bash
node demo.js reset
```

```bash
```

```bash
node demo.js seed
```

```bash
```

```bash
npm start
```

**Warning:** The reset command deletes all orders, order lines and status events from the selected demonstration database.

Restore any manually edited menu prices and availability values separately.

For a completely fresh device demonstration, clear the test application's local storage only after resolving any pending checkout.

---

## Testing and Verification

### TypeScript Verification

Run from the project root:
**Warning:** The reset command deletes all orders, order lines and status events from the selected demonstration database.

Restore any manually edited menu prices and availability values separately.

For a completely fresh device demonstration, clear the test application's local storage only after resolving any pending checkout.

---

## Testing and Verification

### TypeScript Verification

Run from the project root:

```bash
npm run typecheck
```

### Backend Automated Tests

Run from the backend directory:
### Backend Automated Tests

Run from the backend directory:

```bash
npm test
```

To use an isolated in-memory SQLite database on macOS or Linux:
To use an isolated in-memory SQLite database on macOS or Linux:

```bash
FOODGO_DB=:memory: npm test
```

### Android Bundle Verification

Run from the project root:

```bash
npx expo export --platform android
```

This command verifies Android JavaScript bundling and asset export. A separate native build is required to generate an installable APK.

### Verification Summary

| Verification | Result |
|---|---|
| Mobile dependency installation | PASS |
| Backend dependency installation | PASS |
| TypeScript compilation | PASS |
| Android bundle export | PASS |
| Backend health endpoint | PASS |
| Menu data validation | PASS |
| Unknown route handling | PASS |
| Original checkout total | PASS |
| Updated checkout total | PASS |
| Stale-price rejection | PASS |
| Unavailable-item rejection | PASS |
| Lost-response backend simulation | PASS |
| Duplicate order prevention | PASS |
| Customer ownership verification | PASS |
| Invalid-token rejection | PASS |
| Cancelled-order fixture | PASS |
### Android Bundle Verification

Run from the project root:

```bash
npx expo export --platform android
```

This command verifies Android JavaScript bundling and asset export. A separate native build is required to generate an installable APK.

### Verification Summary

| Verification | Result |
|---|---|
| Mobile dependency installation | PASS |
| Backend dependency installation | PASS |
| TypeScript compilation | PASS |
| Android bundle export | PASS |
| Backend health endpoint | PASS |
| Menu data validation | PASS |
| Unknown route handling | PASS |
| Original checkout total | PASS |
| Updated checkout total | PASS |
| Stale-price rejection | PASS |
| Unavailable-item rejection | PASS |
| Lost-response backend simulation | PASS |
| Duplicate order prevention | PASS |
| Customer ownership verification | PASS |
| Invalid-token rejection | PASS |
| Cancelled-order fixture | PASS |

The repository's automated HTTP smoke tests cover the health endpoint, menu fixture and unknown route handling.

Additional checkout, recovery, authentication and ownership checks were performed separately using an isolated SQLite database.

Native Android execution and manual interface testing are tracked separately.

Detailed test cases, preconditions, expected outcomes, actual results and outstanding verification tasks are documented in [TEST_RESULTS.md](./TEST_RESULTS.md).

---

## Assumptions and Limitations
The repository's automated HTTP smoke tests cover the health endpoint, menu fixture and unknown route handling.

Additional checkout, recovery, authentication and ownership checks were performed separately using an isolated SQLite database.

Native Android execution and manual interface testing are tracked separately.

Detailed test cases, preconditions, expected outcomes, actual results and outstanding verification tasks are documented in [TEST_RESULTS.md](./TEST_RESULTS.md).

---

## Assumptions and Limitations

- FoodGo is a single-restaurant assessment prototype.
- Customer identities and menu information are fictional.
- The application uses a fixed delivery fee of Rs. 50.
- The backend must remain available for checkout and order tracking.
- Cart data is persisted locally, but the application does not provide complete offline ordering.
- Customer authentication uses demonstration bearer tokens.
- Delivery statuses are simulated using server-side timestamps.
- Real payments, card storage and live GPS tracking are outside the project scope.
- Remote food images depend on internet connectivity and include fallback handling.
- The APK requires a reachable backend address configured during the build.
- Local HTTP communication and permissive CORS are intended exclusively for trusted development environments.
- Advanced recovery from device-storage failures remains a limitation.
- Automated test coverage currently focuses on backend smoke tests and separately executed API verification.
- Full native-device verification requires a compatible Android testing environment.

---

## AI and Development Tools Disclosure

ChatGPT and GitHub Copilot were used during development for project planning, substantial code generation, debugging, implementation guidance, test preparation and documentation.

Verification activities included source code inspection, dependency installation, TypeScript compilation, Android bundle export and backend API testing.

The verification results and outstanding testing limitations are documented in [TEST_RESULTS.md](./TEST_RESULTS.md).

The developer is responsible for understanding, maintaining and demonstrating the submitted implementation.

AI assistance is disclosed in accordance with the assessment requirements.
- FoodGo is a single-restaurant assessment prototype.
- Customer identities and menu information are fictional.
- The application uses a fixed delivery fee of Rs. 50.
- The backend must remain available for checkout and order tracking.
- Cart data is persisted locally, but the application does not provide complete offline ordering.
- Customer authentication uses demonstration bearer tokens.
- Delivery statuses are simulated using server-side timestamps.
- Real payments, card storage and live GPS tracking are outside the project scope.
- Remote food images depend on internet connectivity and include fallback handling.
- The APK requires a reachable backend address configured during the build.
- Local HTTP communication and permissive CORS are intended exclusively for trusted development environments.
- Advanced recovery from device-storage failures remains a limitation.
- Automated test coverage currently focuses on backend smoke tests and separately executed API verification.
- Full native-device verification requires a compatible Android testing environment.

---

## AI and Development Tools Disclosure

ChatGPT and GitHub Copilot were used during development for project planning, substantial code generation, debugging, implementation guidance, test preparation and documentation.

Verification activities included source code inspection, dependency installation, TypeScript compilation, Android bundle export and backend API testing.

The verification results and outstanding testing limitations are documented in [TEST_RESULTS.md](./TEST_RESULTS.md).

The developer is responsible for understanding, maintaining and demonstrating the submitted implementation.

AI assistance is disclosed in accordance with the assessment requirements.

---

## Developer

**Mohammed Ashfak**

Aspiring Software Engineer | Mobile & Full-Stack Developer

- **GitHub:** [masfak914-coder](https://github.com/masfak914-coder)
- **Portfolio:** [View Portfolio](https://portfolio-kappa-olive-43.vercel.app)
- **Project Repository:** [FoodGo](https://github.com/masfak914-coder/foodgo)

---

Developed for the APP-04 Mobile Application Development Assessment.
## Developer

**Mohammed Ashfak**

Aspiring Software Engineer | Mobile & Full-Stack Developer

- **GitHub:** [masfak914-coder](https://github.com/masfak914-coder)
- **Portfolio:** [View Portfolio](https://portfolio-kappa-olive-43.vercel.app)
- **Project Repository:** [FoodGo](https://github.com/masfak914-coder/foodgo)

---

Developed for the APP-04 Mobile Application Development Assessment.