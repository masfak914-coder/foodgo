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

## 1. Testing Objectives

The objective of this document is to record verification of FoodGo's functionality, checkout reliability, persistent state, delivery tracking and error recovery.

Testing covers the following areas:

- Menu retrieval and food availability.
- Food details and quantity selection.
- Shopping cart management.
- Cart persistence.
- Server-authoritative checkout validation.
- Price changes and customer acceptance.
- Unavailable-item rejection.
- Order creation and duplicate prevention.
- Lost-response recovery.
- Customer ownership and session handling.
- Order history and delivery progression.
- Network interruption handling.
- Responsive interface presentation.
- TypeScript and Android bundle verification.

---

## 2. Testing Environment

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

Additional API verification was performed in an isolated environment using Node.js 24.24.0 and an in-memory SQLite database.

Screenshot resolutions describe the supplied image files. Android display density and logical viewport measurements were not independently recorded.

---

## 3. Verification Status Definitions

| Status | Meaning |
|---|---|
| PASS | The specified behaviour was verified through an executed test or directly visible evidence. |
| REVIEWED | Supporting screenshots or source code were inspected. Full interactive verification may still be required. |
| PENDING | The test requires additional execution or evidence. |
| FAIL | The observed behaviour differs from the expected result. |

### Verification Methods

| Method | Description |
|---|---|
| Automated | Executed through the repository's test commands. |
| API | Additional HTTP and database verification using isolated test data. |
| Screenshot | Visual inspection of the submitted application evidence. |
| Source Review | Inspection of the implementation without executing the complete user interaction. |
| Manual | Direct interaction with the application on a device or emulator. |

Results are limited to the verification method recorded for each test.

---

## 4. Test Data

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

### Normal Environment Configuration

```dotenv
EXPO_PUBLIC_DEMO_401=0
EXPO_PUBLIC_DEMO_LOST_RESPONSE=0
```

Failure simulation variables are enabled individually when testing the relevant recovery scenarios.

---

## 5. Automated Verification Commands

### Mobile Dependency Installation

Run from the project root.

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

## 6. Compilation and Build Verification

| Test ID | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-BUILD-01 | Run TypeScript compilation | No TypeScript errors | Compilation completed successfully | PASS |
| TC-BUILD-02 | Export Android application bundle | Metro completes Android export | Android bundle and assets exported successfully | PASS |
| TC-BUILD-03 | Check Android JavaScript output | Valid Android bundle generated | Approximately 3.1 MB bundle generated | PASS |
| TC-BUILD-04 | Run backend test suite | No failed tests | Five runner entries passed with zero failures | PASS |
| TC-BUILD-05 | Generate preview APK | Installable Android APK produced | Native build pending | PENDING |
| TC-BUILD-06 | Install and launch APK | Application opens and retrieves menu | APK installation pending | PENDING |

### Android Export Summary

| Property | Observed Result |
|---|---|
| Target Platform | Android |
| Bundling | Successful |
| JavaScript Bundle | Approximately 3.1 MB |
| Asset Export | Successful |
| TypeScript Errors | 0 |

Android bundle export verifies JavaScript compilation and asset packaging. Native APK installation is tracked separately.

---

## 7. Backend Automated Smoke Tests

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

Three named HTTP smoke test cases are listed below.

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-API-01 | Backend initialized | Request GET /health | HTTP 200 and healthy response | Health endpoint responded successfully | PASS |
| TC-API-02 | Default menu fixture available | Request GET /menu | Four unique items with valid fields | Four valid menu records returned | PASS |
| TC-API-03 | Backend initialized | Request an unknown endpoint | HTTP 404 | HTTP 404 returned | PASS |

Additional API reliability scenarios were executed independently from the repository's standard test command.

---

## 8. Menu and Food Discovery Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-MENU-01 | Backend running | Open Home | Menu items, images and prices displayed | Home screenshot shows populated menu | PASS |
| TC-MENU-02 | Menu loaded | Select a food category | Matching food items displayed | Category controls and filtering implementation reviewed | REVIEWED |
| TC-MENU-03 | Menu loaded | Open a food item | Food details displayed | Food details screenshot available | PASS |
| TC-MENU-04 | Chicken Pizza unavailable | Review sold-out item | Unavailable state displayed | Sold-out screenshot available | PASS |
| TC-MENU-05 | Backend unavailable | Refresh menu | Readable connection error | Network error evidence available | PASS |
| TC-MENU-06 | Menu request fails | Restore backend and retry | Menu loads successfully | Complete recovery interaction requires confirmation | PENDING |

### Evidence

- [Home screen](./screenshots/home.jpeg)
- [Food details](./screenshots/food-details.jpeg)
- [Sold-out item](./screenshots/sold-out.jpeg)
- [Network error](./screenshots/network-error.jpeg)

---

## 9. Shopping Cart Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-CART-01 | Available food item selected | Add item to cart | Cart displays the selected item | Populated cart screenshot available | PASS |
| TC-CART-02 | Food details open | Select an increased quantity | Updated quantity displayed | Quantity selection screenshot available | PASS |
| TC-CART-03 | Quantity equals one | Attempt to reduce quantity below one | Invalid quantity prevented | Quantity validation implementation reviewed | REVIEWED |
| TC-CART-04 | Existing cart item | Add the same item again | Existing cart line updated | Merge behaviour reviewed in source code | REVIEWED |
| TC-CART-05 | Cart contains items | Remove all items | Empty cart displayed | Empty cart screenshot available | PASS |
| TC-CART-06 | Two Chicken Burgers selected | Review checkout calculation | Rs. 400 subtotal and Rs. 450 total | Correct values displayed and verified through API | PASS |
| TC-CART-07 | Cart contains saved items | Terminate and reopen application | Items and quantities restored | Matching screenshots available but restart sequence requires confirmation | REVIEWED |
| TC-CART-08 | Checkout response uncertain | Attempt to modify cart | Pending checkout protected | Store protection logic reviewed | REVIEWED |

### Evidence

- [Shopping cart](./screenshots/cart.jpeg)
- [Quantity selection](./screenshots/quantity.jpeg)
- [Empty cart](./screenshots/empty-cart.jpeg)
- [Cart before restart](./screenshots/cart-before-restart.jpeg)
- [Cart after restart](./screenshots/cart-after-restart.jpeg)

### Cart Persistence Verification

The cart store uses AsyncStorage with the storage key `foodgo-cart`.

The supplied before-restart and after-restart images contain identical file data. A continuous application termination and relaunch demonstration is recommended to independently establish the restart behaviour.

---

## 10. Checkout and Pricing Tests

### TC-CHECKOUT-01 — Original Checkout Total

**Preconditions**

- Chicken Burger unit price is Rs. 200.
- Quantity is two.
- Delivery fee is Rs. 50.
- Backend is reachable.

**Action**

Add two Chicken Burgers and validate checkout.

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

**Action**

Validate the existing checkout.

**Expected Result**

- Previous total is displayed as Rs. 450.
- Updated total is displayed as Rs. 490.
- Customer acceptance is requested.

**Actual Result**

The backend recalculated the total as Rs. 490.

The checkout screenshot displays the previous and updated totals together with the Accept New Price action.

**Verification Method:** API and screenshot.

**Status:** PASS

**Evidence:** [Price change warning](./screenshots/price-change.jpeg)

---

### TC-CHECKOUT-03 — Explicit Price Acceptance

**Preconditions**

A changed-price warning is displayed.

**Action**

Select Accept New Price.

**Expected Result**

The updated total remains Rs. 490 and the Place Order action becomes available.

**Actual Result**

The screenshot displays the updated price acceptance message, Rs. 490 total and Place Order button.

**Verification Method:** Screenshot.

**Status:** PASS

**Evidence:** [Updated total accepted](./screenshots/updated-total.jpeg)

---

### TC-CHECKOUT-04 — Stale Price Rejection

**Preconditions**

The backend price differs from the submitted draft price.

**Action**

Submit an order using the original checkout values.

**Expected Result**

The backend rejects the stale order request.

**Actual Result**

The backend returned the `PRICE_CHANGED` error.

**Verification Method:** Isolated API verification.

**Status:** PASS

---

### TC-CHECKOUT-05 — Unavailable Item

**Preconditions**

An available food item is added to the cart and subsequently becomes unavailable in the backend fixture.

**Action**

Validate checkout.

**Expected Result**

The backend rejects the item and the application displays an unavailable-item warning.

**Actual Result**

The backend returned the `UNAVAILABLE` error during isolated verification.

The mobile screenshot displays the unavailable Beef Burger warning.

**Verification Method:** API and screenshot.

**Status:** PASS

**Evidence:** [Unavailable item](./screenshots/unavailable.jpeg)

---

### TC-CHECKOUT-06 — Invalid Quantity

**Preconditions**

A checkout request contains a zero, negative or fractional quantity.

**Action**

Submit the invalid checkout payload.

**Expected Result**

The backend rejects invalid quantities.

**Actual Result**

The backend source validates safe integer quantities within the permitted range of 1 to 1000.

Separate execution of each invalid quantity case remains pending.

**Verification Method:** Source review.

**Status:** REVIEWED

---

## 11. Order Creation and Reliability Tests

### TC-ORDER-01 — Order Creation

**Preconditions**

A valid cart is available and all items are in stock.

**Action**

Validate checkout and submit the order.

**Expected Result**

A committed order with a unique reference is created.

**Actual Result**

A committed order was verified in the isolated SQLite database.

A successful mobile confirmation screen is included in the evidence.

**Verification Method:** API, database and screenshot.

**Status:** PASS

**Evidence:** [Order confirmation](./screenshots/confirmation.jpeg)

---

### TC-ORDER-02 — Lost Response After Database Commit

**Preconditions**

- Valid checkout request.
- Lost-response simulation enabled.
- Empty isolated demonstration database.

**Action**

Submit an order with the lost-response demonstration header.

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

**Action**

Resubmit the same checkout payload using the original request ID and customer identity.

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

**Action**

Reuse the same request ID with a different expected total.

**Expected Result**

The backend rejects the conflicting request.

**Actual Result**

The backend returned `REQUEST_CONFLICT`.

**Verification Method:** Isolated API verification.

**Status:** PASS

---

### TC-ORDER-05 — Repeated Place Order Taps

**Preconditions**

A valid checkout is ready for submission.

**Action**

Rapidly tap Place Order multiple times.

**Expected Result**

Only one order is created.

**Actual Result**

Request ID handling, transaction logic and database uniqueness constraints were reviewed.

A separate rapid-tap interaction test on Android remains pending.

**Verification Method:** Source review.

**Status:** REVIEWED

---

### TC-ORDER-06 — Pending Checkout After Application Restart

**Preconditions**

A checkout request has been submitted and its response is uncertain.

**Action**

Terminate and reopen the application before retrying.

**Expected Result**

The original pending request is restored and reused.

**Actual Result**

Pending checkout persistence is implemented in the cart store.

A complete process-termination recovery test remains pending.

**Verification Method:** Source review.

**Status:** REVIEWED

---

## 12. Authentication and Customer Ownership Tests

### TC-AUTH-01 — Invalid Session

**Preconditions**

The order history request uses an invalid demonstration token.

**Action**

Request customer order history.

**Expected Result**

The backend returns HTTP 401.

**Actual Result**

HTTP 401 was returned.

The supplied mobile screenshot displays the session-expiration state.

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

The application displays an expired session message.

**Action**

Select Retry using the valid demonstration session.

**Expected Result**

The application restores the customer order view.

**Actual Result**

The corresponding backend recovery was verified. The complete mobile retry sequence requires separate confirmation.

**Verification Method:** Manual verification pending.

**Status:** PENDING

---

## 13. Order History and Delivery Tracking Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-TRACK-01 | Customer has placed orders | Open Orders | Customer order history displayed | Order history screenshot available | PASS |
| TC-TRACK-02 | Active order exists | Open order tracking | Current delivery status displayed | Tracking screenshot shows delivery progress | PASS |
| TC-TRACK-03 | Order reaches delivery threshold | Retrieve order details | Delivered status returned | Backend returned DELIVERED using controlled elapsed time | PASS |
| TC-TRACK-04 | Cancelled fixture exists | Retrieve cancelled order | Cancelled status returned | Backend returned CANCELLED and screenshot is available | PASS |
| TC-TRACK-05 | Existing order price differs from current menu | Retrieve historical order | Original purchase total preserved | Original Rs. 450 total remained unchanged | PASS |
| TC-TRACK-06 | Tracking screen remains open | Observe automatic polling | Status refreshes approximately every five seconds | Polling interval reviewed in source | REVIEWED |
| TC-TRACK-07 | Application enters background | Return to tracking screen | Current order data refreshed | Lifecycle refresh implementation reviewed | REVIEWED |

### Delivery Progression Fixture

| Status | Expected Elapsed Time |
|---|---|
| Confirmed | 0 seconds |
| Preparing | 15 seconds |
| Out for Delivery | 30 seconds |
| Delivered | 45 seconds |
| Cancelled | Terminal demonstration state |

The isolated delivery progression test used a controlled order timestamp to verify the delivered state.

Real-time mobile polling and foreground refresh require interactive device verification.

### Evidence

- [Order history](./screenshots/history.jpeg)
- [Delivery tracking](./screenshots/tracking.jpeg)
- [Delivered order](./screenshots/delivered.jpeg)
- [Cancelled order](./screenshots/cancelled.jpeg)

---

## 14. Network and Error Recovery Tests

| Test ID | Preconditions | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-NET-01 | Backend unavailable | Request application data | Readable network error | Network error screenshot available | PASS |
| TC-NET-02 | Network request failed | Restore backend and retry | Application returns to usable state | Full interaction requires confirmation | PENDING |
| TC-NET-03 | Order committed before timeout | Wait for client timeout | Retry state available | Timeout reproduced and retry screen captured | PASS |
| TC-NET-04 | Existing committed order | Retry same request | Original order recovered | Same order ID returned | PASS |
| TC-NET-05 | Invalid authentication token | Request history | HTTP 401 | HTTP 401 returned | PASS |
| TC-NET-06 | Valid authentication restored | Repeat API request | HTTP 200 | HTTP 200 returned | PASS |

### Evidence

- [Network interruption](./screenshots/network-error.jpeg)
- [Session expiration](./screenshots/session-expired.jpeg)
- [Lost-response recovery](./screenshots/retry.jpeg)
- [Recovered order](./screenshots/order-recovered.jpeg)

---

## 15. Responsive UI and Accessibility Tests

### Screen Size Evidence

| Capture | Image Resolution | Screen | Result |
|---|---|---|---|
| Smaller Screen | 1080 × 2400 | Home | PASS |
| Larger Screen | 1280 × 2856 | Home | PASS |

| Smaller Screen | Larger Screen |
|:---:|:---:|
| <img src="./screenshots/small-screen.png" width="240" alt="FoodGo smaller Home layout"> | <img src="./screenshots/large-screen.png" width="240" alt="FoodGo larger Home layout"> |

### Visual Verification

| Test ID | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-UI-01 | Inspect smaller Home capture | No visible text clipping | Visible content fits the captured layout | PASS |
| TC-UI-02 | Inspect larger Home capture | Consistent food card layout | Food cards and prices displayed consistently | PASS |
| TC-UI-03 | Inspect category controls | Readable category labels | Category labels visible on both captures | PASS |
| TC-UI-04 | Inspect bottom navigation | Navigation items remain visible | Bottom navigation visible on both captures | PASS |
| TC-UI-05 | Inspect checkout payment summary | Clear amounts and payment information | Checkout screenshot shows aligned totals | PASS |
| TC-UI-06 | Inspect price change warning | Previous and updated amounts readable | Both prices displayed clearly | PASS |
| TC-UI-07 | Inspect unavailable-item warning | Error identifies unavailable item | Beef Burger warning displayed | PASS |
| TC-UI-08 | Interact with Cart and Checkout on both sizes | No inaccessible controls or scrolling problems | Additional interactive verification required | PENDING |
| TC-UI-09 | Test increased system font size | Content remains readable and accessible | Additional accessibility verification required | PENDING |
| TC-UI-10 | Test screen reader navigation | Controls have understandable accessible labels | Screen reader verification pending | PENDING |

The supplied images demonstrate the visible Home screen layout at two capture resolutions.

Physical touch targets, screen reader behaviour, increased font sizes and interactive scrolling require separate device-level testing.

---

## 16. Screenshot Evidence Register

All screenshots are stored in the `screenshots/` directory.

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

## 17. Verification Summary

### Successfully Executed Technical Checks

| Verification | Result |
|---|---|
| TypeScript compilation | PASS |
| Android bundle export | PASS |
| Backend automated test runner | PASS |
| HTTP health endpoint | PASS |
| Menu fixture validation | PASS |
| Unknown route handling | PASS |
| Original total calculation | PASS |
| Updated total calculation | PASS |
| Stale-price rejection | PASS |
| Unavailable-item rejection | PASS |
| Lost-response simulation | PASS |
| Idempotent order recovery | PASS |
| Duplicate order prevention | PASS |
| Conflicting request rejection | PASS |
| Customer ownership verification | PASS |
| Invalid-token rejection | PASS |
| Valid-token API recovery | PASS |
| Historical total preservation | PASS |
| Delivered status calculation | PASS |
| Cancelled order fixture | PASS |

### Screenshot Verification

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

### Remaining Verification Activities

- Native Android APK generation and installation.
- Complete cart persistence demonstration after process termination.
- Pending checkout recovery after application restart.
- Rapid repeated-tap verification on Android.
- Mobile network recovery after restoring the backend.
- Mobile session recovery after HTTP 401.
- Interactive Cart and Checkout verification across screen sizes.
- Additional accessibility testing.
- Final demonstration video.

---

## 18. Known Testing Limitations

- The repository's automated test suite currently focuses on HTTP smoke tests.
- Additional reliability scenarios were executed separately using an isolated SQLite database.
- The additional API verification harness is outside the standard repository test command.
- Screenshot evidence confirms visible application states and cannot independently establish every interaction sequence.
- The existing cart restart screenshots contain identical file data.
- Delivery completion was additionally verified using a controlled elapsed-time fixture.
- Real payment processing and live GPS tracking are outside the assessment scope.
- Native APK installation verification requires a completed preview build and reachable backend.
- Production authentication, production deployment security and large-scale load testing are outside the prototype's current scope.

---

## 19. Conclusion

FoodGo successfully completed TypeScript compilation, Android bundle export, backend HTTP smoke tests and additional isolated API reliability checks.

The executed API tests verified server-authoritative checkout totals, stale-price rejection, unavailable-item handling, recovery after an interrupted order response, duplicate-order prevention, customer ownership and historical price preservation.

The submitted screenshots demonstrate the main application workflow, checkout validation, delivery status presentation and Home screen layouts at two different capture resolutions.

Remaining device-level verification and native APK testing are recorded separately to distinguish executed tests from outstanding activities.

---

## Developer

**Mohammed Ashfak**

- [GitHub Profile](https://github.com/masfak914-coder)
- [FoodGo Repository](https://github.com/masfak914-coder/foodgo)
- [Portfolio](https://portfolio-kappa-olive-43.vercel.app)

---

Prepared for the APP-04 Mobile Application Development Assessment.