<div align="center">
  <img src="./public/images/grublin-logo.png" alt="Grublin logo" width="92" />

  <h1>grublin — Freeze-Dried Fruit Snacks</h1>

  <p>
    <strong>Real fruit, now with a serious crunch.</strong><br />
    Small-batch freeze-dried mango &amp; apple jars from Bengaluru — built as a fast, privacy-first D2C eCommerce storefront.
  </p>

  <p>
    <a href="https://sampreeth1803.github.io/grublin-store/">
      <img src="https://img.shields.io/badge/Live_Store-GitHub_Pages-8CC63F?style=for-the-badge&logo=githubpages&logoColor=181611" alt="Live Store on GitHub Pages" />
    </a>
    <img src="https://img.shields.io/badge/React_18-TypeScript-181611?style=for-the-badge&logo=react&logoColor=F5A623" alt="React 18 + TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6.0-D81E68?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Trackers-Zero-275308?style=for-the-badge" alt="Zero Trackers" />
  </p>

  <p>
    <a href="https://sampreeth1803.github.io/grublin-store/"><strong>Visit Live Storefront</strong></a>
    &nbsp;·&nbsp;
    <a href="https://www.instagram.com/grublin.in/"><strong>@grublin.in</strong></a>
    &nbsp;·&nbsp;
    <a href="./docs/AWS_AMPLIFY_GUIDE.md"><strong>AWS Amplify Guide</strong></a>
    &nbsp;·&nbsp;
    <a href="./docs/LEGAL_COMPLIANCE_CHECKLIST.md"><strong>Compliance Checklist</strong></a>
  </p>

  <br />

  <img src="./public/images/hero-duo.jpg" alt="Grublin Freeze-Dried Apple and Mango Jars" width="760" />
</div>

---

## Why Grublin?

Grublin started on Instagram (`@grublin.in`) in Bengaluru to turn everyday fruit into light, crunchy snack jars you can actually toss in your bag. This repository powers the full D2C storefront — moving customers from slow DM orders to instant browsing, contact verification, payment verification, order tracking, and an owner fulfillment portal.

> **Sandbox Preview Notice:** The live GitHub Pages deployment currently runs in **sandbox mode** (`isSandboxMode: true` in `src/config/business.ts`). OTPs, payments, and orders are simulated locally in the browser so anyone can test the full eCommerce flow safely with zero real charges. Try coupon code **`CRUNCH10`** for 10% off in the bag drawer.

---

## Highlights & Features

### 1. Customer Storefront & Jar Lineup
- **Catalog & Product Detail Pages:** Mango & Apple Duo Jars, Freeze-Dried Mango Jar, Freeze-Dried Apple Jar, 4-Jar Stash Pack, plus an R&D preview for upcoming freeze-dried veggies.
- **Interactive `"this jar belongs to ___"` Personalizer:** Live label preview on the homepage + optional packing-slip note on product pages.
- **Slide-Over Crunch Bag:** Live free-shipping progress bar (`₹499` threshold), quantity steppers, coupon validation (`CRUNCH10`), and local wishlist (`/wishlist`).
- **Order Tracking (`/track-order`):** Privacy-protected lookup requiring both Order ID and checkout email/phone, showing live timeline updates and courier AWB details.

### 2. End-to-End Checkout & Verification (`/checkout`)
1. **Step 1 — Contact & OTP Verification:** Validates Indian 10-digit mobile numbers and email addresses with simulated 6-digit OTP verification.
2. **Step 2 — Delivery Address & PIN Check:** Live Indian PIN code serviceability check (faster Bengaluru local vs. pan-India courier estimates).
3. **Step 3 — Explicit Consent & Payment Verification:** Unchecked-by-default DPDP consent checkboxes + hosted gateway simulation (`UPI`, `Card`, `NetBanking`, `COD`) supporting `PAID_VERIFIED`, `PENDING`, and `FAILED` states without ever collecting raw card numbers on the frontend.

### 3. Owner Fulfillment Portal (`/admin`)
- **Payment & User Verification Badges:** Spot `PAID_VERIFIED`, `COD_PENDING`, and `OTP Verified` orders at a glance.
- **5-Point Pre-Ship Packing Checklist:** Lid sealed, green veg dot checked, batch/best-before stamped, protective wrap, and invoice included.
- **Dispatch Tools:** Assign Indian courier partners (Delhivery, Shiprocket, Blue Dart, DTDC, India Post, Porter), save AWB tracking numbers, print shipping labels, export CSVs, and adjust live storefront inventory.
- **Locked in Public Builds:** Reads `VITE_ADMIN_PASSCODE` from environment/GitHub Secrets so no passcode is hardcoded in the public repository.

---

## 20 High-Craft UI Transitions

All micro-interactions live in [`src/styles/transitions.css`](./src/styles/transitions.css) and [`src/components/Transitions.tsx`](./src/components/Transitions.tsx), using GPU-composited properties (`transform`, `opacity`) and honoring `prefers-reduced-motion: reduce`.

<details>
<summary><strong>View all 20 built-in transitions</strong></summary>

| # | Transition | Where Used |
|---|---|---|
| 1 | **3D Tilt** (`TiltCard`) | Hero jar stage, product cards, live label preview, story flat-lay |
| 2 | **Number Pop In** (`NumberPop`) | Bag & wishlist badges, steppers, live prices, admin KPIs |
| 3 | **Text State Swaps** (`TextStateSwap`) | `"Add to Bag"` ↔ `"Added!"`, `"Copy ID"` ↔ `"Copied!"` |
| 4 | **Confetti Burst** (`ConfettiBurst`) | Free-shipping unlock & verified order confirmation |
| 5 | **GUI Plus Reveal** (`PlusReveal`) | Jar anatomy steps, product details, FAQ accordions |
| 6 | **Icon Swap** (`IconSwap`) | Menu↔Close, Plus↔Check, Copy↔Check, Eye↔EyeOff |
| 7 | **Success Check** (`SuccessCheck`) | Animated SVG check on OTP verify, order confirm & contact submit |
| 8 | **Avatar Group Hover** (`AvatarGroupHover`) | Hero flavour badge cluster |
| 9 | **Card Stack Hover** (`CardStackHover`) | Interactive fanned jar showcase on Home |
| 10 | **Error State Shake** (`.is-shaking`) | Invalid coupon, wrong OTP, missing consent, wrong passcode |
| 11 | **Input Clear with Dissolve** (`DissolveInput`) | Shop search, jar label input, coupon, order lookup, admin search |
| 12 | **Skeleton Loader & Reveal** (`.skeleton`) | Shop filter/sort transitions and order tracking lookup |
| 13 | **Text Reveal** (`TextReveal`) | Hero & section headings via `IntersectionObserver` |
| 14 | **Shimmer Text** (`.shimmer-text`) | Hero headline accent (`serious crunch.`) |
| 15 | **Organic Shimmer** (`.organic-shimmer`) | Flowing multi-hue hero backdrop |
| 16 | **Dropdown Menu Morph** (`MorphDropdown`) | Shop sort selector |
| 17 | **Toast Open / Close** (`ToastRegion`) | Action feedback with timed progress bar & dismiss |
| 18 | **Like Button** (`LikeButton`) | Wishlist heart bounce + ring burst |
| 19 | **Learn More Hover** (`.learn-more-link`) | Underline sweep + arrow nudge on secondary CTAs |
| 20 | **Checkbox Check** (`CustomCheckbox`) | Animated stroke-draw checkboxes for consent & packing lists |

</details>

---

## Privacy, Accessibility & Indian Legal Readiness

- **Dedicated Policy Pages:** `/privacy-policy` (DPDP Act, 2023), `/terms` (Bengaluru jurisdiction), `/cookies` (Cookie & Local Storage Policy + Preference Manager), `/refund-policy` (packaged food rules), `/shipping-policy`, and `/contact` (Business Details & Grievance Officer).
- **Zero External Tracking:** No Google Analytics, no Meta Pixel, no third-party iframes, and **self-hosted `@fontsource` fonts** (zero IP leakage to external font CDNs).
- **Honest Storefront:** Zero fake reviews, zero fake countdowns, and live inventory-driven stock status.
- **Accessible by Design:** Skip link, semantic landmarks, `alt` text on all imagery, keyboard-navigable controls, Escape-to-close drawers/dropdowns, and WCAG 2.1 AA+ contrast ratios.

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/sampreeth1803/grublin-store.git
cd grublin-store

# 2. Install dependencies
npm install

# 3. Optional: enable local /admin passcode for testing
cp .env.example .env.local
# Edit .env.local and set VITE_ADMIN_PASSCODE=your_test_passcode

# 4. Start dev server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Deployment

- **GitHub Pages (Live Now):** Automatically built & deployed from `main` via [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml). To unlock `/admin` on your live Pages build, add `ADMIN_PASSCODE` under **Settings → Secrets and variables → Actions**.
- **AWS Amplify (Production Path):** Pre-configured with [`amplify.yml`](./amplify.yml) (security headers + strict CSP) and [`public/_redirects`](./public/_redirects). Follow [`docs/AWS_AMPLIFY_GUIDE.md`](./docs/AWS_AMPLIFY_GUIDE.md) to deploy and connect Razorpay, Cognito, DynamoDB, SES, and Shiprocket.

---

## Project Structure

```text
grublin-store/
├── .github/workflows/deploy-pages.yml  # GitHub Pages CI/CD workflow
├── docs/
│   ├── AWS_AMPLIFY_GUIDE.md            # AWS Amplify + live backend guide
│   ├── LEGAL_COMPLIANCE_CHECKLIST.md   # FSSAI, Legal Metrology, DPDP & IP checklist
│   └── UI_TRANSITIONS.md               # Reusable 20-transition reference
├── public/images/                      # Self-hosted product & logo imagery
├── src/
│   ├── components/                     # Header, Footer, CartDrawer, Transitions, CookieBanner
│   ├── config/business.ts              # Single source of truth for owner & legal details
│   ├── context/StoreContext.tsx        # Cart, wishlist, orders, inventory, toasts, cookies
│   ├── data/products.ts                # Catalog, Indian states, couriers, FAQs
│   ├── pages/                          # Home, Shop, PDP, Checkout, Admin, Legal, Contact
│   ├── services/                       # Order & sandbox payment verification services
│   └── styles/                         # Design tokens, 20 transitions, global layout CSS
├── amplify.yml                         # AWS Amplify build & security headers
└── vite.config.ts
```

---

<div align="center">
  <sub>Built in Bengaluru · <a href="https://sampreeth1803.github.io/grublin-store/">sampreeth1803.github.io/grublin-store</a></sub>
</div>
