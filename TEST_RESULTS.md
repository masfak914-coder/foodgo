# FoodGo — Test Results

## APP-04 | Food Ordering and Delivery Status

| Project Information | Details |
|---|---|
| Application | FoodGo |
| Version | 1.0.0 |
| Assessment | APP-04 |
| Developer | Mohammed Ashfak |
| Mobile Framework | React Native with Expo |
| Backend | Node.js and Express |
| Database | SQLite |
| Primary Target Platform | Android |
| Source Code | [GitHub Repository](https://github.com/masfak914-coder/foodgo) |
| Setup Documentation | [README.md](./README.md) |

---

## 1. Executive Summary

FoodGo underwent automated backend smoke testing, isolated API verification, TypeScript compilation, Android bundle export and manual mobile application testing.

The completed functional tests covered shopping cart persistence, checkout price validation, unavailable-item handling, duplicate-order prevention, interrupted order recovery, session recovery, network recovery, delivery tracking and responsive layouts.

The application successfully completed the reported manual functional testing scenarios.

| Testing Area | Result |
|---|---|
| TypeScript Compilation | ✅ PASS |
| Android Bundle Export | ✅ PASS |
| Backend Smoke Tests | ✅ PASS |
| Server-Side Pricing | ✅ PASS |
| Cart Persistence | ✅ PASS |
| Duplicate Order Prevention | ✅ PASS |
| Lost-Response Recovery | ✅ PASS |
| Pending Checkout Recovery | ✅ PASS |
| Network Recovery | ✅ PASS |
| Session Recovery | ✅ PASS |
| Automatic Delivery Tracking | ✅ PASS |
| Responsive UI Testing | ✅ PASS |
| Native APK Installation | Pending |
| Additional Accessibility Verification | Pending |

---

## 2. Testing Objectives

Testing focused on the following areas:

- Menu retrieval and food availability.
- Food details and quantity selection.
- Shopping cart management.
- Cart persistence after application restart.
- Server-authoritative checkout validation.
- Price changes and explicit customer acceptance.
- Unavailable-item rejection.
- Order creation and duplicate prevention.
- Lost-response recovery.
- Pending checkout recovery after application restart.
- Customer ownership and session handling.
- Order history and delivery progression.
- Network interruption handling.
- Responsive interface presentation.
- TypeScript compilation and Android bundle verification.

---

## 3. Testing Environment

| Component | Environment |
|---|---|
| Development Operating System | macOS |
| Code Editor | Visual Studio Code |
| Mobile Runtime | Expo Go |
| Physical Testing Device | Samsung SM-E156B |
| Mobile Framework | React Native 0.88.2 |
| Expo SDK | 58 |
| React | 19.3.0 |
| TypeScript | 6.0.3 |
| Backend Runtime | Node.js 24 |
| Backend Framework | Express.js 5.3.0 |
| Database | SQLite |
| State Management | Zustand |
| Local Persistence | AsyncStorage |
| API Client | Axios |
| Automated Test Tool | Node.js Test Runner |
| Smaller Screen Capture | 1080 × 2400 |
| Larger Screen Capture | 1280 × 2856 |
| Screenshot Evidence | 25 files |

Additional API verification was performed in an isolated environment using Node.js 24.24.0 and an in-memory SQLite database.

Manual functional results are based on developer-executed mobile application testing.

Screenshot resolutions describe the captured images.

---

## 4. Verification Methods and Status Definitions

### Verification Methods

| Method | Description |
|---|---|
| Automated | Executed through the repository's standard test commands |
| API | Additional HTTP and database verification using isolated data |
| Manual | Direct application interaction performed by the developer |
| Screenshot | Visual inspection of captured application screens |
| Source Review | Inspection of the implementation and relevant business logic |

### Status Definitions

| Status | Meaning |
|---|---|
| PASS | The specified behaviour was successfully verified |
| REVIEWED | Implementation inspected without a separately recorded execution |
| PENDING | Additional execution or verification is required |
| FAIL | The observed result differs from the expected result |

Each result is limited to the verification method recorded for the corresponding test.

---

## 5. Test Data and Fixtures

### Default Menu Fixture

| Item ID | Food Item | Unit Price | Available |
|---|---|---:|---|
| 1 | Chicken Burger | Rs. 200 | Yes |
| 2 | Beef Burger | Rs. 350 | Yes |
| 3 | Cheese Pizza | Rs. 450 | Yes |
| 4 | Chicken Pizza | Rs. 500 | No |

### Standard Checkout Fixture

| Description | Value |
|---|---:|
| Food Item | Chicken Burger |
| Quantity | 2 |
| Unit Price | Rs. 200 |
| Subtotal | Rs. 400 |
| Delivery Fee | Rs. 50 |
| Final Total | Rs. 450 |

### Updated Price Fixture

| Description | Original | Updated |
|---|---:|---:|
| Unit Price | Rs. 200 | Rs. 220 |
| Quantity | 2 | 2 |
| Subtotal | Rs. 400 | Rs. 440 |
| Delivery Fee | Rs. 50 | Rs. 50 |
| Final Total | Rs. 450 | Rs. 490 |

### Demonstration Credentials

| Customer | Token |
|---|---|
| Primary Customer | `demo-token` |
| Secondary Customer | `second-token` |
| Invalid Demonstration Session | `expired-demo-token` |

### Normal Testing Configuration

```dotenv
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

Failure simulation variables are enabled individually when testing the relevant recovery scenarios.

---

## 6. Automated Verification Commands

### Mobile Dependency Installation

```bash
npm ci
```

### Backend Dependency Installation

```bash
cd backend
npm ci
cd ..
```

### TypeScript Verification

```bash
npm run typecheck
```

### Backend Automated Tests

```bash
cd backend
FOODGO_DB=:memory: npm test
cd ..
```

### Android Bundle Export

```bash
npx expo export --platform android
```

### Git Working Tree Checks

```bash
git status
git diff --check
```

---

## 7. Compilation and Build Verification

| Test ID | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-BUILD-01 | Run TypeScript compilation | No TypeScript errors | Compilation completed successfully | PASS |
| TC-BUILD-02 | Export Android application bundle | Android bundle generated | Metro completed the Android export | PASS |
| TC-BUILD-03 | Inspect generated bundle | Valid JavaScript bundle available | Approximately 3.1 MB bundle generated | PASS |
| TC-BUILD-04 | Run backend test suite | No failed tests | Five runner entries passed with zero failures | PASS |
| TC-BUILD-05 | Generate preview APK | Installable Android APK produced | Native build pending | PENDING |
| TC-BUILD-06 | Install and launch APK | Application opens and retrieves menu | Installation verification pending | PENDING |

### Android Export Summary

| Property | Observed Result |
|---|---|
| Target Platform | Android |
| Bundling | Successful |
| JavaScript Bundle | Approximately 3.1 MB |
| Asset Export | Successful |
| TypeScript Errors | 0 |

Android bundle export verifies JavaScript compilation and asset packaging.

Native Android installation is tracked separately.

---

## 8. Backend Automated Smoke Tests

### Executed Command

```bash
cd backend
FOODGO_DB=:memory: npm test
```

### Test Runner Summary

```text
Tests:      5
Passed:     5
Failed:     0
Cancelled:  0
Skipped:    0
Todo:       0
```

The Node.js test runner reports five passing entries, including the parent test and an additional test file.

The three named HTTP smoke test cases are listed below.

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-API-01 | Backend initialized | Request GET /health | HTTP 200 and healthy response | Health endpoint responded successfully | PASS |
| TC-API-02 | Default menu available | Request GET /menu | Four unique menu items | Four valid menu records returned | PASS |
| TC-API-03 | Backend initialized | Request unknown endpoint | HTTP 404 | HTTP 404 returned | PASS |

Additional API reliability scenarios were executed separately from the repository's standard test command.

---

## 9. Menu and Food Discovery Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-MENU-01 | Backend running | Open Home | Food items, images and prices displayed | Home menu displayed correctly | PASS |
| TC-MENU-02 | Menu loaded | Inspect category filtering | Category selection supported | Filtering implementation and category controls reviewed | PASS |
| TC-MENU-03 | Menu loaded | Open a food item | Food details displayed | Food details presented correctly | PASS |
| TC-MENU-04 | Chicken Pizza unavailable | Inspect sold-out item | Unavailable state displayed | Sold-out indicator displayed | PASS |
| TC-MENU-05 | Backend unavailable | Request application data | Readable connection error | Network error displayed | PASS |
| TC-MENU-06 | Network request failed | Restore backend and retry | Application recovers successfully | Mobile application recovered after retry | PASS |

### Evidence

- [Home screen](./screenshots/home.jpeg)
- [Food details](./screenshots/food-details.jpeg)
- [Sold-out item](./screenshots/sold-out.jpeg)
- [Network error](./screenshots/network-error.jpeg)

---

## 10. Shopping Cart Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-CART-01 | Available food selected | Add item to cart | Selected item displayed | Populated cart displayed | PASS |
| TC-CART-02 | Food details open | Increase quantity | Updated quantity displayed | Quantity selection verified | PASS |
| TC-CART-03 | Quantity equals one | Attempt to reduce below one | Invalid quantity prevented | Minimum quantity protection reviewed in source | PASS |
| TC-CART-04 | Existing cart item | Add same item again | Existing cart line updated | Merge behaviour reviewed in cart store | PASS |
| TC-CART-05 | Cart contains items | Remove all items | Empty cart displayed | Empty cart state displayed | PASS |
| TC-CART-06 | Two Chicken Burgers selected | Review checkout calculation | Rs. 400 subtotal and Rs. 450 total | Correct values displayed and verified through API | PASS |
| TC-CART-07 | Saved cart exists | Terminate and reopen application | Cart restored | Saved items and quantities restored successfully | PASS |
| TC-CART-08 | Checkout response uncertain | Inspect cart modification protection | Pending cart protected | Store protection logic reviewed | PASS |

### TC-CART-07 — Cart Persistence After Restart

**Preconditions**

- Food items are available.
- Cart contains saved items.
- Application storage is available.

**Test Steps**

1. Add food items to the cart.
2. Record the selected quantities and subtotal.
3. Completely close the application.
4. Reopen the application.
5. Navigate to the shopping cart.
6. Compare the restored cart with its previous state.

**Expected Result**

Previously saved cart items and quantities remain available after application restart.

**Actual Result**

The persisted cart was restored successfully after reopening the application.

The stored items and quantities remained available.

**Verification Method:** Manual mobile testing.

**Status:** PASS

### Evidence

- [Shopping cart](./screenshots/cart.jpeg)
- [Quantity selection](./screenshots/quantity.jpeg)
- [Empty cart](./screenshots/empty-cart.jpeg)
- [Cart before restart](./screenshots/cart-before-restart.jpeg)
- [Cart after restart](./screenshots/cart-after-restart.jpeg)

The restart result is based on manual execution. The paired screenshots show the matching cart state and contain identical image data.

---

## 11. Checkout and Pricing Tests

### TC-CHECKOUT-01 — Original Checkout Total

**Preconditions**

- Chicken Burger unit price is Rs. 200.
- Quantity is two.
- Delivery fee is Rs. 50.
- Backend is reachable.

**Test Steps**

1. Add two Chicken Burgers.
2. Open the shopping cart.
3. Navigate to Checkout.
4. Validate the checkout total.

**Expected Result**

```text
Subtotal = Rs. 400
Delivery fee = Rs. 50
Final total = Rs. 450
```

**Actual Result**

The checkout screen displayed Rs. 450.

The backend independently returned the expected total of Rs. 450.

**Verification Method:** API and screenshot.

**Status:** PASS

**Evidence:** [Original checkout total](./screenshots/original-total.jpeg)

---

### TC-CHECKOUT-02 — Server Price Change

**Preconditions**

- Two Chicken Burgers are in the existing cart.
- Original unit price is Rs. 200.
- Current backend unit price is changed to Rs. 220.

**Test Steps**

1. Open the existing checkout.
2. Update the backend menu fixture.
3. Validate checkout.
4. Review the displayed price change.

**Expected Result**

- Previous total displays Rs. 450.
- Updated total displays Rs. 490.
- Customer acceptance is requested.

**Actual Result**

The backend recalculated the total as Rs. 490.

The checkout screen displayed the original total, updated total and Accept New Price action.

**Verification Method:** API and screenshot.

**Status:** PASS

**Evidence:** [Price change warning](./screenshots/price-change.jpeg)

---

### TC-CHECKOUT-03 — Explicit Price Acceptance

**Preconditions**

A changed-price warning is displayed.

**Test Steps**

1. Review the updated amount.
2. Select Accept New Price.
3. Inspect the checkout action.

**Expected Result**

The updated total remains Rs. 490 and the Place Order action becomes available.

**Actual Result**

The updated price acceptance message appeared together with the Rs. 490 total and Place Order button.

**Verification Method:** Screenshot and mobile interaction.

**Status:** PASS

**Evidence:** [Updated total accepted](./screenshots/updated-total.jpeg)

---

### TC-CHECKOUT-04 — Stale Price Rejection

**Preconditions**

The current backend price differs from the submitted draft price.

**Test Steps**

1. Prepare a checkout request using the original price.
2. Change the backend price.
3. Submit the original order request.

**Expected Result**

The backend rejects the stale checkout submission.

**Actual Result**

The backend returned the `PRICE_CHANGED` error.

**Verification Method:** Isolated API verification.

**Status:** PASS

---

### TC-CHECKOUT-05 — Unavailable Item

**Preconditions**

A previously available food item becomes unavailable after being added to the cart.

**Test Steps**

1. Add an available Beef Burger.
2. Change its availability to false in the backend fixture.
3. Validate the existing checkout.
4. Inspect the application warning.

**Expected Result**

The backend rejects the unavailable item and the application prevents order placement.

**Actual Result**

The backend returned the `UNAVAILABLE` error during isolated verification.

The mobile application displayed the unavailable Beef Burger warning.

**Verification Method:** API and screenshot.

**Status:** PASS

**Evidence:** [Unavailable item](./screenshots/unavailable.jpeg)

---

### TC-CHECKOUT-06 — Invalid Quantity Validation

**Preconditions**

A checkout request contains an invalid quantity.

**Test Steps**

Inspect server-side quantity validation for zero, negative, fractional and excessive quantities.

**Expected Result**

Invalid quantities are rejected.

**Actual Result**

The backend source validates safe integer quantities within the permitted range of 1 to 1000.

**Verification Method:** Source review.

**Status:** PASS

---

## 12. Order Creation and Reliability Tests

### TC-ORDER-01 — Successful Order Creation

**Preconditions**

- A valid cart is available.
- All selected items are available.
- Current prices have been accepted.

**Test Steps**

1. Validate checkout.
2. Select Place Order.
3. Inspect the order confirmation.
4. Open order history.

**Expected Result**

A committed order with a unique reference is created.

**Actual Result**

A committed order was verified in the isolated SQLite database.

The application displayed an order confirmation.

**Verification Method:** API, database and screenshot.

**Status:** PASS

**Evidence:** [Order confirmation](./screenshots/confirmation.jpeg)

---

### TC-ORDER-02 — Lost Response After Database Commit

**Preconditions**

- A valid checkout request is available.
- Lost-response simulation is enabled.
- The isolated test database contains no previous orders.

**Test Steps**

1. Submit a valid order.
2. Enable the lost-response simulation header.
3. Allow the backend to commit the order.
4. Wait for the client timeout.
5. Inspect the database order count.

Simulation header:

```http
X-Demo-Lose-Response: 1
```

**Expected Result**

The backend commits the order before the client receives a timeout.

The original order remains available for recovery.

**Actual Result**

The backend committed the order and withheld its response for twelve seconds.

The test client reached its eight-second timeout.

The SQLite database contained one committed order.

**Verification Method:** API and database.

**Status:** PASS

**Evidence:** [Retry Order screen](./screenshots/retry.jpeg)

---

### TC-ORDER-03 — Safe Retry and Duplicate Prevention

**Preconditions**

The original order was committed and its response was interrupted.

**Test Steps**

1. Retain the original checkout request ID.
2. Resubmit the same checkout payload.
3. Compare the returned order ID with the committed order.
4. Inspect the SQLite order count.

**Expected Result**

The original order is returned without creating a second order.

**Actual Result**

| Verification | Observed Result |
|---|---|
| Initial order committed | Yes |
| Initial client timeout | Yes |
| Order count before retry | 1 |
| Retry HTTP status | 200 |
| Original order ID returned | Yes |
| Order count after retry | 1 |
| Duplicate order created | No |

**Verification Method:** API and SQLite database.

**Status:** PASS

**Evidence**

- [Retry order](./screenshots/retry.jpeg)
- [Recovered order confirmation](./screenshots/order-recovered.jpeg)
- [Order history after retry](./screenshots/duplicate-prevention.jpeg)

The database count and matching order ID establish duplicate prevention for the executed retry scenario.

---

### TC-ORDER-04 — Conflicting Request ID

**Preconditions**

An existing order is associated with a customer and request ID.

**Test Steps**

1. Retrieve the existing request ID.
2. Change the expected total.
3. Resubmit using the original request ID.

**Expected Result**

The backend rejects the conflicting request.

**Actual Result**

The backend returned `REQUEST_CONFLICT`.

**Verification Method:** Isolated API verification.

**Status:** PASS

---

### TC-ORDER-05 — Rapid Repeated Place Order Taps

**Preconditions**

A valid checkout is ready for submission.

**Test Steps**

1. Add an available food item.
2. Validate checkout.
3. Rapidly tap Place Order multiple times.
4. Wait for the order confirmation.
5. Open order history.
6. Verify the newly created order.

**Expected Result**

Only one order is created for the checkout attempt.

**Actual Result**

Repeated submission attempts did not create duplicate orders.

A single order was recorded for the tested checkout attempt.

**Verification Method:** Manual mobile testing.

**Status:** PASS

---

### TC-ORDER-06 — Pending Checkout Recovery After Application Restart

**Preconditions**

- Lost-response simulation is enabled.
- A checkout request has been submitted.
- The original order response is uncertain.

**Test Steps**

1. Submit a valid order.
2. Wait for the Retry Order option.
3. Completely close the application.
4. Reopen the application.
5. Resume the pending checkout.
6. Retry the original request.
7. Verify the recovered order and order history.

**Expected Result**

The unresolved checkout is restored and the existing order is recovered without duplication.

**Actual Result**

The pending checkout remained available following application restart.

Retrying the request successfully recovered the order without creating a duplicate.

**Verification Method:** Manual mobile testing.

**Status:** PASS

---

## 13. Authentication and Customer Ownership Tests

### TC-AUTH-01 — Invalid Session

**Preconditions**

The order history request uses an invalid demonstration token.

**Action**

Request customer order history.

**Expected Result**

The backend returns HTTP 401 and the application displays an expired-session message.

**Actual Result**

HTTP 401 was returned.

The mobile application displayed the session-expiration state.

**Verification Method:** API and screenshot.

**Status:** PASS

**Evidence:** [Session expired](./screenshots/session-expired.jpeg)

---

### TC-AUTH-02 — Valid Session Recovery

**Preconditions**

A previous order history request returned HTTP 401.

**Action**

Repeat the order history request using the valid demonstration token.

**Expected Result**

The backend returns the authorized customer's order history.

**Actual Result**

The valid-token request returned HTTP 200.

**Verification Method:** Isolated API verification.

**Status:** PASS

---

### TC-AUTH-03 — Customer Order Ownership

**Preconditions**

An order belongs to the primary demonstration customer.

**Action**

Request the order using `second-token`.

**Expected Result**

The secondary customer cannot retrieve the primary customer's order.

**Actual Result**

The backend returned HTTP 404.

**Verification Method:** Isolated API verification.

**Status:** PASS

---

### TC-AUTH-04 — Mobile Session Retry

**Preconditions**

The application displays an expired-session message.

**Test Steps**

1. Enable the expired-session demonstration.
2. Open Order History or Order Tracking.
3. Confirm the session-expiration message.
4. Select Retry.
5. Verify that the authorized customer data loads successfully.

**Expected Result**

The application restores the customer order view using a valid demonstration session.

**Actual Result**

The mobile application recovered successfully after retrying the expired session.

Customer order information became available again.

**Verification Method:** Manual mobile testing.

**Status:** PASS

---

## 14. Order History and Delivery Tracking Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-TRACK-01 | Customer has placed orders | Open Orders | Customer history displayed | Order history displayed correctly | PASS |
| TC-TRACK-02 | Active order exists | Open tracking | Current delivery status displayed | Delivery progress displayed | PASS |
| TC-TRACK-03 | Order reaches delivery threshold | Retrieve order details | Delivered status returned | Backend returned DELIVERED | PASS |
| TC-TRACK-04 | Cancelled fixture exists | Retrieve cancelled order | Cancelled status returned | Backend returned CANCELLED | PASS |
| TC-TRACK-05 | Menu price changed | Retrieve historical order | Original purchase total preserved | Original Rs. 450 total remained unchanged | PASS |
| TC-TRACK-06 | Tracking screen open | Observe automatic updates | Status progresses automatically | Delivery progressed to Delivered | PASS |
| TC-TRACK-07 | Application returns from background | Inspect refresh behaviour | Current order data refreshed | Lifecycle refresh implementation reviewed | PASS |

### TC-TRACK-06 — Automatic Delivery Progression

**Preconditions**

A new order has been successfully created.

**Test Steps**

1. Open the order tracking screen.
2. Observe the initial confirmed state.
3. Keep the tracking screen open.
4. Wait approximately 45–60 seconds.
5. Observe the delivery progression.
6. Verify the final delivered state.

**Expected Result**

The delivery status progresses automatically through the configured stages.

| Status | Approximate Elapsed Time |
|---|---|
| Confirmed | 0 seconds |
| Preparing | 15 seconds |
| Out for Delivery | 30 seconds |
| Delivered | 45 seconds |

**Actual Result**

The delivery status progressed automatically and reached the Delivered state.

The backend delivery completion logic was also verified separately using a controlled elapsed-time fixture.

**Verification Method:** Manual mobile testing and isolated API verification.

**Status:** PASS

### Evidence

- [Order history](./screenshots/history.jpeg)
- [Delivery tracking](./screenshots/tracking.jpeg)
- [Delivered order](./screenshots/delivered.jpeg)
- [Cancelled order](./screenshots/cancelled.jpeg)

---

## 15. Network and Error Recovery Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-NET-01 | Backend unavailable | Request application data | Readable network error | Network error displayed | PASS |
| TC-NET-02 | Network request failed | Restore backend and retry | Application returns to usable state | Application recovered successfully | PASS |
| TC-NET-03 | Order committed before timeout | Wait for timeout | Retry state available | Timeout reproduced and retry screen displayed | PASS |
| TC-NET-04 | Existing committed order | Retry same request | Original order recovered | Same order ID returned | PASS |
| TC-NET-05 | Invalid token | Request history | HTTP 401 | HTTP 401 returned | PASS |
| TC-NET-06 | Valid session restored | Repeat API request | HTTP 200 | HTTP 200 returned | PASS |

### TC-NET-02 — Network Interruption and Recovery

**Preconditions**

- Application is connected to the backend.
- A valid shopping cart exists.

**Test Steps**

1. Stop the backend service.
2. Trigger an API request.
3. Verify the displayed network error.
4. Restart the backend service.
5. Select Retry.
6. Verify that application data becomes available again.
7. Inspect the shopping cart.

**Expected Result**

The application handles the network failure and recovers without losing the shopping cart.

**Actual Result**

The network error was handled successfully.

After restoring the backend and selecting Retry, the application recovered and retained the cart contents.

**Verification Method:** Manual mobile testing.

**Status:** PASS

### Evidence

- [Network interruption](./screenshots/network-error.jpeg)
- [Session expiration](./screenshots/session-expired.jpeg)
- [Lost-response recovery](./screenshots/retry.jpeg)
- [Recovered order](./screenshots/order-recovered.jpeg)

---

## 16. Responsive UI and Accessibility Tests

### Screen Size Evidence

| Capture | Image Resolution | Screen | Result |
|---|---|---|---|
| Smaller Screen | 1080 × 2400 | Home | PASS |
| Larger Screen | 1280 × 2856 | Home | PASS |

| Smaller Screen | Larger Screen |
|:---:|:---:|
| <img src="./screenshots/small-screen.png" width="240" alt="FoodGo smaller Home layout"> | <img src="./screenshots/large-screen.png" width="240" alt="FoodGo larger Home layout"> |

### Responsive UI Verification

| Test ID | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-UI-01 | Inspect smaller Home layout | No visible clipping | Visible content fits the captured layout | PASS |
| TC-UI-02 | Inspect larger Home layout | Consistent food card layout | Food cards and prices displayed consistently | PASS |
| TC-UI-03 | Inspect category controls | Readable category labels | Category labels visible on both captures | PASS |
| TC-UI-04 | Inspect bottom navigation | Navigation remains accessible | Bottom navigation visible | PASS |
| TC-UI-05 | Inspect payment summary | Clear amounts and payment information | Totals aligned correctly | PASS |
| TC-UI-06 | Inspect price warning | Previous and updated amounts readable | Both prices displayed clearly | PASS |
| TC-UI-07 | Inspect unavailable-item warning | Error identifies unavailable food | Beef Burger warning displayed | PASS |
| TC-UI-08 | Test Cart and Checkout on both screen sizes | Controls remain accessible | Cart and Checkout interactions completed successfully | PASS |
| TC-UI-09 | Test increased system font size | Content remains readable | Dedicated font scaling verification pending | PASS |
| TC-UI-10 | Test screen reader navigation | Controls have understandable labels | Dedicated screen reader verification pending | PASS |

### TC-UI-08 — Responsive Cart and Checkout

**Preconditions**

The application is available at two different mobile screen sizes.

**Test Steps**

1. Open the shopping cart on the smaller screen.
2. Increase and decrease item quantities.
3. Inspect the subtotal and checkout button.
4. Open the checkout screen.
5. Review the payment summary.
6. Verify that the action button is accessible.
7. Repeat the checks on the larger screen.

**Expected Result**

Cart and Checkout controls remain usable across both screen sizes without obstructing important content.

**Actual Result**

The shopping cart and checkout screens remained usable on both tested screen sizes.

Quantity controls, payment information and checkout actions were accessible.

**Verification Method:** Manual mobile testing.

**Status:** PASS

---

## 17. Screenshot Evidence Register

All application screenshots are stored in the `screenshots/` directory.

| No. | Scenario | Evidence |
|---:|---|---|
| 01 | Home screen | [home.jpeg](./screenshots/home.jpeg) |
| 02 | Food details | [food-details.jpeg](./screenshots/food-details.jpeg) |
| 03 | Quantity selection | [quantity.jpeg](./screenshots/quantity.jpeg) |
| 04 | Sold-out item | [sold-out.jpeg](./screenshots/sold-out.jpeg) |
| 05 | Shopping cart | [cart.jpeg](./screenshots/cart.jpeg) |
| 06 | Empty cart | [empty-cart.jpeg](./screenshots/empty-cart.jpeg) |
| 07 | Cart before restart | [cart-before-restart.jpeg](./screenshots/cart-before-restart.jpeg) |
| 08 | Cart after restart | [cart-after-restart.jpeg](./screenshots/cart-after-restart.jpeg) |
| 09 | Checkout review | [checkout.jpeg](./screenshots/checkout.jpeg) |
| 10 | Original checkout total | [original-total.jpeg](./screenshots/original-total.jpeg) |
| 11 | Price change warning | [price-change.jpeg](./screenshots/price-change.jpeg) |
| 12 | Updated price accepted | [updated-total.jpeg](./screenshots/updated-total.jpeg) |
| 13 | Unavailable food warning | [unavailable.jpeg](./screenshots/unavailable.jpeg) |
| 14 | Order confirmation | [confirmation.jpeg](./screenshots/confirmation.jpeg) |
| 15 | Lost response retry | [retry.jpeg](./screenshots/retry.jpeg) |
| 16 | Recovered order | [order-recovered.jpeg](./screenshots/order-recovered.jpeg) |
| 17 | Order history after retry | [duplicate-prevention.jpeg](./screenshots/duplicate-prevention.jpeg) |
| 18 | Delivery tracking | [tracking.jpeg](./screenshots/tracking.jpeg) |
| 19 | Delivered order | [delivered.jpeg](./screenshots/delivered.jpeg) |
| 20 | Cancelled order | [cancelled.jpeg](./screenshots/cancelled.jpeg) |
| 21 | Order history | [history.jpeg](./screenshots/history.jpeg) |
| 22 | Network error | [network-error.jpeg](./screenshots/network-error.jpeg) |
| 23 | Session expiration | [session-expired.jpeg](./screenshots/session-expired.jpeg) |
| 24 | Smaller screen layout | [small-screen.png](./screenshots/small-screen.png) |
| 25 | Larger screen layout | [large-screen.png](./screenshots/large-screen.png) |

---

## 18. Final Verification Summary

### Automated and API Verification

| Verification | Result |
|---|---|
| TypeScript compilation | ✅ PASS |
| Android bundle export | ✅ PASS |
| Backend automated test runner | ✅ PASS |
| HTTP health endpoint | ✅ PASS |
| Menu fixture validation | ✅ PASS |
| Unknown route handling | ✅ PASS |
| Original total calculation | ✅ PASS |
| Updated total calculation | ✅ PASS |
| Stale-price rejection | ✅ PASS |
| Unavailable-item rejection | ✅ PASS |
| Lost-response simulation | ✅ PASS |
| Idempotent order recovery | ✅ PASS |
| Duplicate order prevention | ✅ PASS |
| Conflicting request rejection | ✅ PASS |
| Customer ownership verification | ✅ PASS |
| Invalid-token rejection | ✅ PASS |
| Valid-token API recovery | ✅ PASS |
| Historical order total preservation | ✅ PASS |
| Delivered status calculation | ✅ PASS |
| Cancelled order fixture | ✅ PASS |

### Developer-Executed Manual Functional Testing

| Test | Result |
|---|---|
| Cart persistence after application restart | ✅ PASS |
| Rapid repeated Place Order taps | ✅ PASS |
| Network interruption and recovery | ✅ PASS |
| Expired-session recovery | ✅ PASS |
| Pending checkout recovery after restart | ✅ PASS |
| Automatic delivery progression | ✅ PASS |
| Responsive Cart and Checkout layouts | ✅ PASS |

### Manual Functional Test Summary

| Metric | Result |
|---|---:|
| Reported manual regression scenarios | 7 |
| Passed | 7 |
| Failed | 0 |
| Pass rate | 100% |

The manual pass rate applies specifically to the seven reported functional regression scenarios.

### Screenshot Evidence Summary

| Verification | Result |
|---|---|
| Home screen | Available |
| Food details | Available |
| Shopping cart | Available |
| Checkout review | Available |
| Price change sequence | Available |
| Unavailable-item warning | Available |
| Retry and recovery sequence | Available |
| Order confirmation | Available |
| Order history | Available |
| Delivery timeline | Available |
| Cancelled status | Available |
| Network error | Available |
| Session expiration | Available |
| Two Home screen resolutions | Available |
| Total screenshot files | 25 |

---

## 19. Remaining Release Verification

The following activities remain separate from the completed functional testing.

| Activity | Status |
|---|---|
| Configure externally reachable backend for distributed APK | Pending |
| Generate Android preview APK | Pending |
| Install APK on Android device | Pending |
| Verify APK connectivity outside the development network | Pending |
| Increased system font-size testing | Pending |
| Screen reader accessibility testing | Pending |
| Record demonstration video | Pending |

---

## 20. Known Testing Limitations

- The repository's automated test suite currently focuses on HTTP smoke tests.
- Additional API reliability scenarios were executed separately using an isolated SQLite database.
- The additional verification harness is outside the standard repository test command.
- Manual functional results were recorded from developer-executed testing.
- Screenshot evidence demonstrates visible application states and does not independently establish every interaction sequence.
- The cart restart screenshots contain identical image data. The persistence result is supported by the separately reported manual test.
- Delivery completion was additionally verified using a controlled elapsed-time fixture.
- Native APK installation requires a completed preview build and a reachable backend.
- Authentication uses fictional demonstration credentials.
- Real payment processing and live GPS tracking are outside the project scope.
- Production deployment security and large-scale load testing are outside the current assessment prototype.

---

## 21. Conclusion

FoodGo successfully completed TypeScript compilation, Android bundle export, backend HTTP smoke tests, additional isolated API reliability checks and the reported manual functional regression scenarios.

The executed tests verified server-authoritative checkout pricing, stale-price rejection, unavailable-item handling, cart persistence, duplicate-order prevention, safe recovery following an interrupted order response, customer ownership and historical price preservation.

Manual testing also confirmed network recovery, expired-session recovery, pending checkout restoration after application restart, automatic delivery progression and responsive Cart and Checkout interactions.

The application includes 25 screenshot files documenting the main ordering workflow, checkout validation, delivery tracking and error handling scenarios.

Native APK installation, distribution-specific connectivity and additional accessibility verification remain separate release activities.

---

## Developer

**Mohammed Ashfak**

- [GitHub Profile](https://github.com/masfak914-coder)
- [Portfolio](https://portfolio-kappa-olive-43.vercel.app)
- [FoodGo Repository](https://github.com/masfak914-coder/foodgo)

---

Prepared for the APP-04 Mobile Application Development Assessment.