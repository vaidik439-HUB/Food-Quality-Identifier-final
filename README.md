# Food Quality Identifier (BioVeritas Food Intelligence)

A privacy-first, multilingual SaaS web application and installable Progressive Web App (PWA) for visual food freshness screening, barcode & FSSAI lookup, smart pantry shelf-life tracking, timezone-aware expiry reminders, waste rescue, and receiving quality control.

## Key Capabilities
- **Dual-Mode Scanner (`/scanner`)**:
  - **Photo AI Screening**: Crop, rotate, and compress photos in-browser; run Cloud Gemini Vision inspection (`gemini-4-hydrogen` primary, `gemini-3.1-flash-lite` fallback); review expandable indicator formulas and strict visual microbiological safety disclaimers.
  - **Barcode, FSSAI & Ingredient Intelligence**: Multi-symbology scanning (`@zxing/browser` + native `BarcodeDetector`) with unsafe external QR link blocking, GS1 Mod-10 check-digit verification, preliminary 14-digit FSSAI structural parsing linking to FoSCoS, Ingredient & Additive education, and Transparent Quality Indicators.
- **About & Scientific Methodology (`/about`, `/methodology`, `/storage-guide`)**: Dedicated pages explaining visual AI limits, active vs. future alert delivery channels, GS1/FSSAI checks, 9 storage guides, and direct links to Codex Alimentarius, FSSAI, USDA FSIS, ICMR-NIN, EFSA, and WHO.
- **Smart Pantry (`/inventory`, `/calendar`)**: List & expiry calendar views, storage zone tracking (`fridge`, `crisper`, `freezer`, `pantry`, `counter`), explicit `best_before` / `expiry` / `use_by` date types, two-step Confirm/Cancel deletion, and CSV export.
- **Timezone-Aware Expiry Alerts (`/notifications`)**: Default `Asia/Kolkata` evaluation (`3_days`, `1_day`, `today`, `overdue`) with deterministic `dedupeKey` deduplication and active-session browser alerts.
- **Full Authentication & Guest Mode (`/login`, `/register`, `/forgot-password`, `/verify-email`)**: Firebase Google Sign-In and Email/Password auth targeting project `fine-dispatch-10z9n`, plus instant Local Guest mode.
- **Admin Monitoring (`/admin`)**: Server-verified RBAC for `thakorharesh62613@gmail.com` and `vaidikmakwana2009@gmail.com` with User Directory, Support Inbox, Feedback Moderation, Newsletter Export, AI Telemetry (`modelUsage` + quotas), Security Events, and System Health.

## Supported Languages
English (`en`), Hindi (`hi`), Gujarati (`gu`), Spanish (`es`), French (`fr`), and Arabic (`ar` with RTL layout).

## Local Development
```bash
npm install
npm run dev                  # Starts Express + Vite dev server on http://localhost:3000
npm run lint                 # TypeScript check (tsc --noEmit)
npx eslint firestore.rules   # Firestore security rules lint
npm run build                # Production Vite + PWA Workbox bundle -> dist/
```

See `OWNER_ACTIONS_REQUIRED.md` for Firebase Console (`fine-dispatch-10z9n`), Firestore rules deployment, and server secret setup instructions.
