import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';

const LegalShell: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
    <article className="panel legal-prose">
      <span className="pill pill-info" style={{ marginBottom: '0.85rem' }}>
        Last updated: {BUSINESS_INFO.policyLastUpdated}
      </span>
      <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', marginBottom: '0.5rem' }}>
        {title}
      </h1>
      <p style={{ fontSize: '1.02rem', color: 'var(--ink-soft)', marginBottom: '1.25rem' }}>{subtitle}</p>

      <div
        role="note"
        style={{
          display: 'flex',
          gap: '0.6rem',
          alignItems: 'flex-start',
          background: 'var(--warn-bg)',
          color: 'var(--warn-ink)',
          padding: '0.85rem 1rem',
          borderRadius: 14,
          fontSize: '0.86rem',
          marginBottom: '1.75rem',
        }}
      >
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
        <span>
          <strong>Template Notice:</strong> This policy is drafted specifically for an Indian D2C food brand (Bengaluru) and contains bracketed <code>[OWNER: ...]</code> placeholders. It is not formal legal advice — have a qualified Indian lawyer review it and fill in your real registered details in <code>src/config/business.ts</code> before accepting live orders.
        </span>
      </div>

      {children}
    </article>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <LegalShell
    title="Privacy Policy"
    subtitle="Aligned with India’s Digital Personal Data Protection (DPDP) Act, 2023 and the IT Act, 2000 (SPDI Rules, 2011)."
  >
    <h2>1. Who We Are (Data Fiduciary)</h2>
    <p>
      <strong>Legal / Trade Name:</strong> {BUSINESS_INFO.legalEntityName} ({BUSINESS_INFO.entityType})<br />
      <strong>Registered Address:</strong> {BUSINESS_INFO.registeredAddress}<br />
      <strong>Support Email:</strong> {BUSINESS_INFO.supportEmail}<br />
      <strong>Grievance &amp; Data Protection Contact:</strong> {BUSINESS_INFO.grievanceOfficer.name} ({BUSINESS_INFO.grievanceOfficer.email})
    </p>

    <h2>2. Data Minimization — Only What We Actually Need</h2>
    <p>We collect only the minimum personal data strictly required to process, verify, ship, and support your order:</p>
    <ul>
      <li><strong>Order &amp; Delivery:</strong> Full name, email address, 10-digit phone number, shipping address, landmark (optional), city, state, PIN code, and optional jar-label personalization note.</li>
      <li><strong>Verification &amp; Payment Status:</strong> OTP verification timestamp and payment gateway transaction reference/status (e.g., paid, pending, failed). We <strong>never</strong> collect or store your raw debit/credit card number, CVV, or UPI PIN on our servers.</li>
      <li><strong>Optional Marketing:</strong> Only if you actively tick the separate, unchecked-by-default marketing box.</li>
      <li><strong>Contact Inquiries:</strong> Name, email, and message sent via our contact form.</li>
    </ul>

    <h2>3. Purpose &amp; Lawful Basis</h2>
    <p>
      We process your personal data based on your explicit consent (checked at checkout or inquiry submission) and to fulfil your purchase contract, generate tax invoices, detect fraudulent orders, comply with Indian tax/FSSAI record-keeping rules, and resolve support grievances.
    </p>

    <h2>4. Third-Party Processors &amp; Trackers</h2>
    <ul>
      <li><strong>Zero Ad Pixels / Analytics:</strong> This storefront currently loads <strong>no</strong> Google Analytics, Meta Pixel, advertising cookies, or embedded Instagram iframes.</li>
      <li><strong>Self-Hosted Fonts:</strong> Typography is bundled locally with the website, so your IP address is not sent to external font CDNs.</li>
      <li><strong>Future Live Services:</strong> When switched from sandbox to live mode, necessary order data will be shared strictly with our hosting provider (AWS), PCI-DSS payment gateway (e.g., Razorpay/Cashfree), SMS/email OTP provider, and courier partners (e.g., Delhivery/Shiprocket) solely to fulfil your order.</li>
    </ul>

    <h2>5. Data Retention &amp; Security</h2>
    <p>
      In this sandbox preview, order and cart data stays locally in your browser’s <code>localStorage</code> and can be cleared anytime. Once live on AWS, order/invoice records are retained only for as long as required under Indian accounting/tax laws (generally up to 8 years for GST/tax invoices) and securely encrypted in transit (HTTPS/TLS) and at rest.
    </p>

    <h2>6. Your Rights Under the DPDP Act, 2023</h2>
    <p>You have the right to:</p>
    <ul>
      <li>Request a summary/access to the personal data we hold about you.</li>
      <li>Request correction or updating of inaccurate data.</li>
      <li>Withdraw consent or request erasure of data no longer required by law (e.g., marketing opt-in).</li>
      <li>Raise a grievance with our Grievance Officer or escalate unresolved complaints to the Data Protection Board of India (once operationalised).</li>
      <li>Nominate another individual to exercise your rights in the event of death or incapacity.</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>
      Our storefront is intended for adults (18+) capable of entering a valid contract in India. We do not knowingly collect personal data from children under 18 without verifiable parental consent.
    </p>

    <h2>8. Grievance Officer Contact</h2>
    <p>
      Email: <strong>{BUSINESS_INFO.grievanceOfficer.email}</strong> · Phone: {BUSINESS_INFO.grievanceOfficer.phone}<br />
      Acknowledgment: {BUSINESS_INFO.grievanceOfficer.ackTimeline} · Resolution: {BUSINESS_INFO.grievanceOfficer.resolutionTimeline}.
    </p>
  </LegalShell>
);

export const TermsPage: React.FC = () => (
  <LegalShell
    title="Terms & Conditions"
    subtitle="Governing use of the Grublin website and online purchases within India."
  >
    <h2>1. Business Identity</h2>
    <p>
      This website is operated by <strong>{BUSINESS_INFO.legalEntityName}</strong>, located at {BUSINESS_INFO.registeredAddress}. FSSAI: {BUSINESS_INFO.fssaiNumber}. GSTIN: {BUSINESS_INFO.gstin}.
    </p>

    <h2>2. Product Information &amp; Pricing</h2>
    <ul>
      <li>All prices are displayed in Indian Rupees (<strong>INR ₹</strong>), inclusive of applicable taxes where stated.</li>
      <li>Product images are representative illustrations/studio photography of our jars. Please verify exact net weight, ingredients, Best Before date, and batch details on the physical jar label you receive.</li>
      <li>We reserve the right to correct obvious pricing/typographical errors and refund any affected order in full.</li>
    </ul>

    <h2>3. Orders, Verification &amp; Payment</h2>
    <p>
      An order is accepted only once (a) user contact verification completes, (b) payment verification succeeds (or COD is confirmed), and (c) inventory is available. Failed or pending payments are not dispatched until confirmed. In sandbox preview mode, no real money is collected and no physical goods are shipped.
    </p>

    <h2>4. Cancellation, Returns &amp; Refunds</h2>
    <p>
      Please review our{' '}
      <Link to="/refund-policy" style={{ color: 'var(--ink)', fontWeight: 700 }}>
        Refund &amp; Cancellation Policy
      </Link>{' '}
      for full details covering perishable/packaged food items.
    </p>

    <h2>5. Intellectual Property</h2>
    <p>
      The Grublin name, bitten-ear “g” mark, jar label artwork, copy, and product photography on this site belong to {BUSINESS_INFO.legalEntityName} and may not be reused, copied, or resold without written permission.
    </p>

    <h2>6. Limitation of Liability</h2>
    <p>
      To the extent permitted under Indian law, our total liability arising from an order is limited to the amount paid for that specific order. Customers with fruit allergies or dietary restrictions should inspect the physical label before consumption. Nothing in these terms limits your statutory rights under the Consumer Protection Act, 2019.
    </p>

    <h2>7. Governing Law &amp; Jurisdiction</h2>
    <p>
      These Terms are governed by the laws of <strong>India</strong>. Any disputes shall be subject to the exclusive jurisdiction of the competent courts in <strong>Bengaluru, Karnataka, India</strong>, subject to statutory consumer forum rights.
    </p>
  </LegalShell>
);

export const CookiePolicyPage: React.FC = () => {
  const { setCookieSettingsOpen } = useStore();
  return (
    <LegalShell
      title="Cookie & Browser Storage Policy"
      subtitle="Honest breakdown of what Grublin stores on your device — and whether cookie consent is required."
    >
      <h2>Do We Need a Cookie Consent Banner?</h2>
      <p>
        Right now, Grublin sets <strong>zero third-party tracking cookies</strong>, loads <strong>no analytics scripts</strong>, and embeds <strong>no social media iframes</strong>. Under India’s DPDP Act, 2023 (and international ePrivacy/GDPR norms), strictly necessary local storage used solely to keep your shopping bag working does not require tracking consent.
      </p>
      <p>
        However, we still show a transparent Privacy &amp; Storage preference prompt so you have full control and so the storefront is ready if you ever add optional opt-in analytics in the future.
      </p>

      <h2>What We Actually Store (Strictly Local Browser Storage)</h2>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Storage Key</th>
              <th>Type</th>
              <th>Purpose</th>
              <th>Sent to Third Parties?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="num">grublin_cart_v1</td>
              <td>Essential</td>
              <td>Remembers jars &amp; quantities in your Crunch Bag.</td>
              <td>No</td>
            </tr>
            <tr>
              <td className="num">grublin_cookie_prefs_v1</td>
              <td>Essential</td>
              <td>Remembers your privacy preference choice.</td>
              <td>No</td>
            </tr>
            <tr>
              <td className="num">grublin_wishlist_v1</td>
              <td>Preference</td>
              <td>Remembers items you tapped the heart icon on.</td>
              <td>No</td>
            </tr>
            <tr>
              <td className="num">grublin_orders_v1</td>
              <td>Sandbox Only</td>
              <td>Stores simulated test orders in this browser so you can test checkout, tracking, and the owner portal.</td>
              <td>No</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <button type="button" className="btn btn-lime" onClick={() => setCookieSettingsOpen(true)}>
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span>Open Privacy Preferences</span>
        </button>
      </div>
    </LegalShell>
  );
};

export const RefundPolicyPage: React.FC = () => (
  <LegalShell
    title="Refund, Return & Cancellation Policy"
    subtitle="Designed for packaged freeze-dried food under India’s Consumer Protection (E-Commerce) Rules, 2020."
  >
    <h2>1. Hygiene &amp; Food Safety Rule</h2>
    <p>
      Because freeze-dried fruit jars are sealed food items, we cannot accept returns or exchanges of <strong>opened, partially consumed, or customer-damaged jars</strong> once delivered, for health and hygiene reasons.
    </p>

    <h2>2. When You ARE Eligible for a Replacement or Full Refund</h2>
    <p>We gladly offer a free replacement or 100% refund if:</p>
    <ul>
      <li>Your jar arrived cracked, broken, crushed, or with an unsealed white lid/tamper seal.</li>
      <li>You received the wrong flavour or fewer jars than ordered.</li>
      <li>The product delivered is past its printed Best Before date.</li>
      <li>A prepaid payment was deducted successfully but the order failed to verify or dispatch.</li>
    </ul>

    <h2>3. How to Report an Issue (Within 48 Hours)</h2>
    <p>
      Email <strong>{BUSINESS_INFO.supportEmail}</strong> within <strong>48 hours of delivery</strong> with:
    </p>
    <ul>
      <li>Your Order ID (e.g., <code>GRB-...</code>).</li>
      <li>Clear photo(s) or a short unboxing video showing the outer box, shipping label, and affected jar(s).</li>
    </ul>

    <h2>4. Cancellation Before Dispatch</h2>
    <p>
      You may cancel an order at no charge before it is handed over to our courier partner by emailing {BUSINESS_INFO.supportEmail}. Once dispatched, cancellation is not possible.
    </p>

    <h2>5. Refund Timeline</h2>
    <p>
      Approved refunds are initiated within <strong>2 business days</strong> to your original payment method (UPI / Card / NetBanking) and typically reflect in <strong>5–7 business days</strong> depending on your bank. For COD refunds, we will request bank/UPI refund details securely after approval.
    </p>
  </LegalShell>
);

export const ShippingPolicyPage: React.FC = () => (
  <LegalShell
    title="Shipping & Delivery Policy"
    subtitle="Clear dispatch timelines and delivery expectations from Bengaluru across India."
  >
    <h2>1. Dispatch &amp; Delivery Timelines</h2>
    <ul>
      <li><strong>Dispatch origin:</strong> {BUSINESS_INFO.city}, {BUSINESS_INFO.state}, {BUSINESS_INFO.country}.</li>
      <li><strong>Order processing:</strong> {BUSINESS_INFO.estimatedDispatchDays} after payment and contact verification.</li>
      <li><strong>Bengaluru local:</strong> Estimated 1–2 business days after dispatch.</li>
      <li><strong>Rest of India:</strong> {BUSINESS_INFO.estimatedDeliveryDays} depending on courier serviceability to your PIN code.</li>
    </ul>

    <h2>2. Shipping Fees</h2>
    <ul>
      <li><strong>Orders ₹{BUSINESS_INFO.freeShippingThreshold} and above:</strong> Free standard shipping.</li>
      <li><strong>Orders below ₹{BUSINESS_INFO.freeShippingThreshold}:</strong> Flat ₹{BUSINESS_INFO.standardShippingFee} standard shipping.</li>
      <li><strong>Cash on Delivery (if selected):</strong> Optional ₹{BUSINESS_INFO.codFee} COD handling fee (clearly shown before checkout).</li>
    </ul>

    <h2>3. Tracking &amp; Failed Delivery</h2>
    <p>
      Once shipped, you can track your order using your Order ID and email/phone on our{' '}
      <Link to="/track-order" style={{ color: 'var(--ink)', fontWeight: 700 }}>
        Track Order
      </Link>{' '}
      page. Please ensure your phone number and PIN code are accurate; repeated failed delivery attempts may result in return-to-origin (RTO).
    </p>
  </LegalShell>
);
