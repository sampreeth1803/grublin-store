import { PaymentMethod, PaymentStatus } from '../types/store';

/**
 * SANDBOX PAYMENT & USER VERIFICATION SERVICE
 * --------------------------------------------
 * SECURITY NOTE:
 * Never accept raw card numbers (PAN/CVV) on your frontend.
 * In production on AWS Amplify, replace these functions with calls
 * to your backend API (API Gateway + Lambda / Express):
 *   1. POST /api/otp/send      -> Send SMS/Email OTP via AWS SNS / SES / MSG91
 *   2. POST /api/otp/verify    -> Verify OTP server-side & return signed token
 *   3. POST /api/orders/create -> Create Razorpay order_id on server
 *   4. POST /api/payments/verify -> Verify HMAC-SHA256 signature with Razorpay secret
 *   5. POST /api/webhooks/razorpay -> Source of truth for asynchronous UPI payments
 */

export interface PaymentVerificationResult {
  paymentStatus: PaymentStatus;
  paymentRef: string;
  signatureVerified: boolean;
  message: string;
}

export function generateDemoOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function checkPinServiceability(pin: string): {
  serviceable: boolean;
  eta: string;
  isBengaluru: boolean;
} {
  if (!/^[1-9][0-9]{5}$/.test(pin)) {
    return { serviceable: false, eta: 'Enter a valid 6-digit Indian PIN code', isBengaluru: false };
  }
  const isBengaluru = pin.startsWith('560');
  if (isBengaluru) {
    return { serviceable: true, eta: 'Estimated 1–2 business days (Bengaluru local dispatch)', isBengaluru: true };
  }
  return { serviceable: true, eta: 'Estimated 3–6 business days via pan-India courier', isBengaluru: false };
}

export async function verifySandboxPayment(
  method: PaymentMethod,
  outcome: 'success' | 'pending' | 'failed',
): Promise<PaymentVerificationResult> {
  // Simulate server-side gateway HMAC verification latency
  await new Promise((res) => setTimeout(res, 1150));

  const randRef = `pay_SBX${Math.floor(10000000 + Math.random() * 89999999)}`;

  if (method === 'cod') {
    return {
      paymentStatus: 'COD_PENDING',
      paymentRef: `cod_SBX${Math.floor(100000 + Math.random() * 899999)}`,
      signatureVerified: true,
      message: 'Cash on Delivery confirmed. Collect payment upon doorstep handover.',
    };
  }

  if (outcome === 'success') {
    return {
      paymentStatus: 'PAID_VERIFIED',
      paymentRef: randRef,
      signatureVerified: true,
      message: 'Sandbox payment signature verified. Order confirmed for dispatch.',
    };
  }

  if (outcome === 'pending') {
    return {
      paymentStatus: 'PENDING',
      paymentRef: randRef,
      signatureVerified: false,
      message: 'Payment is still awaiting confirmation from the bank/UPI app. Owner must verify before shipping.',
    };
  }

  return {
    paymentStatus: 'FAILED',
    paymentRef: randRef,
    signatureVerified: false,
    message: 'Payment could not be verified. No order has been dispatched. You can retry payment or switch to COD.',
  };
}
