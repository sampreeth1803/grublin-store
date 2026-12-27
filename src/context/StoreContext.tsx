import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../config/business';
import { INITIAL_PRODUCTS } from '../data/products';
import {
  loadInventory,
  loadOrders,
  saveInventory,
  saveOrders,
} from '../services/orderService';
import {
  CartItem,
  CookiePreferences,
  Order,
  OrderStatus,
  PackingChecklist,
  PaymentStatus,
  Product,
} from '../types/store';

export interface ToastItem {
  id: number;
  message: string;
  tone: 'lime' | 'mango' | 'berry' | 'ink';
  closing?: boolean;
  duration: number;
}

interface StoreContextValue {
  products: Product[];
  inventory: Record<string, number>;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  cookiePrefs: CookiePreferences | null;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: ToastItem['tone'], duration?: number) => void;
  dismissToast: (id: number) => void;
  confettiKey: number;
  triggerConfetti: () => void;

  // Cart actions
  addToCart: (productId: string, qty?: number, jarLabel?: string, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, delta: number) => void;
  updateCartJarLabel: (productId: string, label: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  couponCode: string;
  applyCoupon: (code: string) => boolean;
  clearCoupon: () => void;
  discountAmount: number;

  // Wishlist (Like button)
  toggleWishlist: (productId: string) => void;

  // Orders & owner fulfillment
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, detail: string) => void;
  updateOrderPayment: (orderId: string, status: PaymentStatus, ref?: string) => void;
  updateOrderChecklist: (orderId: string, field: keyof PackingChecklist, value: boolean) => void;
  updateOrderShippingMeta: (orderId: string, courierName: string, awbNumber: string) => void;
  deleteOrder: (orderId: string) => void;
  setProductStock: (productId: string, stock: number) => void;

  // Cookie consent
  saveCookiePrefs: (prefs: Omit<CookiePreferences, 'essential' | 'savedAt'>) => void;
  cookieSettingsOpen: boolean;
  setCookieSettingsOpen: (open: boolean) => void;
}

const CART_KEY = 'grublin_cart_v1';
const WISHLIST_KEY = 'grublin_wishlist_v1';
const COOKIE_KEY = 'grublin_cookie_prefs_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [inventory, setInventory] = useState<Record<string, number>>(() => loadInventory());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences | null>(() => {
    try {
      const raw = localStorage.getItem(COOKIE_KEY);
      return raw ? (JSON.parse(raw) as CookiePreferences) : null;
    } catch {
      return null;
    }
  });

  const [couponCode, setCouponCode] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveInventory(inventory);
  }, [inventory]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, closing: true } : t)));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 260);
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'lime', duration = 3200) => {
      const id = Date.now() + Math.floor(Math.random() * 999);
      setToasts((prev) => [...prev.slice(-2), { id, message, tone, duration }]);
      window.setTimeout(() => dismissToast(id), duration);
    },
    [dismissToast],
  );

  const triggerConfetti = useCallback(() => {
    setConfettiKey((k) => k + 1);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const prod = INITIAL_PRODUCTS.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);

  const discountAmount =
    couponCode.toUpperCase() === BUSINESS_INFO.demoCouponCode
      ? Math.round((cartSubtotal * BUSINESS_INFO.demoCouponPercent) / 100)
      : 0;

  const addToCart = useCallback(
    (productId: string, qty = 1, jarLabel?: string, openDrawer = false) => {
      const prod = INITIAL_PRODUCTS.find((p) => p.id === productId);
      if (!prod || prod.isComingSoon) return;
      const available = inventory[productId] ?? 0;
      if (available <= 0) {
        pushToast(`${prod.shortName} is currently out of stock.`, 'berry');
        return;
      }

      const prevSubtotal = cartSubtotal;
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.productId === productId);
        if (idx >= 0) {
          const nextQty = Math.min(available, prev[idx].qty + qty);
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            qty: nextQty,
            jarLabel: jarLabel !== undefined ? jarLabel : updated[idx].jarLabel,
          };
          return updated;
        }
        return [...prev, { productId, qty: Math.min(available, qty), jarLabel }];
      });

      const projected = prevSubtotal + prod.price * qty;
      if (
        prevSubtotal < BUSINESS_INFO.freeShippingThreshold &&
        projected >= BUSINESS_INFO.freeShippingThreshold
      ) {
        triggerConfetti();
        pushToast(`Free shipping unlocked! Added ${prod.shortName}.`, 'lime', 3600);
      } else {
        pushToast(`Added ${qty}× ${prod.shortName} to your bag.`, 'lime');
      }

      if (openDrawer) setCartOpen(true);
    },
    [inventory, cartSubtotal, pushToast, triggerConfetti],
  );

  const updateCartQty = useCallback(
    (productId: string, delta: number) => {
      const max = inventory[productId] ?? 10;
      setCart((prev) =>
        prev
          .map((item) =>
            item.productId === productId
              ? { ...item, qty: Math.min(max, item.qty + delta) }
              : item,
          )
          .filter((item) => item.qty > 0),
      );
    },
    [inventory],
  );

  const updateCartJarLabel = useCallback((productId: string, label: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, jarLabel: label } : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode('');
  }, []);

  const applyCoupon = useCallback(
    (rawCode: string): boolean => {
      const normalized = rawCode.trim().toUpperCase();
      if (normalized === BUSINESS_INFO.demoCouponCode) {
        setCouponCode(normalized);
        pushToast(`Code ${normalized} applied (${BUSINESS_INFO.demoCouponPercent}% off)!`, 'lime');
        return true;
      }
      return false;
    },
    [pushToast],
  );

  const clearCoupon = useCallback(() => setCouponCode(''), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const prod = INITIAL_PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          pushToast(`Removed ${prod?.shortName ?? 'item'} from saved.`, 'ink', 2400);
          return prev.filter((id) => id !== productId);
        }
        pushToast(`Saved ${prod?.shortName ?? 'item'} to your wishlist.`, 'berry', 2400);
        return [...prev, productId];
      });
    },
    [pushToast],
  );

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
    // Deduct stock only when order is confirmed (paid or COD)
    if (order.orderStatus === 'CONFIRMED') {
      setInventory((prev) => {
        const next = { ...prev };
        for (const item of order.items) {
          next[item.productId] = Math.max(0, (next[item.productId] ?? 0) - item.qty);
        }
        return next;
      });
    }
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, detail: string) => {
      const now = new Date().toISOString();
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                orderStatus: status,
                updatedAt: now,
                timeline: [...o.timeline, { status: status.replace(/_/g, ' '), timestamp: now, detail }],
              }
            : o,
        ),
      );
    },
    [],
  );

  const updateOrderPayment = useCallback(
    (orderId: string, status: PaymentStatus, ref?: string) => {
      const now = new Date().toISOString();
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          const nextOrderStatus: OrderStatus =
            status === 'PAID_VERIFIED' && (o.orderStatus === 'AWAITING_PAYMENT' || o.orderStatus === 'PAYMENT_FAILED')
              ? 'CONFIRMED'
              : status === 'FAILED'
                ? 'PAYMENT_FAILED'
                : o.orderStatus;
          return {
            ...o,
            paymentStatus: status,
            paymentRef: ref ?? o.paymentRef,
            paymentSignatureVerified: status === 'PAID_VERIFIED',
            paymentVerifiedAt: status === 'PAID_VERIFIED' ? now : o.paymentVerifiedAt,
            orderStatus: nextOrderStatus,
            updatedAt: now,
            timeline: [
              ...o.timeline,
              {
                status: `Payment: ${status.replace(/_/g, ' ')}`,
                timestamp: now,
                detail: `Updated by owner${ref ? ` (Ref: ${ref})` : ''}.`,
              },
            ],
          };
        }),
      );
    },
    [],
  );

  const updateOrderChecklist = useCallback(
    (orderId: string, field: keyof PackingChecklist, value: boolean) => {
      const now = new Date().toISOString();
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                updatedAt: now,
                packingChecklist: { ...o.packingChecklist, [field]: value },
              }
            : o,
        ),
      );
    },
    [],
  );

  const updateOrderShippingMeta = useCallback(
    (orderId: string, courierName: string, awbNumber: string) => {
      const now = new Date().toISOString();
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                courierName,
                awbNumber,
                updatedAt: now,
                timeline: [
                  ...o.timeline,
                  {
                    status: 'Courier Assigned',
                    timestamp: now,
                    detail: `${courierName}${awbNumber ? ` — AWB: ${awbNumber}` : ''}`,
                  },
                ],
              }
            : o,
        ),
      );
    },
    [],
  );

  const deleteOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  }, []);

  const setProductStock = useCallback((productId: string, stock: number) => {
    setInventory((prev) => ({ ...prev, [productId]: Math.max(0, Math.floor(stock)) }));
  }, []);

  const saveCookiePrefs = useCallback(
    (prefs: Omit<CookiePreferences, 'essential' | 'savedAt'>) => {
      const record: CookiePreferences = {
        essential: true,
        preferences: prefs.preferences,
        analytics: prefs.analytics,
        savedAt: new Date().toISOString(),
      };
      setCookiePrefs(record);
      try {
        localStorage.setItem(COOKIE_KEY, JSON.stringify(record));
      } catch {
        // ignore
      }
      setCookieSettingsOpen(false);
      pushToast('Privacy preferences saved.', 'ink', 2400);
    },
    [pushToast],
  );

  return (
    <StoreContext.Provider
      value={{
        products: INITIAL_PRODUCTS,
        inventory,
        cart,
        wishlist,
        orders,
        cookiePrefs,
        cartOpen,
        setCartOpen,
        toasts,
        pushToast,
        dismissToast,
        confettiKey,
        triggerConfetti,
        addToCart,
        updateCartQty,
        updateCartJarLabel,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        couponCode,
        applyCoupon,
        clearCoupon,
        discountAmount,
        toggleWishlist,
        addOrder,
        updateOrderStatus,
        updateOrderPayment,
        updateOrderChecklist,
        updateOrderShippingMeta,
        deleteOrder,
        setProductStock,
        saveCookiePrefs,
        cookieSettingsOpen,
        setCookieSettingsOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
