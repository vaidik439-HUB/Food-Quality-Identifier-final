# Account-Owner Actions Required

Your app is configured with the Firebase Web App credentials collected from your GitHub repository (`fine-dispatch-10z9n`), and live Firebase Console / hosting environments were not altered automatically. Complete these quick steps before deploying:

## 1. Enable Auth Providers & Authorized Domains (`fine-dispatch-10z9n`)
1. Open [Firebase Console](https://console.firebase.google.com/) and select project **`fine-dispatch-10z9n`**.
2. Go to **Authentication -> Sign-in method** and ensure **Google** and **Email/Password** are enabled.
3. Go to **Authentication -> Settings -> Authorized domains** and verify your local/preview/production hosts (`localhost`, your AI Studio Cloud Run domain, and your production Workers/custom domain) are listed.
4. Verified admin access recognizes **`thakorharesh62613@gmail.com`**, **`vaidikmakwana2009@gmail.com`**, or Firebase custom claims `{ "admin": true }`.

## 2. Deploy Updated Firestore Security Rules
Push `firestore.rules` to **`fine-dispatch-10z9n`**:
```bash
firebase deploy --only firestore:rules --project fine-dispatch-10z9n
```
*(Or paste `firestore.rules` into **Firebase Console -> Firestore Database -> Rules -> Publish**.)*

## 3. Configure Server Secrets (AI Studio Secrets / Cloud Run / Cloudflare Workers)
Set these secrets server-side (never in client code):
- `GEMINI_API_KEY` — Gemini API key for server-side Vision & Text AI routes.
- `CSRF_SECRET` — Strong random secret for signed double-submit CSRF cookies.
- `CRON_SECRET` — Secret header (`x-cron-secret`) for `/api/cron/run-reminders`.
- If deploying to Cloudflare Workers (`worker.ts`), create a KV namespace (`RATE_LIMIT_KV`) in `wrangler.jsonc` and set secrets via `npx wrangler secret put <KEY>`.

## 4. Verify on Live Hosted Origin
1. Confirm `GET /api/health` returns `firebaseProjectId: "fine-dispatch-10z9n"` and `aiConfigured: true` once `GEMINI_API_KEY` is active.
2. Sign in with a verified admin account (`thakorharesh62613@gmail.com` or `vaidikmakwana2009@gmail.com`) and verify `/admin` loads telemetry & security events with `200 OK`.
3. Test Android Chrome / iOS Safari PWA installation and offline pantry reload over HTTPS.
