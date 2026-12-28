import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { IconSwap, NumberPop } from './Transitions';
import { Wordmark } from './Wordmark';
import { assetUrl } from '../utils/assets';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/story', label: 'Our Story' },
  { to: '/track-order', label: 'Track Order' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const { cartCount, wishlist, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {BUSINESS_INFO.isSandboxMode && (
        <div className="sandbox-bar no-print" role="region" aria-label="Store mode notice">
          <div className="container sandbox-bar-inner">
            <span className="sandbox-pill">Sandbox Preview</span>
            <span>
              Demo store mode: OTP &amp; payments are simulated (no real money charged). Try code{' '}
              <strong className="num" style={{ color: 'var(--lime-bright)' }}>
                {BUSINESS_INFO.demoCouponCode}
              </strong>{' '}
              for 10% off.
            </span>
          </div>
        </div>
      )}

      <header className="site-header no-print">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="Grublin home">
            <img
              src={assetUrl('images/grublin-logo.png')}
              alt="Grublin bitten-ear lime green g logo"
              className="brand-logo-img"
              width={42}
              height={42}
            />
            <span style={{ lineHeight: 1.05 }}>
              <Wordmark size="1.65rem" />
              <span
                className="brand-subtitle"
                style={{
                  display: 'block',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--ink-muted)',
                  marginTop: 2,
                }}
              >
                Bengaluru · Freeze-Dried
              </span>
            </span>
          </Link>

          <nav className="nav-pills" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link
              to="/wishlist"
              className="btn btn-soft btn-icon"
              aria-label={`Saved wishlist (${wishlist.length} items)`}
              style={{ position: 'relative' }}
            >
              <Heart
                size={19}
                fill={wishlist.length > 0 ? 'var(--berry)' : 'none'}
                color={wishlist.length > 0 ? 'var(--berry)' : 'currentColor'}
              />
              {wishlist.length > 0 && (
                <NumberPop
                  value={wishlist.length}
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    minWidth: 20,
                    height: 20,
                    paddingInline: 5,
                    borderRadius: 999,
                    background: 'var(--berry)',
                    color: '#fff',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid var(--bg)',
                  }}
                />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="btn btn-lime btn-sm"
              style={{ minHeight: 42, paddingInline: '0.95rem' }}
              aria-label={`Open shopping bag (${cartCount} items)`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span className="btn-bag-label">Bag</span>
              <NumberPop
                value={cartCount}
                style={{
                  minWidth: 23,
                  height: 23,
                  paddingInline: 6,
                  borderRadius: 999,
                  background: 'var(--ink)',
                  color: 'var(--surface-hi)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </button>

            <button
              type="button"
              className="btn btn-soft btn-icon mobile-only"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <IconSwap swapped={mobileOpen} first={<Menu size={20} />} second={<X size={20} />} />
            </button>
          </div>
        </div>

        {/* Mobile Nav Panel */}
        <div
          id="mobile-menu-panel"
          className="mobile-only"
          hidden={!mobileOpen}
          style={{
            borderTop: '1px solid var(--line)',
            background: 'var(--surface)',
            padding: '0.75rem 1rem 1.15rem',
          }}
        >
          <nav aria-label="Mobile navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                style={{ padding: '0.72rem 1rem' }}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/admin" className="nav-link" style={{ padding: '0.72rem 1rem' }}>
              Owner Portal (Demo)
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
};
