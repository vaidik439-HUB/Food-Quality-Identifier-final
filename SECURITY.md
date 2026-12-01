# Security Architecture & Verification

## 1. Zero-Trust Server Verification (`shared/firebaseAuthVerifier.ts`)
- All AI endpoints (`/api/analyze`, `/api/recalibrate`, `/api/recipes`, `/api/assistant`, `/api/chat`, `/api/safety-search`, `/api/tts`, `/api/transcribe`, `/api/barcode-vision`), notification/push endpoints (`/api/reminders/evaluate`, `/api/push/subscribe`, `/api/push/unsubscribe`), and `/api/admin/*` require `Authorization: Bearer <Firebase ID Token>`.
- Verifies RS256 signatures against Google's JWK endpoint using Web Crypto API (`RSASSA-PKCS1-v1_5` + SHA-256), validating `aud`, `iss` (project `fine-dispatch-10z9n`), `exp`, `iat`, `sub`, and `email_verified === true`.
- Unverified Email/Password users receive HTTP `403` (`EMAIL_NOT_VERIFIED`) on protected cloud endpoints and are guided to `/verify-email` on the frontend.

## 2. Role-Based Access Control (RBAC)
- Backend admin enforcement verifies `email_verified === true` AND either custom claim `admin === true` / `role === 'admin'` OR verified admin email allowlist (`thakorharesh62613@gmail.com` / `vaidikmakwana2009@gmail.com`, unless overridden via `ADMIN_EMAIL`).
- Non-admin users hitting `/api/admin/*` receive HTTP `403` and record a `NON_ADMIN_REJECTED` entry in `recentSecurityEvents`.
- `firestore.rules` enforces default-deny globally, verified-email ownership checks (`ownerId == request.auth.uid`) across `/users/{uid}` and subcollections (`pantryItems`, `chatMessages`, `directMessages`, `settings`, `notifications`, `pushSubscriptions`, `scanHistory`), prevents privilege escalation on user profile fields, and enforces `isAdmin()` for admin reads.

## 3. Input Validation, Key Hygiene & Prompt-Injection Defense
- `isConfiguredGeminiKey` rejects placeholder/empty values (`MY_GEMINI_API_KEY`, `YOUR_API_KEY`, `<...>`, `test`) so unconfigured servers report `aiConfigured: false` cleanly rather than failing with cryptic SDK errors.
- Strict 8 MB JSON body ceiling (`413`), magic-byte signature validation (JPEG, PNG, WebP, GIF) blocking spoofed SVG/HTML/script uploads (`400`).
- Cross-user `uid` / `userId` / `ownerId` / `targetUid` spoofing blocked with `403`.
- HMAC-SHA256 CSRF double-submit cookies + Same-Origin `Origin` checks on mutating `POST` requests.
- Strict `isSafeHttpUrl` validation (`http:` / `https:` only) on external barcode catalog `imageUrl`, `sourceUrl`, and regulatory links (`shared/backendCore.ts`, `src/services/openFoodFacts.ts`), plus external QR phishing protection (`inspectScannedBarcodePayload` in `src/utils/barcodeDecoder.ts`).
- `sanitizePlainText`, `sanitizeMultilineText`, and `<untrusted_*>` delimiters guard AI prompts; `scrubSecretsFromText` strips accidental key/token fragments from server error logs.

## 4. Rate Limits, Quotas & Telemetry
- Dual Per-IP and Per-User sliding/fixed windows plus Daily AI/Vision caps stored in Cloudflare KV (`RATE_LIMIT_KV`, with Express in-memory parity).
- Live counters (`aiRequests`, `visionRequests`, `textRequests`, `quotaExhaustedCount`, `rateLimitBlockedCount`, `authFailureCount`, `uploadRejectedCount`, `avgLatencyMs`, `modelUsage: { primary, liteFallback }`) and masked security events exposed strictly via `/api/admin/metrics`, `/api/admin/overview`, `/api/admin/telemetry`, and `/api/admin/security-events`.

## 5. Dependency Audit Status
- `npm audit --omit=dev` returned `ENOLOCK` (no `package-lock.json` present in the workspace). Generate `package-lock.json` cleanly via `npm i --package-lock-only` in CI before running production dependency audits.
