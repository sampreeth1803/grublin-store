import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { CustomCheckbox, NumberPop, SuccessCheck } from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { INDIAN_STATES } from '../data/products';
import { generateOrderId } from '../services/orderService';
import {
  checkPinServiceability,
  generateDemoOtp,
  verifySandboxPayment,
} from '../services/paymentService';
import { Order, PaymentMethod } from '../types/store';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    products,
    cartSubtotal,
    discountAmount,
    couponCode,
    addOrder,
    clearCart,
    pushToast,
    triggerConfetti,
  } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Minimal contact info + OTP user verification
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [userVerified, setUserVerified] = useState(false);
  const [userVerifiedAt, setUserVerifiedAt] = useState<string | undefined>();
  const [otpError, setOtpError] = useState('');

  // Step 2: Delivery address
  const [addressLine1, setAddressLine1] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [stateName, setStateName] = useState('Karnataka');
  const [pinCode, setPinCode] = useState('');
  const [notes, setNotes] = useState('');
  const [step2Error, setStep2Error] = useState('');

  // Step 3: Consent & Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay_upi');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [consentError, setConsentError] = useState(false);

  // Hosted Payment Gateway Verification Modal state
  const [gatewayModalOpen, setGatewayModalOpen] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [failedMessage, setFailedMessage] = useState('');

  const netSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const shippingFee =
    netSubtotal >= BUSINESS_INFO.freeShippingThreshold || netSubtotal === 0
      ? 0
      : BUSINESS_INFO.standardShippingFee;
  const codFee = paymentMethod === 'cod' ? BUSINESS_INFO.codFee : 0;
  const total = netSubtotal + shippingFee + codFee;

  const pinStatus = pinCode.length === 6 ? checkPinServiceability(pinCode) : null;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center', maxWidth: 560 }}>
        <h1 className="font-display" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>
          Your bag is empty
        </h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
          Add a Mango Jar, Apple Jar, or Duo Combo before heading to checkout.
        </p>
        <Link to="/shop" className="btn btn-lime">
          Browse Snacks
        </Link>
      </div>
    );
  }

  const handleSendOtp = () => {
    setOtpError('');
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !/^[6-9][0-9]{9}$/.test(phone.trim())) {
      setOtpError('Please enter your name, a valid email, and a 10-digit Indian mobile number.');
      return;
    }
    const code = generateDemoOtp();
    setOtpSent(code);
    setOtpInput('');
    pushToast(`Sandbox OTP generated: ${code} (simulated SMS/Email)`, 'mango', 6000);
  };

  const handleVerifyOtp = () => {
    setOtpError('');
    if (!otpSent || otpInput.trim() !== otpSent) {
      setOtpError('Incorrect OTP. Please enter the 6-digit sandbox code shown above.');
      return;
    }
    const now = new Date().toISOString();
    setUserVerified(true);
    setUserVerifiedAt(now);
    pushToast('Contact verified! Proceed to delivery address.', 'lime');
    window.setTimeout(() => setStep(2), 450);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    setStep2Error('');
    if (!addressLine1.trim() || !city.trim() || !pinStatus?.serviceable) {
      setStep2Error('Please complete your street address, city, and a valid 6-digit Indian PIN code.');
      return;
    }
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalizeOrder = async (outcome: 'success' | 'pending' | 'failed') => {
    setVerifying(true);
    setFailedMessage('');
    const result = await verifySandboxPayment(paymentMethod, outcome);
    setVerifying(false);

    if (result.paymentStatus === 'FAILED') {
      setFailedMessage(result.message);
      const failedOrder: Order = buildOrderObject(result.paymentStatus, result.paymentRef, false, 'PAYMENT_FAILED', result.message);
      addOrder(failedOrder);
      pushToast('Payment verification failed — order held safely.', 'berry');
      return;
    }

    const orderStatus = result.paymentStatus === 'PENDING' ? 'AWAITING_PAYMENT' : 'CONFIRMED';
    const order = buildOrderObject(
      result.paymentStatus,
      result.paymentRef,
      result.signatureVerified,
      orderStatus,
      result.message,
    );
    addOrder(order);
    clearCart();
    setGatewayModalOpen(false);
    if (orderStatus === 'CONFIRMED') {
      triggerConfetti();
    }
    navigate(`/order-confirmation/${order.id}`);
  };

  const buildOrderObject = (
    paymentStatus: Order['paymentStatus'],
    paymentRef: string,
    signatureVerified: boolean,
    orderStatus: Order['orderStatus'],
    detailMsg: string,
  ): Order => {
    const now = new Date().toISOString();
    return {
      id: generateOrderId(),
      createdAt: now,
      updatedAt: now,
      items: cart.map((item) => {
        const p = products.find((x) => x.id === item.productId)!;
        return {
          productId: p.id,
          sku: p.sku,
          name: p.name,
          netWeight: p.netWeight,
          unitPrice: p.price,
          qty: item.qty,
          jarLabel: item.jarLabel,
        };
      }),
      shipping: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        addressLine1: addressLine1.trim(),
        landmark: landmark.trim() || undefined,
        city: city.trim(),
        state: stateName,
        pinCode: pinCode.trim(),
        notes: notes.trim() || undefined,
      },
      subtotal: cartSubtotal,
      discount: discountAmount,
      couponCode: couponCode || undefined,
      shippingFee,
      codFee,
      total,
      userVerified,
      userVerifiedAt,
      verificationMethod: 'EMAIL_PHONE_OTP_DEMO',
      paymentMethod,
      paymentStatus,
      paymentRef,
      paymentSignatureVerified: signatureVerified,
      paymentVerifiedAt: signatureVerified ? now : undefined,
      consent: {
        termsAndPrivacyAccepted: termsAccepted,
        marketingOptIn,
        consentedAt: now,
        policyVersion: BUSINESS_INFO.policyLastUpdated,
      },
      orderStatus,
      packingChecklist: {
        lidSealed: false,
        vegMarkChecked: false,
        batchDateStamped: false,
        protectiveWrap: false,
        invoiceIncluded: false,
      },
      timeline: [
        { status: 'Order Placed', timestamp: now, detail: 'Checkout submitted by customer.' },
        { status: 'User Verified', timestamp: userVerifiedAt ?? now, detail: 'Phone/email OTP verification confirmed (sandbox).' },
        { status: `Payment: ${paymentStatus.replace(/_/g, ' ')}`, timestamp: now, detail: detailMsg },
      ],
    };
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      setConsentError(true);
      window.setTimeout(() => setConsentError(false), 650);
      pushToast('Please accept the Terms, Privacy & Refund policies to continue.', 'berry');
      return;
    }
    if (paymentMethod === 'cod') {
      void finalizeOrder('success');
    } else {
      setFailedMessage('');
      setGatewayModalOpen(true);
    }
  };

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <Link to="/shop" className="learn-more-link" style={{ marginBottom: '0.75rem', display: 'inline-flex' }}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Shop</span>
        </Link>
        <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)' }}>
          Secure Guest Checkout
        </h1>
        <p style={{ margin: '0.35rem 0 0', color: 'var(--ink-soft)' }}>
          We collect only the details needed to verify your order and ship your jars.
        </p>
      </div>

      {/* Stepper Indicator */}
      <div
        role="list"
        aria-label="Checkout steps"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.85rem' }}
      >
        {[
          { num: 1 as const, label: '1. Verify Contact' },
          { num: 2 as const, label: '2. Delivery Address' },
          { num: 3 as const, label: '3. Consent & Pay' },
        ].map((s) => {
          const active = step === s.num;
          const done = step > s.num || (s.num === 1 && userVerified);
          return (
            <button
              key={s.num}
              type="button"
              role="listitem"
              disabled={s.num > 1 && !userVerified}
              onClick={() => setStep(s.num)}
              className={`btn btn-sm ${active ? 'btn-primary' : done ? 'btn-lime' : 'btn-soft'}`}
            >
              {done && !active && <CheckCircle2 size={15} aria-hidden="true" />}
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="checkout-layout">
        {/* Left Main Steps */}
        <div>
          {/* STEP 1 */}
          {step === 1 && (
            <section className="panel" aria-labelledby="chk-step-1-title">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                <ShieldCheck size={22} color="var(--lime-text)" aria-hidden="true" />
                <h2 id="chk-step-1-title" className="font-display" style={{ fontSize: '1.5rem' }}>
                  Step 1: Contact &amp; User Verification
                </h2>
              </div>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                We verify your mobile/email before taking payment so the owner knows every order is from a real buyer. (Demo mode: no real SMS is sent.)
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.15rem' }}>
                <div className="field-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="chk-name" className="field-label">Full Name *</label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="field-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    disabled={userVerified}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="chk-email" className="field-label">Email Address *</label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="field-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    disabled={userVerified}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="chk-phone" className="field-label">10-Digit Mobile (India) *</label>
                  <input
                    id="chk-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    autoComplete="tel-national"
                    className="field-input num"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    disabled={userVerified}
                  />
                </div>
              </div>

              {userVerified ? (
                <div className="panel-soft" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', background: 'var(--ok-bg)', borderColor: 'rgba(63,99,12,0.22)' }}>
                  <SuccessCheck size={44} />
                  <div style={{ flex: 1 }}>
                    <strong style={{ color: 'var(--ok-ink)', display: 'block' }}>Contact Verified</strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--ok-ink)' }}>
                      Ready to ship updates to {email} / +91 {phone}.
                    </span>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setStep(2)}>
                    Continue to Address <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <>
                  {!otpSent ? (
                    <button type="button" className="btn btn-lime" onClick={handleSendOtp}>
                      <span>Send Verification OTP (Sandbox)</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  ) : (
                    <div className="panel-soft" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                        <span className="pill pill-mango" style={{ marginRight: 6 }}>Sandbox Hint</span>
                        Enter simulated OTP <strong className="num" style={{ fontSize: '1rem', color: 'var(--ink)' }}>{otpSent}</strong> below to verify your contact.
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          aria-label="Enter 6-digit verification OTP"
                          placeholder="6-digit OTP"
                          value={otpInput}
                          onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className={`field-input num ${otpError ? 'is-shaking' : ''}`}
                          style={{ maxWidth: 200, fontSize: '1.15rem', letterSpacing: '0.2em' }}
                        />
                        <button type="button" className="btn btn-primary" onClick={handleVerifyOtp}>
                          Verify OTP
                        </button>
                        <button type="button" className="btn btn-soft btn-sm" onClick={handleSendOtp}>
                          Resend
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {otpError && (
                <p className="field-error" role="alert" style={{ marginTop: '0.75rem' }}>
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{otpError}</span>
                </p>
              )}
            </section>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleStep2Next} className="panel" aria-labelledby="chk-step-2-title">
              <h2 id="chk-step-2-title" className="font-display" style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>
                Step 2: Delivery Address
              </h2>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                Used solely for courier delivery and GST invoice generation.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div className="field-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="chk-addr" className="field-label">House / Flat No., Building, Street *</label>
                  <input
                    id="chk-addr"
                    type="text"
                    required
                    autoComplete="street-address"
                    className="field-input"
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="Flat 402, Green Park Residency, 100 Feet Road"
                  />
                </div>
                <div className="field-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="chk-landmark" className="field-label">Landmark (Optional)</label>
                  <input
                    id="chk-landmark"
                    type="text"
                    className="field-input"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Near Metro Station / Bakery"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="chk-city" className="field-label">City *</label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    className="field-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="chk-state" className="field-label">State *</label>
                  <select
                    id="chk-state"
                    className="field-select"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    required
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label htmlFor="chk-pin" className="field-label">6-Digit PIN Code *</label>
                  <input
                    id="chk-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    autoComplete="postal-code"
                    className="field-input num"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="560038"
                  />
                  {pinStatus && (
                    <span
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: pinStatus.serviceable ? 'var(--lime-text)' : 'var(--berry-text)',
                      }}
                    >
                      {pinStatus.eta}
                    </span>
                  )}
                </div>
                <div className="field-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="chk-notes" className="field-label">Delivery or Packing Note (Optional)</label>
                  <textarea
                    id="chk-notes"
                    rows={2}
                    className="field-textarea"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Leave at security gate if unavailable"
                  />
                </div>
              </div>

              {step2Error && (
                <p className="field-error" role="alert" style={{ marginTop: '0.85rem' }}>
                  <AlertCircle size={15} />
                  <span>{step2Error}</span>
                </p>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-soft" onClick={() => setStep(1)}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="submit" className="btn btn-primary">
                  <span>Continue to Consent &amp; Payment</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={handlePaySubmit} className="panel" aria-labelledby="chk-step-3-title">
              <h2 id="chk-step-3-title" className="font-display" style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>
                Step 3: Consent &amp; Payment Verification
              </h2>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                Raw card numbers are <strong>never</strong> collected on this website. Online payments go through a PCI-DSS hosted checkout (simulated here for safe testing).
              </p>

              <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.5rem' }}>
                <legend className="field-label" style={{ marginBottom: '0.65rem' }}>
                  Choose payment method
                </legend>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.65rem' }}>
                  {[
                    { id: 'razorpay_upi' as const, label: 'UPI (GPay / PhonePe)', icon: <Smartphone size={18} /> },
                    { id: 'razorpay_card' as const, label: 'Card (Hosted Gateway)', icon: <CreditCard size={18} /> },
                    { id: 'razorpay_netbanking' as const, label: 'NetBanking', icon: <Building2 size={18} /> },
                    { id: 'cod' as const, label: `Cash on Delivery (+₹${BUSINESS_INFO.codFee})`, icon: <Banknote size={18} /> },
                  ].map((pm) => {
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        aria-pressed={active}
                        className={`btn ${active ? 'btn-primary' : 'btn-outline'}`}
                        style={{ justifyContent: 'flex-start', paddingInline: '1rem' }}
                      >
                        {pm.icon}
                        <span style={{ fontSize: '0.9rem' }}>{pm.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Explicit Unchecked Form Consent (DPDP Act 2023) */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  padding: '1.1rem',
                  borderRadius: 18,
                  background: 'var(--surface)',
                  marginBottom: '1.5rem',
                }}
              >
                <CustomCheckbox
                  id="chk-consent-terms"
                  checked={termsAccepted}
                  onChange={setTermsAccepted}
                  error={consentError}
                  required
                >
                  <strong>Required:</strong> I agree to Grublin’s{' '}
                  <Link to="/terms" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700 }}>
                    Terms &amp; Conditions
                  </Link>
                  ,{' '}
                  <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700 }}>
                    Privacy Policy
                  </Link>{' '}
                  (for order processing &amp; delivery), and{' '}
                  <Link to="/refund-policy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', fontWeight: 700 }}>
                    Refund Policy
                  </Link>
                  .
                </CustomCheckbox>

                <CustomCheckbox id="chk-consent-marketing" checked={marketingOptIn} onChange={setMarketingOptIn}>
                  <strong>Optional:</strong> Email me occasionally about new freeze-dried veggie drops (unsubscribe anytime; never shared with third parties).
                </CustomCheckbox>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button type="button" className="btn btn-soft" onClick={() => setStep(2)}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="submit" disabled={verifying} className="btn btn-lime" style={{ flex: '1 1 220px' }}>
                  {verifying ? <Loader2 size={18} /> : <Lock size={17} aria-hidden="true" />}
                  <span>
                    {paymentMethod === 'cod'
                      ? `Place COD Order — ₹${total}`
                      : `Verify & Pay — ₹${total}`}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="panel" style={{ position: 'sticky', top: 96 }} aria-label="Order summary">
          <h2 className="font-display" style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
            Order Summary
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
            {cart.map((item) => {
              const p = products.find((x) => x.id === item.productId);
              if (!p) return null;
              return (
                <div key={item.productId} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    style={{ width: 52, height: 52, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{p.shortName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      Qty <span className="num">{item.qty}</span>
                      {item.jarLabel ? ` · “${item.jarLabel}”` : ''}
                    </div>
                  </div>
                  <span className="num" style={{ fontWeight: 700 }}>₹{p.price * item.qty}</span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
              paddingBlock: '0.9rem',
              borderTop: '1px solid var(--line)',
              borderBottom: '1px solid var(--line)',
              fontSize: '0.92rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-soft)' }}>Subtotal</span>
              <span className="num">₹{cartSubtotal}</span>
            </div>
            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--lime-text)', fontWeight: 700 }}>
                <span>Discount ({couponCode})</span>
                <span className="num">−₹{discountAmount}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-soft)' }}>Shipping</span>
              <span className="num">{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
            </div>
            {codFee > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--ink-soft)' }}>COD Handling Fee</span>
                <span className="num">₹{codFee}</span>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '1rem' }}>
            <div>
              <span className="font-display" style={{ fontSize: '1.2rem' }}>Total</span>
              <span style={{ display: 'block', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Inclusive of taxes</span>
            </div>
            <NumberPop value={`₹${total}`} style={{ fontSize: '1.75rem', fontWeight: 700 }} />
          </div>
        </aside>
      </div>

      {/* Hosted Payment Gateway Sandbox Verification Modal */}
      {gatewayModalOpen && (
        <div
          className="drawer-backdrop is-open"
          role="dialog"
          aria-modal="true"
          aria-label="Hosted payment gateway sandbox"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 150 }}
        >
          <div className="panel" style={{ width: '100%', maxWidth: 460, boxShadow: 'var(--shadow-lg)' }}>
            <span className="pill pill-mango" style={{ marginBottom: '0.75rem' }}>
              Sandbox Payment Gateway (Simulated)
            </span>
            <h2 className="font-display" style={{ fontSize: '1.45rem', marginBottom: '0.45rem' }}>
              Simulate Payment Verification
            </h2>
            <p style={{ margin: '0 0 1.15rem', fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
              In production, Razorpay / Cashfree handles the actual payment and posts a signed webhook to your backend. Choose a test outcome for <strong className="num">₹{total}</strong>:
            </p>

            {failedMessage && (
              <div
                className="is-shaking"
                role="alert"
                style={{
                  background: 'var(--err-bg)',
                  color: 'var(--err-ink)',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 12,
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                }}
              >
                {failedMessage}
              </div>
            )}

            {verifying ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <Loader2 size={32} color="var(--lime-text)" style={{ marginBottom: 10 }} />
                <p style={{ margin: 0, fontWeight: 700 }}>Checking payment signature on server (simulated)...</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <button type="button" className="btn btn-lime" onClick={() => void finalizeOrder('success')}>
                  <CheckCircle2 size={17} /> Simulate Paid &amp; Verified
                </button>
                <button type="button" className="btn btn-soft" onClick={() => void finalizeOrder('pending')}>
                  Simulate Pending UPI Confirmation
                </button>
                <button type="button" className="btn btn-danger" onClick={() => void finalizeOrder('failed')}>
                  Simulate Payment Failed
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: 4 }}
                  onClick={() => setGatewayModalOpen(false)}
                >
                  Cancel &amp; Go Back
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
