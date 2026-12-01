# Deployment Guide (Owner-Controlled Release)

## Pre-Deployment Checklist
1. Ensure all steps in `OWNER_ACTIONS_REQUIRED.md` are finished (`fine-dispatch-10z9n` Auth providers & authorized domains verified, `firestore.rules` pushed, and server secrets set).
2. Run verification locally:
   ```bash
   npx eslint firestore.rules
   npm run lint
   npm run build
   ```

## Step 1: Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules --project fine-dispatch-10z9n
```

## Step 2: Deploy Cloudflare Worker + PWA Static Assets
```bash
npx wrangler deploy
```

## Step 3: Post-Deploy Verification
1. Visit `/api/health` -> verify `status: "ok"`, `firebaseProjectId: "fine-dispatch-10z9n"`, and `aiConfigured: true`.
2. Sign in with a verified admin account (`thakorharesh62613@gmail.com` or `vaidikmakwana2009@gmail.com`) and visit `/admin` -> check **System Health**.
3. Test Android Chrome PWA installability and offline reload checks.
