# Food Quality Identifier — System Architecture

## 1. Platform Overview
**Food Quality Identifier (BioVeritas Food Intelligence)** is a privacy-first, multi-language (`en`, `hi`, `gu`, `es`, `fr`, `ar` with RTL support), zero-cost-first FoodTech web application and installable Progressive Web App (PWA).

- **GitHub Repository:** `https://github.com/vaidik439-HUB/Food-Quality-Identifier`
- **Firebase Project:** `fine-dispatch-10z9n`
- **Firestore Database ID:** `ai-studio-bioveritasfoodin-a1d841aa-ef4b-48ee-a901-d62acfdc25f1`
- **Registered Administrators:** `thakorharesh62613@gmail.com`, `vaidikmakwana2009@gmail.com` (plus custom claims `admin === true`)

## 2. High-Level Topology

```
+--------------------------------------------------------------------+
|                        Browser / Installed PWA                     |
|  React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + Recharts|
|  - Service Worker (src/sw.ts / VitePWA injectManifest)             |
|  - Offline Fallback (/offline.html) + IndexedDB Local Pantry Cache |
|  - Safe Firebase Web SDK Init (with Local Guest Offline Mode)      |
|  - Barcode Scanner (@zxing/browser) & Optical Image Tools          |
+-------------------------------+------------------------------------+
                                | HTTPS + Bearer Firebase ID Token + HMAC CSRF
          +---------------------+---------------------+
          |                                           |
          v                                           v
+-----------------------------+       +-----------------------------+
| Local Dev / Node Runtime    |       | Cloudflare Workers Edge     |
| server.ts (Express, :3000)  |       | worker.ts + wrangler.jsonc  |
| - @google/genai SDK         |       | - Direct Gemini REST fetch  |
| - Vite dev middleware       |       | - ASSETS SPA binding        |
| - Parity endpoints          |       | - scheduled() Cron trigger  |
+--------------+--------------+       +--------------+--------------+
               |                                     |
               +------------------+------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                     Shared Runtime-Agnostic Core                   |
|  shared/backendCore.ts          — Prompts, Schemas, Magic Bytes   |
|  shared/firebaseAuthVerifier.ts — RS256 JWT + Email + Admin Check |
|  shared/rateLimitAndQuota.ts    — Per-IP/User Limits + Quotas     |
|  shared/telemetry.ts            — AI Latency/Quota/Sec Metrics    |
|  shared/expiryReminders.ts      — Asia/Kolkata TZ & Deduplication |
+---------------------------------+---------------------------------+
                                  |
         +------------------------+------------------------+
         |                                                 |
         v                                                 v
+-------------------------+                     +------------------------+
| Google Gemini API       |                     | Firebase Firestore     |
| Primary:                |                     | /users/{uid}           |
|  gemini-4-hydrogen      |                     |   /pantryItems/{id}    |
| Fallback:               |                     |   /scanHistory/{id}    |
|  gemini-3.1-flash-lite  |                     |   /notifications/{id}  |
|                         |                     |   /pushSubscriptions/  |
| Keyless Public APIs:    |                     |   /chatMessages/{id}   |
|  openFDA, OpenFoodFacts |                     |   /directMessages/{id} |
|  TheMealDB, UPCitemdb   |                     |   /settings/{id}       |
+-------------------------+                     | /feedback/{id}         |
                                                | /newsletterSignups/{id}|
                                                +------------------------+
```

## 3. Core Architectural Principles
1. **Dual Backend Parity:** Every API endpoint, security check, validation rule, rate limit, prompt injection defense, and JSON contract is shared via `/shared/*` between `server.ts` (Express) and `worker.ts` (Cloudflare Workers).
2. **Server-Verified Authentication & Authorization:** Firebase ID tokens are cryptographically verified via RS256 against Google's JWK set (`shared/firebaseAuthVerifier.ts`) using `firebase-applet-config.json` (`fine-dispatch-10z9n`) so frontend and backend audiences never drift. Admin endpoints verify custom claim `admin === true` / `role === 'admin'` OR verified admin emails.
3. **Honest AI & Food Safety Guardrails:**
   - Cloud Gemini Vision is the primary visual food inspection engine.
   - Generic ImageNet TensorFlow.js weights are disabled for spoilage scoring (`edgeFreshnessModelAvailable: false`) so fake safety scores are never fabricated.
   - AI visual inspection states it **cannot detect invisible pathogens, toxins, or chemical contamination** and never invents a printed expiration date solely from food appearance.
   - Package dates extracted via OCR/AI require explicit user confirmation before saving (`dateConfirmed`).
   - 14-digit FSSAI checks explicitly clarify structural verification vs official active/cancelled status on `foscos.fssai.gov.in`.
4. **Timezone-Accurate Reminders:** Expiry reminders default to `Asia/Kolkata`, compute day-bucket transitions (`3_days`, `1_day`, `today`, `overdue`), deduplicate per `(itemId, window, localDate)` key, and surface in the In-App Notification Centre + active-session browser notifications.
5. **Dedicated Scientific Routes:** `/about` and `/methodology` (`AboutMethodologyView.tsx`) document visual AI limitations, GS1/FSSAI rules, active vs. future alert channels, and verified regulatory sources (Codex Alimentarius, FSSAI, USDA FSIS, ICMR-NIN, EFSA, WHO).

## 4. Future Mobile App Architecture — Android & iOS Readiness
All `/api/*` endpoints accept standard `Authorization: Bearer <Firebase ID Token>` directly from native Android (`FirebaseAuth`) and iOS (`Auth.auth()`) SDKs without requiring browser cookies:

| Endpoint | Purpose | Request / Auth Notes |
|---|---|---|
| `GET /api/health` | Runtime readiness & capability flags | Returns `aiConfigured`, `geminiConfigured`, `firebaseProjectId`, `edgeFreshnessModelAvailable: false` |
| `POST /api/analyze` | Visual surface food screening | `imageBase64`, `mimeType`, `storageCondition`, `language`; Bearer JWT + magic-byte checks |
| `POST /api/recalibrate` | Recompute storage degradation curve | `itemName`, `category`, `freshnessScore`, `targetStorage`; Bearer JWT |
| `POST /api/recipes` | Waste-rescue recipe suggestions | `priorityItems`, `allActiveItems`, `dietaryPreference`; Bearer JWT |
| `POST /api/assistant` | Multilingual kitchen Q&A | `messages`, `mode`, `pantryContext`, `language`; Bearer JWT |
| `POST /api/safety-search` | Public recall & advisory check | `itemName`, `language`; openFDA/FSIS grounded |
| `GET /api/barcode/:code` | Barcode & 14-digit FSSAI waterfall | EAN/UPC/GTIN/FSSAI + `?type=fssai`; optional Bearer JWT for grounded lookup |
| `POST /api/barcode-vision` | Package label OCR + expiry check | `imageBase64`, `mimeType`, `language`; returns unconfirmed date candidates |
| `POST /api/reminders/evaluate` | Timezone-aware alert generation | `items`, `preferences`, `existingDedupeKeys`; ready for APNs / FCM dispatchers |
| `GET /api/admin/metrics`, `/telemetry`, `/security-events`, `/health` | Admin monitoring & audit endpoints | Strictly enforces verified admin RBAC or custom claim |

All domain modules under `/shared/*`, `src/data/ingredientKnowledge.ts`, and `src/utils/qualityIndicators.ts` have zero DOM/UI dependencies for direct reuse across Kotlin Android, Swift iOS, or React Native mobile clients.
