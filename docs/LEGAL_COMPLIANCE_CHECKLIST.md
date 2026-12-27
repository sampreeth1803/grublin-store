# Grublin Legal, Privacy & Accessibility Audit (India — Bengaluru)

> **Not formal legal advice.** Have a qualified Indian lawyer / CA review these items and complete every `[OWNER: ...]` placeholder before accepting live payments.

## Implemented in Code
- [x] **Privacy Policy** (`/privacy-policy`) aligned with India's **DPDP Act, 2023** & IT Act SPDI Rules, 2011.
- [x] **Terms & Conditions** (`/terms`) with Bengaluru, Karnataka jurisdiction.
- [x] **Cookie & Browser Storage Policy** (`/cookies`) + transparent Preference Banner (no dark patterns).
- [x] **Refund, Return & Cancellation Policy** (`/refund-policy`) tailored to packaged/perishable food.
- [x] **Shipping Policy** (`/shipping-policy`) with Bengaluru & pan-India timelines and fee disclosures.
- [x] **Business Details & Grievance Officer** page (`/contact`) per Consumer Protection (E-Commerce) Rules, 2020.
- [x] **Explicit, unchecked-by-default Form Consent** on Checkout (Terms/Privacy/Refund + separate optional Marketing) and Contact form.
- [x] **Data Minimization** — only collects strictly necessary shipping/verification fields.
- [x] **Zero Analytics / Ad Trackers** — no GA4, Meta Pixel, or third-party tracking cookies.
- [x] **Zero Third-Party Embeds** — no Instagram iframe embed; safe outbound link (`rel="noopener noreferrer"`).
- [x] **Self-Hosted Fonts** (`@fontsource`) — zero external requests to Google Fonts CDN (extra privacy win!).
- [x] **Zero Raw Card Collection** — hosted gateway sandbox flow only (PCI-DSS safe pattern).
- [x] **Zero Fake Reviews / Zero Fake Scarcity / Zero Unsupported Health Claims** — live stock numbers drive inventory badges; nutrition panel honestly marked as pending lab report.
- [x] **Accessibility (WCAG 2.1 AA)** — skip link, semantic landmarks, descriptive `alt` text, `aria-label`s, keyboard-friendly forms & Escape-to-close drawers/dropdowns, verified >= 4.5:1 contrast, high-visibility focus rings, `prefers-reduced-motion` support.
- [x] **Original Image Copyright** — all 5 product photos generated specifically for Grublin using your own jar reference photo, plus your own uploaded logo. No scraped stock photos!

## Action Items Required From You Before Launching Live
1. **FSSAI Registration / License (Mandatory for packaged food in India!)**
   - Apply via FoSCoS (`foscos.fssai.gov.in`). Print your 14-digit FSSAI No. on **both** the physical jar labels and `src/config/business.ts`.
   - Ensure physical labels comply with **FSSAI Labelling & Display Regulations** (Ingredient list, Nutritional info per 100g from a NABL lab, Veg green dot, Allergen statement, Net Qty, Batch No., Date of Mfg & Best Before, Customer Care phone/email, FSSAI logo).
2. **Legal Metrology (Packaged Commodities) Rules, 2011**
   - Declare **MRP (inclusive of all taxes)**, **Unit Sale Price** (e.g., ₹/g), **Country of Origin: India**, and Manufacturer/Packer full address on jars & e-commerce listings.
   - *Important catch:* Our generated duo/bundle mockup images visually render `Net qty - 25g` on the Apple jar. **Confirm your actual Apple jar net weight** so listing text and printed labels match exactly!
3. **GST Registration & Invoicing**
   - Check GST applicability for interstate e-commerce supply of packaged food (in India, interstate e-commerce sellers often require GST registration even below normal thresholds — consult a CA!).
   - Generate proper GST tax invoices with HSN code and CGST/SGST/IGST breakdown once live.
4. **Trademark Check ("Grublin")**
   - Run a search on IP India (`tmrsearch.ipindia.gov.in`) in **Class 29** (preserved/dried fruits & vegetables), **Class 30**, and **Class 35** (online retail) to avoid trademark infringement lawsuits!
5. **Payment Gateway & Server-Side Security**
   - Complete KYC with Razorpay / Cashfree / PhonePe PG. Never put secret keys in frontend code. Always verify payment webhooks server-side.
   - Replace the demo `/admin` passcode with **Amazon Cognito**.
6. **ASCI Advertising Guidelines**
   - Keep health/nutrition claims ("0g added sugar", "no preservatives", "100% real fruit") strictly accurate and backed by your supplier/lab test reports before advertising on Instagram.
7. **Grievance Officer Details**
   - Under Consumer Protection (E-Commerce) Rules, 2020, publish a real named Grievance Officer who acknowledges complaints within 48 hours and resolves them within 30 days.
8. **DPDP Act 2023 Readiness**
   - Track official MeitY DPDP Rules enforcement timelines and keep consent logs (already captured in each order's `consent` object!).
