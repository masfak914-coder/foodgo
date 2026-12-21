# Development verification

Checks run in the development workspace:

| Check | Result |
|---|---|
| npm run typecheck | PASS |
| Backend: GET /health returns 200 and expected JSON | PASS |
| Backend: GET /menu returns four valid, unique items including an unavailable item | PASS |
| Backend: unknown endpoint returns 404 | PASS |
| npx expo export --platform android | PASS (JavaScript bundle export, not an APK) |
| Real Android/iOS device testing | Not performed |
| Native AsyncStorage persistence verification | Not performed |
| Two screen-size testing | Not performed |

Complete the README manual checklist on your own device before submitting the assessment. Do not report unrun tests as passing.
