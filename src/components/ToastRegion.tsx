import React from 'react';
import { Check, Info, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastRegion: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div className="toast-stack no-print" role="status" aria-live="polite" aria-atomic="true">
      {toasts.map((t) => {
        const iconColor =
          t.tone === 'lime'
            ? '#A3D94E'
            : t.tone === 'mango'
              ? '#FCD178'
              : t.tone === 'berry'
                ? '#FF6B9E'
                : '#E8E2D4';
        return (
          <div
            key={t.id}
            className={`toast-card ${t.closing ? 'is-closing' : ''}`}
            style={{ '--toast-ms': `${t.duration}ms` } as React.CSSProperties}
          >
            <span style={{ color: iconColor, display: 'inline-flex', flexShrink: 0 }} aria-hidden="true">
              {t.tone === 'lime' ? <Check size={17} /> : t.tone === 'berry' ? <Sparkles size={17} /> : <Info size={17} />}
            </span>
            <span style={{ flex: 1 }}>{t.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              style={{
                background: 'rgba(255,255,255,0.14)',
                border: 'none',
                color: '#fff',
                width: 26,
                height: 26,
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <X size={14} />
            </button>
            <span className="toast-progress" style={{ background: iconColor }} aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
};
