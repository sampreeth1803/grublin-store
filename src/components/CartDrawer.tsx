import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { DissolveInput, NumberPop } from './Transitions';
import { assetUrl } from '../utils/assets';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    inventory,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    couponCode,
    applyCoupon,
    clearCoupon,
    discountAmount,
  } = useStore();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && cartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  const remainingForFreeShip = Math.max(0, BUSINESS_INFO.freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / BUSINESS_INFO.freeShippingThreshold) * 100));
  const netSubtotal = Math.max(0, cartSubtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) {
      setPromoError(true);
      window.setTimeout(() => setPromoError(false), 600);
      return;
    }
    const ok = applyCoupon(promoInput);
    if (ok) {
      setPromoError(false);
      setPromoInput('');
    } else {
      setPromoError(true);
      window.setTimeout(() => setPromoError(false), 650);
    }
  };

  return (
    <>
      <div
        className={`drawer-backdrop no-print ${cartOpen ? 'is-open' : ''}`}
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`drawer-panel no-print ${cartOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!cartOpen}
      >
        <div
          style={{
            padding: '1.15rem 1.35rem',
            background: 'var(--surface-hi)',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <ShoppingBag size={21} color="var(--lime-text)" aria-hidden="true" />
            <h2 className="font-display" style={{ fontSize: '1.4rem' }}>
              Your Crunch Bag
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-soft btn-icon"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div style={{ padding: '0.85rem 1.35rem', background: 'var(--surface-lime)', borderBottom: '1px solid var(--line)' }}>
          {remainingForFreeShip === 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: 'var(--lime-text)', fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Free shipping unlocked on this order!</span>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                <span>
                  Add <strong className="num">₹{remainingForFreeShip}</strong> more for free shipping
                </span>
                <span className="num">{progressPct}%</span>
              </div>
              <div style={{ height: 8, borderRadius: 999, background: 'rgba(24,22,17,0.1)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${progressPct}%`,
                    background: 'var(--lime)',
                    borderRadius: 999,
                    transition: 'width 0.35s var(--ease-snappy)',
                  }}
                />
              </div>
            </>
          )}
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.15rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <img
                src={assetUrl('images/hero-duo.jpg')}
                alt="Grublin apple and mango jars"
                style={{ width: 150, height: 112, objectFit: 'cover', borderRadius: 18, marginBottom: '1rem', boxShadow: 'var(--shadow-xs)' }}
              />
              <h3 className="font-display" style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>
                Your bag is empty
              </h3>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                Pick a Mango Jar, Apple Jar, or the Duo to get crunching.
              </p>
              <button
                type="button"
                className="btn btn-lime"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/shop');
                }}
              >
                Browse Snacks
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const p = products.find((x) => x.id === item.productId);
              if (!p) return null;
              const stock = inventory[p.id] ?? 0;
              return (
                <div
                  key={item.productId}
                  style={{
                    display: 'flex',
                    gap: '0.85rem',
                    padding: '0.85rem',
                    background: 'var(--surface-hi)',
                    border: '1px solid var(--line)',
                    borderRadius: 20,
                    boxShadow: 'var(--shadow-xs)',
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    style={{ width: 74, height: 74, objectFit: 'cover', borderRadius: 14, flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <h3 className="font-display" style={{ fontSize: '1.02rem' }}>
                        {p.shortName}
                      </h3>
                      <NumberPop value={`₹${p.price * item.qty}`} style={{ fontWeight: 700, fontSize: '0.98rem' }} />
                    </div>
                    <p style={{ margin: '0.15rem 0 0', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{p.netWeight}</p>
                    {item.jarLabel && (
                      <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', fontWeight: 700, color: 'var(--berry-text)' }}>
                        Jar label: “{item.jarLabel}”
                      </p>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.6rem' }}>
                      <div className="stepper">
                        <button
                          type="button"
                          onClick={() => updateCartQty(p.id, -1)}
                          aria-label={`Decrease quantity of ${p.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <NumberPop value={item.qty} className="stepper-val" />
                        <button
                          type="button"
                          disabled={item.qty >= stock}
                          onClick={() => updateCartQty(p.id, 1)}
                          aria-label={`Increase quantity of ${p.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(p.id)}
                        className="btn btn-soft btn-icon"
                        style={{ width: 34, height: 34, minHeight: 34 }}
                        aria-label={`Remove ${p.name} from bag`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Totals */}
        {cart.length > 0 && (
          <div
            style={{
              padding: '1.15rem 1.35rem',
              background: 'var(--surface-hi)',
              borderTop: '1px solid var(--line)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.8rem',
            }}
          >
            {couponCode ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0.85rem',
                  borderRadius: 12,
                  background: 'var(--ok-bg)',
                  color: 'var(--ok-ink)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Tag size={15} />
                  Code <span className="num">{couponCode}</span> (−₹{discountAmount})
                </span>
                <button
                  type="button"
                  onClick={clearCoupon}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontWeight: 700 }}
                  aria-label="Remove coupon code"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ flex: 1 }}>
                  <DissolveInput
                    value={promoInput}
                    onChange={setPromoInput}
                    placeholder={`Coupon (try ${BUSINESS_INFO.demoCouponCode})`}
                    label="Coupon code"
                    className={promoError ? 'is-shaking' : ''}
                  />
                </div>
                <button type="submit" className="btn btn-soft btn-sm" style={{ minHeight: 48 }}>
                  Apply
                </button>
              </form>
            )}
            {promoError && (
              <p className="field-error" role="alert" style={{ margin: 0 }}>
                Invalid code. Try demo code {BUSINESS_INFO.demoCouponCode}.
              </p>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <span style={{ fontWeight: 700, color: 'var(--ink-soft)' }}>Subtotal</span>
                <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Inclusive of taxes · Shipping calculated at checkout
                </span>
              </div>
              <NumberPop value={`₹${netSubtotal}`} style={{ fontSize: '1.45rem', fontWeight: 700 }} />
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                setCartOpen(false);
                navigate('/checkout');
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
