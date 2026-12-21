# FoodGo — Day 1 + Day 2

Complete replacement source project for the first two days of the React Native food ordering assessment. The app uses Expo Router, TypeScript, Zustand, AsyncStorage, Axios and a local Node.js/Express API.

## Quick start (Mac)

Prerequisite: Node.js 22 or newer, VS Code, npm, and a compatible Expo Go app or Android emulator. This project uses Expo SDK 58 and its compatible packages. The included lockfiles allow reproducible installations. You do not need to copy the existing Day 1 code.

1. Extract the ZIP and open the `foodgo-day2` folder in VS Code.
2. Start the API in the first terminal:

   ```bash
   cd backend
   npm ci
   npm start
   ```

   Leave it running. Open http://localhost:3000/menu in your Mac browser to see the menu JSON.

3. Open a second terminal at the project root:

   ```bash
   npm ci
   npx expo start --clear
   ```

4. Press `a` to open the Android emulator, or `i` for the iOS simulator. If your Expo Go version doesn't match the project's Expo SDK, use a compatible client or development build, or install the files into your existing compatible Expo project.

### Real phone using Expo Go

Connect your Mac and phone to the same Wi-Fi network. Find your Mac IP address in System Settings > Network > Wi-Fi > Details. In the project root, create a file called `.env` with the following line, substituting the actual Mac IP:

```
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000
```

The address above is an example, not your Mac's IP. If you need to find it in Terminal, try `ipconfig getifaddr en0`; the interface may vary. Do not use localhost or 10.0.2.2 on a physical phone. Restart Expo after creating/changing .env, keep the backend running, and scan the Expo QR code.

For the Android Studio emulator, the default API URL is http://10.0.2.2:3000. For iOS simulator and web, the default is http://localhost:3000. Configure .env if using a custom API address. If the phone cannot connect, confirm it can open the server URL (/menu) in its browser and check the Mac firewall and network isolation.

## Project structure

```
foodgo-day2/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── cart.tsx
│   └── food/[id].tsx
├── components/
│   ├── FoodCard.tsx
│   └── FoodImage.tsx
├── data/menu.ts
├── types/menu.ts
├── store/
│   ├── cartStore.ts
│   └── menuStore.ts
├── services/api.ts
├── backend/
│   ├── server.js
│   ├── menu.json
│   ├── server.test.js
│   ├── package.json
│   └── package-lock.json
├── .env.example
├── .gitignore
├── app.json
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Day 1 and Day 2 features

- Food menu fetched from GET /menu (no menu item data hardcoded in the mobile screen)
- Categories and food details navigation
- Availability indicator and disabled Add to Cart on unavailable food
- Quantity controls, Add to Cart, item count, remove items
- Cart subtotal and persistence with AsyncStorage
- API loading, retry and image fallback
- Pull-to-refresh on the menu

The API menu is a mock JSON fixture read on each request. To demonstrate an availability or price change, change backend/menu.json then pull to refresh. Cart retains the initially added price until checkout validation is added on Day 3. No orders, database, checkout validation, delivery status or authentication have been implemented at this milestone.

## Tests

From the project root:
```bash
npm run typecheck
```

From backend:
```bash
npm test
```

Manual device checklist (perform before claiming that the app is fully verified):
- [ ] Start backend, launch app, four menu items display.
- [ ] Filter Burgers and Pizza; open a food card.
- [ ] Change Chicken Burger quantity to 2, add it; subtotal is Rs. 400.
- [ ] Add Cheese Pizza; subtotal is Rs. 850.
- [ ] Repeat an item; its quantity increases instead of duplicating the line.
- [ ] Decrease, increase and remove cart items; check subtotal and empty state.
- [ ] Chicken Pizza is marked unavailable; Add to Cart is disabled.
- [ ] Close the app completely and reopen; cart items are retained.
- [ ] Stop backend, pull to refresh, confirm retry state. Restart backend and retry.
- [ ] Check layout on two Android screen sizes and save screenshots.

Food images use example remote URLs from Unsplash and are not bundled. The fallback allows the UI to render even if a URL fails. Replace them with properly licensed, matching local food photos for final submission. This is a local mock app; open CORS and plain HTTP are for development only.

## AI/tool assistance

ChatGPT generated the source files and helped with project planning and testing instructions. Review all generated code and verify its behavior on your own device before submission. Update the AI assistance disclosure to accurately describe any additional AI-assisted development, your own changes, and the tests you actually ran.

## Next milestone

Day 3: backend-authoritative checkout validation, changed-price confirmation, unavailable item handling, request-ID idempotency, order creation and error recovery.
