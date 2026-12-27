import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { Wordmark } from './Wordmark';
import { assetUrl } from '../utils/assets';

export const Footer: React.FC = () => {
  const { setCookieSettingsOpen } = useStore();

  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <img
                src={assetUrl('images/grublin-logo.png')}
                alt="Grublin logo"
                width={38}
                height={38}
                style={{ borderRadius: 12, background: '#fff' }}
              />
              <Wordmark size="1.85rem" light />
            </div>
            <p style={{ margin: '0 0 1rem', fontSize: '0.93rem', color: 'rgba(244,237,224,0.82)', maxWidth: '34ch' }}>
              Building a snack brand from scratch in Bengaluru. Freeze-dried mango &amp; apple jars built for clean, crisp snacking.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'rgba(244,237,224,0.85)' }}>
              <span className="veg-mark" aria-hidden="true" />
              <span>100% Vegetarian Products</span>
            </div>
          </div>

          <div>
            <h3 className="font-display" style={{ fontSize: '1.1rem', color: '#FCD178', marginBottom: '0.85rem' }}>
              Shop &amp; Orders
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <li><Link className="footer-link" to="/shop">Shop All Jars</Link></li>
              <li><Link className="footer-link" to="/product/mango-apple-duo">Mango &amp; Apple Duo</Link></li>
              <li><Link className="footer-link" to="/wishlist">Saved Wishlist</Link></li>
              <li><Link className="footer-link" to="/track-order">Track Your Order</Link></li>
              <li><Link className="footer-link" to="/admin">Owner Fulfillment Portal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display" style={{ fontSize: '1.1rem', color: '#FCD178', marginBottom: '0.85rem' }}>
              Policies &amp; Legal
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <li><Link className="footer-link" to="/privacy-policy">Privacy Policy (DPDP Act)</Link></li>
              <li><Link className="footer-link" to="/terms">Terms &amp; Conditions</Link></li>
              <li><Link className="footer-link" to="/cookies">Cookie &amp; Storage Policy</Link></li>
              <li><Link className="footer-link" to="/refund-policy">Refund &amp; Cancellation Policy</Link></li>
              <li><Link className="footer-link" to="/shipping-policy">Shipping Policy</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => setCookieSettingsOpen(true)}
                  className="footer-link"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: 'inherit',
                  }}
                >
                  <SlidersHorizontal size={14} aria-hidden="true" />
                  <span>Privacy Preferences</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display" style={{ fontSize: '1.1rem', color: '#FCD178', marginBottom: '0.85rem' }}>
              Business &amp; Contact
            </h3>
            <p style={{ margin: '0 0 0.55rem', fontSize: '0.88rem', color: 'rgba(244,237,224,0.82)' }}>
              <strong style={{ color: '#fff' }}>Location:</strong> {BUSINESS_INFO.city}, {BUSINESS_INFO.state}, {BUSINESS_INFO.country}
            </p>
            <p style={{ margin: '0 0 0.55rem', fontSize: '0.88rem', color: 'rgba(244,237,224,0.82)' }}>
              <strong style={{ color: '#fff' }}>Email:</strong> {BUSINESS_INFO.supportEmail}
            </p>
            <p style={{ margin: '0 0 0.9rem', fontSize: '0.82rem', color: 'rgba(244,237,224,0.72)' }}>
              FSSAI: {BUSINESS_INFO.fssaiNumber}
            </p>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lime btn-sm"
            >
              <span>Follow {BUSINESS_INFO.instagramHandle}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.4rem',
            borderTop: '1px solid rgba(244,237,224,0.16)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            fontSize: '0.84rem',
            color: 'rgba(244,237,224,0.78)',
          }}
        >
          <span>
            © <span className="num">2026</span> {BUSINESS_INFO.brandName}. Country of Origin: {BUSINESS_INFO.countryOfOrigin}.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={16} color="#A3D94E" aria-hidden="true" />
            <span>Zero third-party ad trackers · Self-hosted fonts</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
