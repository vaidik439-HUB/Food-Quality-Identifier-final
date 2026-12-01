# Security & Reliability Walkthrough

**Target Project**: Firebase Project `fine-dispatch-10z9n` · Verified Admin Allowlist `thakorharesh62613@gmail.com` / `vaidikmakwana2009@gmail.com`

### Key Fixes & Safeguards Implemented
| Area | File(s) | What Was Fixed / Hardened | Verification Status |
|---|---|---|---|
| Firebase Project & Admin Alignment | `firebase-applet-config.json`, `firestore.rules`, `shared/firebaseAuthVerifier.ts`, `src/firebase.ts`, `src/services/pantryFirestore.ts`, `server.ts` | Restored `fine-dispatch-10z9n` Web App config from GitHub, aligned `server.ts` project resolution with `firebase-applet-config.json` (preventing container env audience drift), and configured verified admin allowlist for `thakorharesh62613@gmail.com` and `vaidikmakwana2009@gmail.com`. | Verified via `tsc --noEmit`, `eslint firestore.rules`, and live `/api/health` |
| Placeholder API Key Guard | `shared/backendCore.ts`, `server.ts`, `worker.ts` | Added `isConfiguredGeminiKey()` to reject `"MY_GEMINI_API_KEY"`, `"YOUR_API_KEY"`, `"<...>"`, `"test"`, and short strings. `/api/health` and `/api/admin/health` return `aiConfigured`, `geminiConfigured`, and `firebaseProjectId`. | Verified via `tsx` unit & HTTP `/api/health` tests |
| Telemetry Schema & Admin Auto-Load | `shared/telemetry.ts`, `server.ts`, `worker.ts`, `src/components/AdminDashboardView.tsx` | Added `/api/admin/metrics` parity route and updated `AdminDashboardView.tsx` to load monitoring data on mount, render `modelUsage` (`primary` & `liteFallback`), and safely parse `ev.timestamp` / `ev.ts`. | Verified via `tsx` `/api/admin/*` test suite |
| Browser Notification & Delete UX | `src/App.tsx`, `src/components/PantryView.tsx` | Fixed `new Notification(notif.title, { body: notif.message })` (replacing undefined `notif.body`) and removed `onBlur` auto-cancel from `PantryView.tsx` deletes in favor of explicit Confirm / Cancel buttons. | Verified via `tsc --noEmit` & production `vite build` |
| Upload Magic-Byte, CSRF, IDOR & QR Safety | `shared/backendCore.ts`, `src/utils/barcodeDecoder.ts`, `server.ts`, `worker.ts` | Blocked `<svg`/HTML uploads disguised as `image/png` (`400`), enforced double-submit CSRF (`403`), blocked cross-user `uid` spoofing (`403`), validated `isSafeHttpUrl` on catalog images, and enforced rate limits (`429`). | Verified via `tsx` automated HTTP tests |
