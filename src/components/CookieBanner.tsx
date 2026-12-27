import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CustomCheckbox } from './Transitions';

export const CookieBanner: React.FC = () => {
  const { cookiePrefs, saveCookiePrefs, cookieSettingsOpen, setCookieSettingsOpen } = useStore();
  const [prefToggle, setPrefToggle] = useState(cookiePrefs?.preferences ?? true);
  const [analyticsToggle, setAnalyticsToggle] = useState(cookiePrefs?.analytics ?? false);

  useEffect(() => {
    if (cookiePrefs) {
      setPrefToggle(cookiePrefs.preferences);
      setAnalyticsToggle(cookiePrefs.analytics);
    }
  }, [cookiePrefs, cookieSettingsOpen]);

  const showBanner = cookiePrefs === null && !cookieSettingsOpen;

  if (!showBanner && !cookieSettingsOpen) return null;

  return (
    <div
      className="cookie-banner no-print"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and browser storage preferences"
    >
      {cookieSettingsOpen ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={20} color="var(--lime-text)" aria-hidden="true" />
              <h2 className="font-display" style={{ fontSize: '1.2rem' }}>
                Privacy &amp; Storage Preferences
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-soft btn-icon"
              style={{ width: 34, height: 34, minHeight: 34 }}
              onClick={() => setCookieSettingsOpen(false)}
              aria-label="Close privacy preferences"
            >
              <X size={16} />
            </button>
          </div>
          <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
            Grublin currently loads <strong>zero third-party analytics or ad tracking scripts</strong>. We only use essential browser storage so your bag, orders, and preferences stay saved on your device.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.15rem' }}>
            <CustomCheckbox id="ck-essential" checked={true} onChange={() => {}}>
              <strong>Strictly Necessary Storage (Always On)</strong> — Keeps your shopping bag, checkout verification state, and cookie choice working.
            </CustomCheckbox>
            <CustomCheckbox id="ck-prefs" checked={prefToggle} onChange={setPrefToggle}>
              <strong>Saved Wishlist &amp; Jar Label Preferences</strong> — Remembers your liked snacks locally on this device.
            </CustomCheckbox>
            <CustomCheckbox id="ck-analytics" checked={analyticsToggle} onChange={setAnalyticsToggle}>
              <strong>Optional Analytics (Inactive Right Now)</strong> — No analytics scripts are currently loaded. Leaving this off ensures zero future opt-in analytics run automatically.
            </CustomCheckbox>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => saveCookiePrefs({ preferences: false, analytics: false })}
            >
              Essential Only
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => saveCookiePrefs({ preferences: prefToggle, analytics: analyticsToggle })}
            >
              Save Preferences
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ flex: '1 1 320px', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <Cookie size={22} color="var(--mango-text)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
              <strong>No creepy trackers here.</strong> We use essential browser storage for your bag &amp; wishlist, with <strong>zero</strong> third-party ad cookies. See our{' '}
              <Link to="/cookies" style={{ color: 'var(--ink)', fontWeight: 700 }}>
                Cookie Policy
              </Link>
              .
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setCookieSettingsOpen(true)}>
              Customize
            </button>
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => saveCookiePrefs({ preferences: false, analytics: false })}
            >
              Essential Only
            </button>
            <button
              type="button"
              className="btn btn-lime btn-sm"
              onClick={() => saveCookiePrefs({ preferences: true, analytics: false })}
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
