import { INITIAL_PRODUCTS } from '../data/products';
import { Order, OrderStatus, PackingChecklist, PaymentStatus } from '../types/store';

const ORDERS_KEY = 'grublin_orders_v1';
const INVENTORY_KEY = 'grublin_inventory_v1';

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function loadInventory(): Record<string, number> {
  const defaults: Record<string, number> = {};
  for (const p of INITIAL_PRODUCTS) {
    defaults[p.id] = p.initialStock;
  }
  try {
    const raw = localStorage.getItem(INVENTORY_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...(JSON.parse(raw) as Record<string, number>) };
  } catch {
    return defaults;
  }
}

export function saveInventory(inv: Record<string, number>): void {
  try {
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(inv));
  } catch {
    // Ignore storage errors
  }
}

export function generateOrderId(): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GRB-${datePart}-${rand}`;
}

export function createSampleSandboxOrder(): Order {
  const now = new Date().toISOString();
  return {
    id: `GRB-DEMO-${Math.floor(100 + Math.random() * 899)}`,
    createdAt: now,
    updatedAt: now,
    items: [
      {
        productId: 'mango-apple-duo',
        sku: 'GRB-DUO-01',
        name: 'Mango & Apple Duo Jars',
        netWeight: '2 Jars (Mango 25g + Apple 15g*)',
        unitPrice: 349,
        qty: 1,
        jarLabel: 'Sandbox Test',
      },
      {
        productId: 'freeze-dried-mango',
        sku: 'GRB-MNG-01',
        name: 'Freeze-Dried Mango Jar',
        netWeight: '25g Jar',
        unitPrice: 199,
        qty: 1,
        jarLabel: 'Desk Jar',
      },
    ],
    shipping: {
      fullName: 'Sandbox Test Order (Delete Anytime)',
      phone: '9000000000',
      email: 'sandbox@example.com',
      addressLine1: '12 Example Road, Indiranagar',
      landmark: 'Near Metro Test Stop',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560038',
      notes: 'Synthetic test order generated from the owner portal.',
    },
    subtotal: 548,
    discount: 0,
    shippingFee: 0,
    codFee: 0,
    total: 548,
    userVerified: true,
    userVerifiedAt: now,
    verificationMethod: 'EMAIL_PHONE_OTP_DEMO',
    paymentMethod: 'razorpay_upi',
    paymentStatus: 'PAID_VERIFIED',
    paymentRef: `pay_DEMO${Math.floor(100000 + Math.random() * 899999)}`,
    paymentSignatureVerified: true,
    paymentVerifiedAt: now,
    consent: {
      termsAndPrivacyAccepted: true,
      marketingOptIn: false,
      consentedAt: now,
      policyVersion: '2026-12-27',
    },
    orderStatus: 'CONFIRMED',
    packingChecklist: {
      lidSealed: false,
      vegMarkChecked: false,
      batchDateStamped: false,
      protectiveWrap: false,
      invoiceIncluded: false,
    },
    timeline: [
      { status: 'Order Placed', timestamp: now, detail: 'Synthetic sandbox order created by owner for workflow testing.' },
      { status: 'User Verified', timestamp: now, detail: 'Demo OTP verification simulated.' },
      { status: 'Payment Verified', timestamp: now, detail: 'Sandbox UPI signature check marked PAID_VERIFIED.' },
    ],
  };
}

export function buildOrderCsv(orders: Order[]): string {
  const escapeCsv = (val: string | number | boolean | undefined) => {
    const s = String(val ?? '');
    return `"${s.replace(/"/g, '""')}"`;
  };
  const headers = [
    'Order ID',
    'Date',
    'Order Status',
    'Payment Status',
    'Payment Method',
    'Payment Ref',
    'User Verified',
    'Customer Name',
    'Phone',
    'Email',
    'Address',
    'City',
    'State',
    'PIN Code',
    'Items',
    'Jar Labels',
    'Subtotal (INR)',
    'Discount (INR)',
    'Shipping (INR)',
    'COD Fee (INR)',
    'Total (INR)',
    'Courier',
    'AWB Tracking',
    'Marketing Opt-In',
  ];
  const rows = orders.map((o) => [
    o.id,
    new Date(o.createdAt).toLocaleString('en-IN'),
    o.orderStatus,
    o.paymentStatus,
    o.paymentMethod,
    o.paymentRef ?? '',
    o.userVerified ? 'YES' : 'NO',
    o.shipping.fullName,
    o.shipping.phone,
    o.shipping.email,
    `${o.shipping.addressLine1}${o.shipping.landmark ? `, ${o.shipping.landmark}` : ''}`,
    o.shipping.city,
    o.shipping.state,
    o.shipping.pinCode,
    o.items.map((i) => `${i.qty}x ${i.name}`).join('; '),
    o.items.map((i) => (i.jarLabel ? `${i.name}: ${i.jarLabel}` : '')).filter(Boolean).join('; '),
    o.subtotal,
    o.discount,
    o.shippingFee,
    o.codFee,
    o.total,
    o.courierName ?? '',
    o.awbNumber ?? '',
    o.consent.marketingOptIn ? 'YES' : 'NO',
  ]);
  return [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
}

export function isOrderReadyToShip(checklist: PackingChecklist): boolean {
  return (
    checklist.lidSealed &&
    checklist.vegMarkChecked &&
    checklist.batchDateStamped &&
    checklist.protectiveWrap &&
    checklist.invoiceIncluded
  );
}

export function getPaymentBadgeClass(status: PaymentStatus): string {
  switch (status) {
    case 'PAID_VERIFIED':
      return 'pill pill-lime';
    case 'PENDING':
    case 'COD_PENDING':
      return 'pill pill-mango';
    case 'FAILED':
    case 'REFUNDED':
      return 'pill pill-berry';
  }
}

export function getOrderStatusBadgeClass(status: OrderStatus): string {
  switch (status) {
    case 'CONFIRMED':
    case 'PACKING':
      return 'pill pill-info';
    case 'SHIPPED':
    case 'DELIVERED':
      return 'pill pill-lime';
    case 'AWAITING_PAYMENT':
      return 'pill pill-mango';
    case 'PAYMENT_FAILED':
    case 'CANCELLED':
      return 'pill pill-berry';
  }
}
