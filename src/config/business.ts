/**
 * SINGLE SOURCE OF TRUTH — GRUBLIN BUSINESS & LEGAL DETAILS
 * --------------------------------------------------------
 * Before going live on AWS Amplify, replace every value marked
 * "[OWNER: ...]" with your real registered business information.
 * Do NOT publish placeholder FSSAI, GSTIN, or address strings as final.
 */
export const BUSINESS_INFO = {
  brandName: 'Grublin',
  tagline: 'Freeze-Dried Fruit & Veggie Snacks',
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',
  instagramHandle: '@grublin.in',
  instagramUrl: 'https://www.instagram.com/grublin.in/',

  // Legal entity & registration (replace before launch!)
  legalEntityName: '[OWNER: Registered Legal / Trade Name, e.g. Grublin Foods]',
  entityType: '[OWNER: Proprietorship / LLP / Pvt. Ltd.]',
  registeredAddress: '[OWNER: Street Address, Area, Bengaluru, Karnataka 560XXX, India]',
  fssaiNumber: '[OWNER: Enter 14-digit FSSAI Registration / License No.]',
  gstin: '[OWNER: Enter GSTIN or state "Exempt under threshold" if applicable]',
  countryOfOrigin: 'India',

  // Support & Grievance Officer (Mandatory under Consumer Protection E-Commerce Rules, 2020 & DPDP Act, 2023)
  supportEmail: 'hello@grublin.in', // [OWNER: Confirm active email inbox]
  supportPhone: '[OWNER: +91 XXXXX XXXXX]',
  supportHours: 'Mon–Sat, 10:00 AM – 6:00 PM IST',
  grievanceOfficer: {
    name: '[OWNER: Full Name of Grievance Officer]',
    designation: 'Grievance & Data Protection Contact',
    email: 'grievance@grublin.in', // [OWNER: Confirm active inbox]
    phone: '[OWNER: +91 XXXXX XXXXX]',
    ackTimeline: 'Within 48 hours of receipt',
    resolutionTimeline: 'Within 30 days (1 month) of receipt',
  },

  // E-commerce configuration
  currency: 'INR',
  currencySymbol: '₹',
  freeShippingThreshold: 499,
  standardShippingFee: 49,
  codFee: 29,
  estimatedDispatchDays: '1–2 business days',
  estimatedDeliveryDays: '3–6 business days across India',
  policyLastUpdated: '27 December 2026',

  // Demo/Sandbox mode flags (switch to false once backend API + Razorpay are wired up)
  isSandboxMode: true,
  demoAdminPasscode: (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined) ?? '',
  demoCouponCode: 'CRUNCH10',
  demoCouponPercent: 10,
} as const;
