export type ProductCategory = 'all' | 'jars' | 'combos' | 'coming-soon';

export interface ProductNutritionNote {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, 'all'>;
  accent: 'mango' | 'apple' | 'lime' | 'tangerine';
  badge?: string;
  tagline: string;
  description: string;
  netWeight: string;
  packContents: string;
  price: number;
  comparePrice?: number;
  image: string;
  imageAlt: string;
  ingredients: string;
  allergenInfo: string;
  shelfLife: string;
  storage: string;
  initialStock: number;
  vegMark: true;
  personalizableJar: boolean;
  isComingSoon?: boolean;
  nutritionStatus: string;
  highlights: string[];
  nutritionPreview: ProductNutritionNote[];
}

export interface CartItem {
  productId: string;
  qty: number;
  jarLabel?: string; // Optional "this jar belongs to ___" personalization
}

export type PaymentMethod = 'razorpay_upi' | 'razorpay_card' | 'razorpay_netbanking' | 'cod';
export type PaymentStatus = 'PENDING' | 'PAID_VERIFIED' | 'FAILED' | 'COD_PENDING' | 'REFUNDED';
export type OrderStatus =
  | 'AWAITING_PAYMENT'
  | 'PAYMENT_FAILED'
  | 'CONFIRMED'
  | 'PACKING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export interface PackingChecklist {
  lidSealed: boolean;
  vegMarkChecked: boolean;
  batchDateStamped: boolean;
  protectiveWrap: boolean;
  invoiceIncluded: boolean;
}

export interface ShippingInfo {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  landmark?: string;
  city: string;
  state: string;
  pinCode: string;
  notes?: string;
}

export interface OrderTimelineEvent {
  status: string;
  timestamp: string;
  detail: string;
}

export interface Order {
  id: string;
  createdAt: string;
  updatedAt: string;
  items: Array<{
    productId: string;
    sku: string;
    name: string;
    netWeight: string;
    unitPrice: number;
    qty: number;
    jarLabel?: string;
  }>;
  shipping: ShippingInfo;
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  codFee: number;
  total: number;

  // Verification flags requested by owner
  userVerified: boolean;
  userVerifiedAt?: string;
  verificationMethod: 'EMAIL_PHONE_OTP_DEMO';

  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentRef?: string;
  paymentSignatureVerified: boolean;
  paymentVerifiedAt?: string;

  // Consent audit record (DPDP Act 2023)
  consent: {
    termsAndPrivacyAccepted: boolean;
    marketingOptIn: boolean;
    consentedAt: string;
    policyVersion: string;
  };

  // Fulfillment
  orderStatus: OrderStatus;
  packingChecklist: PackingChecklist;
  courierName?: string;
  awbNumber?: string;
  timeline: OrderTimelineEvent[];
}

export interface CookiePreferences {
  essential: true; // Always true
  preferences: boolean;
  analytics: boolean; // Future-ready toggle (currently no scripts exist)
  savedAt: string;
}
