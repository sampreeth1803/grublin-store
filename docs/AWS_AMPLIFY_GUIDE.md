# Publishing Grublin to AWS Amplify — Step-by-Step Guide

Your project already includes `amplify.yml` (with build instructions + security headers) and `public/_redirects`.

## Phase 1 — Launch the Storefront on AWS Amplify (Static Hosting)

1. **Fill in your real business details first**
   - Edit `src/config/business.ts` and replace every `[OWNER: ...]` placeholder (legal entity name, Bengaluru address, FSSAI number, GSTIN, support email/phone, Grievance Officer).
   - Confirm product weights, Best Before, ingredients, and lab-tested nutrition panels in `src/data/products.ts`.

2. **Test the production build locally**
   ```powershell
   npm run build
   npm run preview
   ```
   Confirm `dist/` builds cleanly with zero errors.

3. **Push the project to GitHub (recommended)**
   - Create a new private repository on GitHub (e.g., `grublin-storefront`).
   - Run from `d:\Grublin`:
     ```powershell
     git init
     git add .
     git commit -m "Initial Grublin storefront"
     git branch -M main
     git remote add origin https://github.com/<your-username>/grublin-storefront.git
     git push -u origin main
     ```
   - *(Tip: Add `node_modules` and `dist` to `.gitignore` before committing.)*

4. **Connect GitHub to AWS Amplify**
   - Log in to the **AWS Management Console** → search for **AWS Amplify**.
   - Click **Create new app** (or **Host web app**) → choose **GitHub** → authorize AWS Amplify → pick `grublin-storefront` and branch `main`.
   - Amplify automatically detects `amplify.yml`! Double-check:
     - **Build command:** `npm run build`
     - **Output directory:** `dist`
     - **Region:** Pick **ap-south-1 (Mumbai)** for the lowest latency across India / Bengaluru.
   - Click **Save and deploy**. In ~2–3 minutes you will receive a live HTTPS URL (`https://main.<app-id>.amplifyapp.com`).

5. **Configure SPA Rewrite Rule (CRITICAL for React Router!)**
   Without this, refreshing `/shop`, `/privacy-policy`, or `/admin` will return a 404 error.
   - In AWS Amplify Console → **Hosting** → **Rewrites and redirects** → **Manage redirects** → **Add rule**:
     - **Source address:**
       `</^[^.]+$|\.(?!(css|gif|ico|jpg|jpeg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>`
     - **Target address:** `/index.html`
     - **Type:** `200 (Rewrite)`
   - Click **Save**.

6. **Attach your custom domain (e.g., `grublin.in`)**
   - In Amplify Console → **Hosting** → **Custom domains** → **Add domain**.
   - Enter `grublin.in` (Amplify automatically provisions a free AWS ACM SSL certificate and configures `www.grublin.in` redirect).
   - Add the CNAME/DNS validation records shown by Amplify into your domain registrar (GoDaddy / Namecheap / Cloudflare / Route 53).

7. **Security Headers Verification**
   - `amplify.yml` already sets `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and a strict `Content-Security-Policy` (`self`-only scripts/fonts!).
   - When you later add Razorpay Checkout, update `script-src` and `connect-src` in `amplify.yml` to allow `https://checkout.razorpay.com` and your backend API URL.

## Phase 2 — Going Live with Real Orders, OTP & Payments

Right now, `src/config/business.ts` sets `isSandboxMode: true`, which simulates OTP verification, payments, and order storage in `localStorage`. **Do not advertise real orders until these backend pieces are connected:**

1. **AWS Amplify Gen 2 Backend (`@aws-amplify/backend`)**:
   - **Amazon Cognito**: Replace the demo PIN in `AdminDashboardPage.tsx` with real Cognito owner authentication.
   - **Amazon DynamoDB (AppSync / Lambda API)**: Store Orders, Products, Inventory, and Consent Audit Logs server-side.
2. **Real User OTP Verification**:
   - Call an AWS Lambda endpoint using **Amazon SES** (email OTP) and/or a **TRAI DLT-registered Indian SMS provider** (MSG91 / AWS SNS) to send & verify OTPs server-side.
3. **Real Payment Gateway (Razorpay or Cashfree — PCI-DSS Compliant)**:
   - Never collect raw card numbers on your frontend.
   - Server creates Razorpay order (`POST /api/orders/create`) → Frontend opens Razorpay Checkout modal → Server verifies HMAC-SHA256 signature (`POST /api/payments/verify`) **AND** listens to Razorpay Webhooks (`payment.captured` / `payment.failed`) as the source of truth.
   - Store `RAZORPAY_KEY_SECRET` strictly in AWS Secrets Manager / Lambda environment variables (never in `VITE_*` frontend variables!).
4. **Shipping & Notifications**:
   - Connect **Shiprocket** or **Delhivery** APIs to push verified orders, generate AWB tracking numbers, and print courier labels automatically.
   - Send confirmation receipts & owner alerts with **Amazon SES**.
5. **Switch off Sandbox Mode**:
   - Set `isSandboxMode: false` in `src/config/business.ts` and redeploy via `git push`.
