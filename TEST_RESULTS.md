# FoodGo — Software Testing and Verification Report

## APP-04 | Food Ordering and Delivery Status

| Project Information | Details |
|---|---|
| Project Name | FoodGo |
| Assessment | APP-04 |
| Application Type | Mobile Food Ordering and Delivery Tracking |
| Developer | Mohammed Ashfak |
| Version | 1.0.0 |
| Mobile Framework | React Native with Expo |
| Backend | Node.js and Express |
| Database | SQLite |
| Primary Target Platform | Android |
| Verification Date | 22 December 2026 |

---

## 1. Testing Objectives

The objective of this testing process is to verify the functional correctness, reliability, data integrity and recovery behavior of the FoodGo application.

The verification focuses on:

- Menu retrieval and food availability.
- Food selection and quantity management.
- Persistent shopping cart functionality.
- Server-authoritative checkout validation.
- Price-change detection and customer confirmation.
- Duplicate order prevention.
- Recovery from lost HTTP responses.
- Customer order ownership.
- Delivery status tracking.
- Order history and cancellation handling.
- Authentication and network error recovery.
- Android build readiness.
- Responsive layouts and accessibility.

---

## 2. Testing Environment

| Component | Environment |
|---|---|
| Developer Operating System | macOS |
| Development Editor | Visual Studio Code |
| Mobile Framework | React Native 0.88.2 |
| Expo SDK | 58.1.4 |
| React | 19.3.0 |
| TypeScript | 6.0.3 |
| State Management | Zustand 5.1.0 |
| Local Persistence | AsyncStorage 2.2.0 |
| HTTP Client | Axios 1.22.0 |
| Verification Runtime | Node.js 24.24.0 |
| Backend Framework | Express 5.3.0 |
| Database | SQLite |
| Backend Test Runner | Node.js Test Runner |
| API Test Database | Isolated in-memory SQLite |
| Target Device | Android Emulator / Physical Android Device |

---

## 3. Verification Status Definitions

| Status | Meaning |
|---|---|
| PASS | The test was executed and the observed result matched the expected result. |
| FAIL | The test was executed and the observed result differed from the expected result. |
| PENDING | Execution or evidence collection remains outstanding. |
| BLOCKED | A technical dependency prevents execution. |
| NOT RUN | The test has not been executed. |

A successful API test does not establish that the corresponding mobile interface has been verified.

Source inspection, automated tests, direct API verification and native-device testing are recorded separately.

---

## 4. Test Data

### Menu Fixtures

| Item ID | Food Item | Category | Unit Price | Availability |
|---|---|---|---:|---|
| 1 | Chicken Burger | Burgers | Rs. 200 | Available |
| 2 | Beef Burger | Burgers | Rs. 350 | Available |
| 3 | Cheese Pizza | Pizza | Rs. 450 | Available |
| 4 | Chicken Pizza | Pizza | Rs. 500 | Unavailable |

### Checkout Pricing Fixture

| Description | Original Value | Modified Value |
|---|---:|---:|
| Chicken Burger Unit Price | Rs. 200 | Rs. 220 |
| Quantity | 2 | 2 |
| Subtotal | Rs. 400 | Rs. 440 |
| Delivery Fee | Rs. 50 | Rs. 50 |
| Final Total | Rs. 450 | Rs. 490 |

### Demo Customers

| Customer | Authentication Token | Purpose |
|---|---|---|
| Primary Customer | `demo-token` | Standard checkout workflow |
| Secondary Customer | `second-token` | Ownership verification |
| Invalid Session | `expired-demo-token` | Authentication recovery |

---

## 5. Automated Verification Commands

### 5.1 Mobile Dependency Installation

```bash
npm ci
```

### 5.2 Backend Dependency Installation

```bash
cd backend
npm ci
```

### 5.3 TypeScript Validation

From the project root:

```bash
npm run typecheck
```

### 5.4 Backend Automated Tests

From the backend directory:

```bash
npm test
```

Isolated database execution on macOS or Linux:

```bash
FOODGO_DB=:memory: npm test
```

### 5.5 Android Bundle Export

From the project root:

```bash
npx expo export --platform android
```

---

## 6. Installation and Build Verification

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| BUILD-01 | Mobile lockfile available | Run `npm ci` | Dependencies install successfully | Installation completed | PASS |
| BUILD-02 | Backend lockfile available | Run `npm ci` in backend | Dependencies install successfully | Installation completed | PASS |
| BUILD-03 | Mobile dependencies installed | Run `npm run typecheck` | No TypeScript errors | TypeScript check completed successfully | PASS |
| BUILD-04 | Expo dependencies installed | Export Android bundle | JavaScript bundle and assets generated | Android export completed successfully | PASS |
| BUILD-05 | Valid EAS build configuration | Generate Android APK | Installable APK generated | APK build verification outstanding | PENDING |
| BUILD-06 | Android APK available | Install and launch APK | Application opens successfully | Native installation verification outstanding | PENDING |

The Android JavaScript bundle export and native APK generation are separate verification activities.

---

## 7. Backend Automated Smoke Tests

The following tests are included in `backend/server.test.js`.

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| API-01 | Backend initialized | GET `/health` | HTTP 200 with healthy response | Returned expected health response | PASS |
| API-02 | Default fixture available | GET `/menu` | Four unique menu entries with valid fields | Four menu entries validated | PASS |
| API-03 | Backend initialized | Request an unknown endpoint | HTTP 404 | Unknown endpoint rejected | PASS |

### Automated Test Summary

| Metric | Result |
|---|---:|
| Meaningful HTTP smoke test cases | 3 |
| Passed HTTP smoke test cases | 3 |
| Failed HTTP smoke test cases | 0 |

The Node.js test runner may report additional parent test entries or empty test files. These entries are excluded from the meaningful smoke-test count.

---

## 8. Menu and Food Discovery Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| MENU-01 | Backend running | Open Home screen | Four menu items appear | Native verification outstanding | PENDING |
| MENU-02 | Menu loaded | Select Burgers | Burger items are displayed | Native verification outstanding | PENDING |
| MENU-03 | Menu loaded | Select Pizza | Pizza items are displayed | Native verification outstanding | PENDING |
| MENU-04 | Menu loaded | Open Chicken Burger | Correct name, description and price appear | Native verification outstanding | PENDING |
| MENU-05 | Chicken Pizza unavailable | Open unavailable item | Availability warning appears | Native verification outstanding | PENDING |
| MENU-06 | Chicken Pizza unavailable | Attempt to add item | Add to Cart remains disabled | Native verification outstanding | PENDING |
| MENU-07 | Backend running | Pull to refresh | Current menu data is retrieved | Native verification outstanding | PENDING |
| MENU-08 | Image unavailable | Load food card | Image fallback appears without crashing | Native verification outstanding | PENDING |

---

## 9. Shopping Cart Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| CART-01 | Empty cart | Add one Chicken Burger | Cart contains one item at Rs. 200 | Native verification outstanding | PENDING |
| CART-02 | One burger in cart | Add the same burger again | One cart line with quantity two | Native verification outstanding | PENDING |
| CART-03 | Quantity one | Increase quantity | Quantity becomes two | Native verification outstanding | PENDING |
| CART-04 | Quantity two | Decrease quantity | Quantity becomes one | Native verification outstanding | PENDING |
| CART-05 | Quantity one | Attempt further decrease | Quantity remains one | Native verification outstanding | PENDING |
| CART-06 | Two burgers in cart | Review subtotal | Subtotal displays Rs. 400 | Native verification outstanding | PENDING |
| CART-07 | Two burgers in cart | Add Cheese Pizza | Subtotal displays Rs. 850 | Native verification outstanding | PENDING |
| CART-08 | Multiple cart items | Remove one item | Correct item is removed and subtotal updates | Native verification outstanding | PENDING |
| CART-09 | One remaining cart item | Remove final item | Empty cart message appears | Native verification outstanding | PENDING |
| CART-10 | Populated cart | Terminate and reopen app | Cart items and quantities survive restart | Native verification outstanding | PENDING |
| CART-11 | Pending checkout exists | Attempt to edit cart | Cart changes remain blocked | Native verification outstanding | PENDING |

---

## 10. Checkout and Pricing Tests

The following backend checks were executed separately against an isolated SQLite database and a temporary copy of the menu fixture.

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| PRICE-01 | Burger price 200, quantity 2 | Validate checkout | Total Rs. 450 | Backend returned Rs. 450 | PASS |
| PRICE-02 | Burger price changed from 200 to 220 | Validate original cart | Total Rs. 490 | Backend returned Rs. 490 | PASS |
| PRICE-03 | Original draft price differs from current price | Inspect validation response | `priceChanged` is true | Price change detected | PASS |
| PRICE-04 | Current burger price 220 | Submit order using original price 200 | Backend rejects outdated price | Returned `PRICE_CHANGED` | PASS |
| PRICE-05 | Selected burger becomes unavailable | Validate existing cart | Backend blocks checkout | Returned `UNAVAILABLE` | PASS |
| PRICE-06 | Changed price detected | Open mobile checkout review | Previous and updated prices displayed | Native verification outstanding | PENDING |
| PRICE-07 | Changed price displayed | Attempt to proceed without acceptance | Explicit confirmation required | Native verification outstanding | PENDING |
| PRICE-08 | Changed price displayed | Accept updated price | Updated amount becomes eligible for ordering | Native verification outstanding | PENDING |
| PRICE-09 | Unavailable item detected | Remove affected item and revalidate | Checkout can proceed with remaining valid items | Native verification outstanding | PENDING |

### PRICE-01 — Original Checkout Calculation

**Preconditions**

- Chicken Burger price is Rs. 200.
- Requested quantity is two.
- Delivery fee is Rs. 50.

**Test Action**

Submit the original checkout validation request.

```json
{
  "items": [
    {
      "menuItemId": "1",
      "quantity": 2,
      "expectedUnitPrice": 200
    }
  ],
  "expectedTotal": 450
}
```

**Expected Result**

```text
Subtotal     Rs. 400
Delivery     Rs.  50
Total        Rs. 450
```

**Actual Result**

The backend returned a total of Rs. 450.

**Status:** PASS

### PRICE-02 — Updated Checkout Calculation

**Preconditions**

- The draft cart contains two Chicken Burgers at Rs. 200 each.
- The current backend price changes to Rs. 220.

**Test Action**

Submit the original cart to the checkout validation endpoint.

**Expected Result**

The backend returns an updated total of Rs. 490 and identifies the price change.

**Actual Response**

```json
{
  "lines": [
    {
      "menuItemId": "1",
      "name": "Chicken Burger",
      "unitPrice": 220,
      "quantity": 2,
      "lineTotal": 440
    }
  ],
  "subtotal": 440,
  "deliveryFee": 50,
  "total": 490,
  "priceChanged": true
}
```

**Status:** PASS

---

## 11. Order Creation and Reliability Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| ORDER-01 | Valid accepted checkout request | Submit an order during lost-response simulation | Complete order committed | One order committed successfully | PASS |
| ORDER-02 | Lost-response simulation enabled | Submit a valid new order | Database commit occurs before response interruption | HTTP response interrupted after commit | PASS |
| ORDER-03 | Existing committed order | Retry using the same request ID | Original order is returned | Original order ID recovered | PASS |
| ORDER-04 | One committed order exists | Count orders after equivalent retry | Exactly one order remains | Database contained one order | PASS |
| ORDER-05 | Valid checkout screen | Tap Place Order repeatedly | No duplicate submissions or orders | Native verification outstanding | PENDING |
| ORDER-06 | Pending order request exists | Terminate app and reopen | Pending request ID restored | Native verification outstanding | PENDING |
| ORDER-07 | Order response uncertain | Inspect mobile cart | Cart remains available for safe retry | Native verification outstanding | PENDING |
| ORDER-08 | Valid confirmed order | Review confirmation screen | Correct receipt ID and total displayed | Native verification outstanding | PENDING |
| ORDER-09 | Confirmed receipt available | Inspect cart | Cart clears after confirmation | Native verification outstanding | PENDING |
| ORDER-10 | Existing request ID | Submit a different payload with the same ID | Request conflict returned | Direct verification outstanding | PENDING |

### ORDER-02 — Lost-Response Simulation

**Objective**

Verify that a network interruption after database commit does not result in duplicate order creation.

**Preconditions**

- A valid checkout request is available.
- The item is available.
- The accepted total matches the current server total.
- A unique request ID has been generated.

**Test Procedure**

1. Submit a valid order with the lost-response simulation enabled.
2. Allow the backend to commit the order transaction.
3. Observe the interrupted HTTP response.
4. Inspect the database for the committed order.
5. Resubmit the original checkout request using the same request ID.
6. Compare the recovered order ID with the committed order.
7. Verify the final order count.

**Observed Results**

| Verification | Result |
|---|---|
| Original database transaction | Committed |
| Initial HTTP response | Interrupted |
| Order count before retry | 1 |
| Retry request ID | Same as original |
| Recovered order ID | Matched original order |
| Order count after retry | 1 |
| Duplicate order count | 0 |

**Status:** PASS — Backend verification

Mobile retry interaction and process-restart recovery require separate native-device verification.

---

## 12. Authentication and Customer Ownership Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| AUTH-01 | Invalid demonstration token | Request order history | HTTP 401 | HTTP 401 returned | PASS |
| AUTH-02 | Valid demonstration token | Request order history | HTTP 200 | HTTP 200 returned | PASS |
| AUTH-03 | Primary customer owns an order | Request order using secondary customer token | Access denied without exposing order details | Returned `ORDER_NOT_FOUND` | PASS |
| AUTH-04 | Expired-session simulation enabled | Open mobile order history | Session expiration message and retry option | Native verification outstanding | PENDING |
| AUTH-05 | Session expiration message visible | Select Retry | Order history reloads successfully | Native verification outstanding | PENDING |
| AUTH-06 | Customer has a saved cart | Trigger an authentication error | Existing cart remains available | Native verification outstanding | PENDING |

### Authentication Verification

The following request can be used to reproduce HTTP 401 handling.

```bash
curl -i http://localhost:3000/me/orders \
  -H "Authorization: Bearer expired-demo-token"
```

Expected HTTP status:

```text
401 Unauthorized
```

Retry with a valid demonstration token.

```bash
curl -i http://localhost:3000/me/orders \
  -H "Authorization: Bearer demo-token"
```

Expected HTTP status:

```text
200 OK
```

Both backend responses were verified successfully.

---

## 13. Delivery Tracking and Order History Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TRACK-01 | Valid order exists | Retrieve primary customer history | Confirmed order returned | Confirmed order present in history | PASS |
| TRACK-02 | Cancelled fixture seeded | Retrieve customer history | Cancelled order returned | `CANCELLED` order present | PASS |
| TRACK-03 | Newly created order | Open tracking screen | Confirmed status displayed | Native verification outstanding | PENDING |
| TRACK-04 | Order approximately 15 seconds old | Refresh tracking | Preparing status displayed | Verification outstanding | PENDING |
| TRACK-05 | Order approximately 30 seconds old | Refresh tracking | Out for Delivery displayed | Verification outstanding | PENDING |
| TRACK-06 | Order approximately 45 seconds old | Refresh tracking | Delivered status displayed | Verification outstanding | PENDING |
| TRACK-07 | Tracking screen open | Wait for polling | Current status updates automatically | Native verification outstanding | PENDING |
| TRACK-08 | Application in background | Return to application | Order status refreshes | Native verification outstanding | PENDING |
| TRACK-09 | Previously confirmed order | Change current menu price | Original purchased prices remain unchanged | Direct verification outstanding | PENDING |
| TRACK-10 | Cancelled order exists | Open cancelled order and refresh | Cancelled status remains terminal | Verification outstanding | PENDING |
| TRACK-11 | Existing order history | Restart application | Customer history remains accessible | Native verification outstanding | PENDING |
| TRACK-12 | Customer has no orders | Open order history | Empty history state displayed | Native verification outstanding | PENDING |

### Expected Delivery Progression

| Elapsed Time | Expected Order Status |
|---|---|
| 0 seconds | CONFIRMED |
| 15 seconds | PREPARING |
| 30 seconds | OUT_FOR_DELIVERY |
| 45 seconds | DELIVERED |

Delivery progression is calculated when the backend receives an order query. Actual display timing may vary with polling and network latency.

---

## 14. Network and Error Recovery Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| NET-01 | Backend stopped | Launch application | Readable network error appears | Native verification outstanding | PENDING |
| NET-02 | Network error displayed | Restart backend and retry | Menu loads successfully | Native verification outstanding | PENDING |
| NET-03 | Cart contains items | Stop backend and validate checkout | Error appears without losing cart | Native verification outstanding | PENDING |
| NET-04 | Order submission interrupted | Retry unresolved request | Same request ID reused by the mobile app | Native verification outstanding | PENDING |
| NET-05 | Tracking service unavailable | Open order tracking | Retry option is displayed | Native verification outstanding | PENDING |
| NET-06 | Network connectivity restored | Retry tracking | Current order status loads | Native verification outstanding | PENDING |
| NET-07 | Image request fails | Open menu | Fallback content appears | Native verification outstanding | PENDING |

---

## 15. UI, Responsiveness and Accessibility Tests

| Test ID | Preconditions | Test Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| UI-01 | Small Android device | Navigate through all screens | Content fits without clipping | Device verification outstanding | PENDING |
| UI-02 | Larger Android device | Navigate through all screens | Layout remains usable and readable | Device verification outstanding | PENDING |
| UI-03 | Application running | Review bottom navigation | Home, Cart and Orders are accessible | Device verification outstanding | PENDING |
| UI-04 | Android accessibility enabled | Inspect interactive controls | Meaningful control labels are available | Device verification outstanding | PENDING |
| UI-05 | Loading request active | Inspect application feedback | Loading indicator appears | Device verification outstanding | PENDING |
| UI-06 | Empty cart | Open Cart | Clear empty-state message appears | Device verification outstanding | PENDING |
| UI-07 | Unavailable item | Inspect item presentation | Availability is communicated clearly | Device verification outstanding | PENDING |
| UI-08 | Checkout submission active | Inspect Place Order control | Repeated submission is prevented | Device verification outstanding | PENDING |
| UI-09 | Increased system font size | Review checkout and tracking | Important information remains readable | Device verification outstanding | PENDING |
| UI-10 | Detail screen open | Press Android Back | Returns to the appropriate screen | Device verification outstanding | PENDING |

### Device Verification Record

| Device | Android Version | Screen Resolution | Result |
|---|---|---|---|
| Android Device 1 | Pending | Pending | PENDING |
| Android Device 2 | Pending | Pending | PENDING |

---

## 16. Test Evidence Register

The following filenames define the expected evidence structure for native-device testing.

| Evidence ID | Related Tests | Evidence File | Status |
|---|---|---|---|
| EVD-01 | MENU-01 | `screenshots/home.jpeg` | PENDING |
| EVD-02 | MENU-04 | `screenshots/food-details.jpeg` | PENDING |
| EVD-03 | CART-06 | `screenshots/cart.jpeg` | PENDING |
| EVD-04 | PRICE-01 | `screenshots/checkout.jpeg` | PENDING |
| EVD-05 | PRICE-06 | `screenshots/price-change.jpeg` | PENDING |
| EVD-06 | PRICE-09 | `screenshots/unavailable.jpeg` | PENDING |
| EVD-07 | ORDER-07 | `screenshots/retry.jpeg` | PENDING |
| EVD-08 | ORDER-08 | `screenshots/confirmation.jpeg` | PENDING |
| EVD-09 | TRACK-03 | `screenshots/tracking.jpeg` | PENDING |
| EVD-10 | TRACK-11 | `screenshots/history.jpeg` | PENDING |
| EVD-11 | TRACK-10 | `screenshots/cancelled.jpeg` | PENDING |
| EVD-12 | AUTH-04 | `screenshots/session-expired.jpeg` | PENDING |
| EVD-13 | NET-01 | `screenshots/network-error.jpeg` | PENDING |
| EVD-14 | UI-01 | `screenshots/small-screen.jpeg` | PENDING |
| EVD-15 | UI-02 | `screenshots/large-screen.jpeg` | PENDING |

Pricing and lost-response demonstrations should also capture backend fixture values or database evidence alongside the visible application behavior.

---

## 17. Verification Summary

| Verification Area | Result |
|---|---|
| Dependency Installation | PASS |
| TypeScript Validation | PASS |
| Android Bundle Export | PASS |
| Backend HTTP Smoke Tests | PASS |
| Original Checkout Pricing | PASS |
| Updated Checkout Pricing | PASS |
| Stale-Price Rejection | PASS |
| Unavailable-Item Rejection | PASS |
| Lost-Response Backend Simulation | PASS |
| Duplicate Order Prevention | PASS |
| Customer Ownership Verification | PASS |
| Invalid and Valid Token Responses | PASS |
| Cancelled-Order Fixture | PASS |
| Native APK Installation | PENDING |
| Native Cart Persistence | PENDING |
| Mobile Checkout Recovery | PENDING |
| Delivery Timeline UI | PENDING |
| Two Screen-Size Verification | PENDING |
| Accessibility Verification | PENDING |

### Verification Scope

The executed checks establish that the reviewed project installs successfully, passes TypeScript verification, exports an Android JavaScript bundle and supports the tested backend business rules.

Direct API checks verified authoritative pricing, unavailable-item rejection, customer ownership and duplicate-order recovery using an isolated SQLite database.

The remaining native-device scenarios require execution and supporting evidence before they can be classified as passed.

---

## 18. Known Testing Limitations

- The repository's automated tests primarily cover HTTP smoke testing.
- Additional checkout and reliability scenarios were executed separately.
- Android bundle export does not verify native APK installation.
- Native AsyncStorage persistence requires device-level verification.
- Actual mobile recovery following process termination requires device-level testing.
- Responsive layout verification requires at least two Android screen sizes.
- Accessibility behavior requires manual device inspection.
- Network and device-storage failure handling should be verified under realistic conditions.

---

## 19. Conclusion

FoodGo implements the primary food ordering workflow, including persistent cart management, server-authoritative pricing, checkout validation, duplicate-order prevention and simulated delivery tracking.

The executed backend verification confirms the required Rs. 450 and Rs. 490 pricing scenarios, unavailable-item rejection and recovery of an order after a lost response without creating a duplicate.

Native Android verification and supporting evidence are tracked separately to maintain an accurate distinction between implemented functionality and demonstrated behavior.

---

**Project:** FoodGo

**Assessment:** APP-04 — Food Ordering and Delivery Status

**Developer:** Mohammed Ashfak

**Repository:** [FoodGo on GitHub](https://github.com/masfak914-coder/foodgo)
| Dependency Installation | PASS |
| TypeScript Validation | PASS |
| Android Bundle Export | PASS |
| Backend HTTP Smoke Tests | PASS |
| Original Checkout Pricing | PASS |
| Updated Checkout Pricing | PASS |
| Stale-Price Rejection | PASS |
| Unavailable-Item Rejection | PASS |
| Lost-Response Backend Simulation | PASS |
| Duplicate Order Prevention | PASS |
| Customer Ownership Verification | PASS |
| Invalid and Valid Token Responses | PASS |
| Cancelled-Order Fixture | PASS |
| Native APK Installation | PENDING |
| Native Cart Persistence | PENDING |
| Mobile Checkout Recovery | PENDING |
| Delivery Timeline UI | PENDING |
| Two Screen-Size Verification | PENDING |
| Accessibility Verification | PENDING |

### Verification Scope

The executed checks establish that the reviewed project installs successfully, passes TypeScript verification, exports an Android JavaScript bundle and supports the tested backend business rules.

Direct API checks verified authoritative pricing, unavailable-item rejection, customer ownership and duplicate-order recovery using an isolated SQLite database.

The remaining native-device scenarios require execution and supporting evidence before they can be classified as passed.

---

## 18. Known Testing Limitations

- The repository's automated tests primarily cover HTTP smoke testing.
- Additional checkout and reliability scenarios were executed separately.
- Android bundle export does not verify native APK installation.
- Native AsyncStorage persistence requires device-level verification.
- Actual mobile recovery following process termination requires device-level testing.
- Responsive layout verification requires at least two Android screen sizes.
- Accessibility behavior requires manual device inspection.
- Network and device-storage failure handling should be verified under realistic conditions.

---

## 19. Conclusion

FoodGo implements the primary food ordering workflow, including persistent cart management, server-authoritative pricing, checkout validation, duplicate-order prevention and simulated delivery tracking.

The executed backend verification confirms the required Rs. 450 and Rs. 490 pricing scenarios, unavailable-item rejection and recovery of an order after a lost response without creating a duplicate.

Native Android verification and supporting evidence are tracked separately to maintain an accurate distinction between implemented functionality and demonstrated behavior.

---

**Project:** FoodGo

**Assessment:** APP-04 — Food Ordering and Delivery Status

**Developer:** Mohammed Ashfak

**Repository:** [FoodGo on GitHub](https://github.com/masfak914-coder/foodgo)
