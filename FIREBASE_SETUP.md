# Firebase Setup & Schema Reference

## Project Identifiers
- **Firebase Project ID**: `fine-dispatch-10z9n`
- **Firestore Database ID**: `ai-studio-bioveritasfoodin-a1d841aa-ef4b-48ee-a901-d62acfdc25f1` (configured in `firebase-applet-config.json`)
- **Registered Admin Allowlist**: `thakorharesh62613@gmail.com`, `vaidikmakwana2009@gmail.com` (plus custom claims `admin === true` / `role === 'admin'`)
- **Blueprint & Rules Files**: `firebase-blueprint.json` and `firestore.rules`

## Firestore Collections (All Verified-User Isolated)
- `/users/{uid}`: User profile metadata (`displayName`, `email`, `updatedAt`). Role elevation fields are blocked for non-admins in `firestore.rules`.
- `/users/{uid}/pantryItems/{itemId}`: Saved produce/packaged food items including `purchaseDate`, `expiryDate`, `dateType` (`expiry` | `best_before` | `use_by`), `dateConfirmed`, `quantity`, `unit`, `storageZone`, `barcode`, `brand`, `nutriScore`, `novaGroup`, `allergens`, `notes`.
- `/users/{uid}/settings/{settingId}`: Timezone (default `Asia/Kolkata`), reminder windows (`days3Before`, `day1Before`, `dayOfExpiry`, `overdueNotice`), and channel toggles (`inAppEnabled`, `pushEnabled`).
- `/users/{uid}/notifications/{notifId}`: Deduplicated expiry reminders keyed by `dedupeKey`.
- `/users/{uid}/pushSubscriptions/{subId}`: Active-session notification / endpoint registration records.
- `/users/{uid}/scanHistory/{entryId}`: Photo AI & Barcode scan log.
- `/users/{uid}/chatMessages/{msgId}` & `/users/{uid}/directMessages/{msgId}`: Assistant & support inbox history.
- `/feedback/{id}` & `/newsletterSignups/{id}`: User feedback & newsletter signups.

## Rules & Deployment Note
- `firestore.rules` validates with zero ESLint errors (`npx eslint firestore.rules`).
- Rules and indexes have not been pushed automatically to production; see `OWNER_ACTIONS_REQUIRED.md`.
