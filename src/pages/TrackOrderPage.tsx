import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Search, Truck } from 'lucide-react';
import { DissolveInput } from '../components/Transitions';
import { useStore } from '../context/StoreContext';
import { getOrderStatusBadgeClass, getPaymentBadgeClass } from '../services/orderService';
import { Order } from '../types/store';

export const TrackOrderPage: React.FC = () => {
  const { orders } = useStore();
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFoundOrder(null);

    if (!orderId.trim() || !contact.trim()) {
      setError('Enter both your Order ID and the email or phone number used at checkout.');
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      const match = orders.find(
        (o) =>
          o.id.toLowerCase() === orderId.trim().toLowerCase() &&
          (o.shipping.email.toLowerCase() === contact.trim().toLowerCase() ||
            o.shipping.phone === contact.trim().replace(/\D/g, '').slice(-10)),
      );
      setLoading(false);
      if (!match) {
        setError('No matching order found in this browser’s local sandbox data. Double-check the ID and email/phone.');
      } else {
        setFoundOrder(match);
      }
    }, 420);
  };

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 4.5rem)', maxWidth: 740 }}>
      <div style={{ marginBottom: '1.85rem' }}>
        <span className="pill pill-info" style={{ marginBottom: '0.7rem' }}>
          <Truck size={14} aria-hidden="true" />
          <span>Order Status Lookup</span>
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', marginBottom: '0.45rem' }}>
          Track Your Crunch
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
          Enter your Order ID plus your checkout email or mobile number (privacy protection so strangers cannot view your address).
        </p>
      </div>

      <form onSubmit={handleLookup} className="panel" style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div className="field-group">
            <label htmlFor="trk-id" className="field-label">Order ID</label>
            <DissolveInput
              id="trk-id"
              value={orderId}
              onChange={setOrderId}
              placeholder="e.g., GRB-261227-1234"
              className={error ? 'is-shaking' : ''}
            />
          </div>
          <div className="field-group">
            <label htmlFor="trk-contact" className="field-label">Email or 10-Digit Phone</label>
            <DissolveInput
              id="trk-contact"
              value={contact}
              onChange={setContact}
              placeholder="you@example.com or 9876543210"
              className={error ? 'is-shaking' : ''}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          <Search size={16} aria-hidden="true" />
          <span>{loading ? 'Checking order...' : 'Track Order'}</span>
        </button>

        {error && (
          <p className="field-error" role="alert" style={{ marginTop: '0.9rem' }}>
            <AlertCircle size={15} aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </form>

      {loading && (
        <div className="panel" aria-busy="true">
          <div className="skeleton" style={{ height: 24, width: '48%', marginBottom: 14 }} />
          <div className="skeleton" style={{ height: 16, width: '80%', marginBottom: 10 }} />
          <div className="skeleton" style={{ height: 16, width: '68%' }} />
        </div>
      )}

      {foundOrder && !loading && (
        <div className="panel reveal-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div>
              <h2 className="font-display num" style={{ fontSize: '1.45rem' }}>
                {foundOrder.id}
              </h2>
              <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                Placed {new Date(foundOrder.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              <span className={getPaymentBadgeClass(foundOrder.paymentStatus)}>
                {foundOrder.paymentStatus.replace(/_/g, ' ')}
              </span>
              <span className={getOrderStatusBadgeClass(foundOrder.orderStatus)}>
                {foundOrder.orderStatus.replace(/_/g, ' ')}
              </span>
            </div>
          </div>

          {foundOrder.courierName && (
            <div className="panel-soft" style={{ marginBottom: '1.25rem', fontSize: '0.92rem' }}>
              <strong>Courier:</strong> {foundOrder.courierName}{' '}
              {foundOrder.awbNumber && (
                <>
                  · <strong>AWB / Tracking:</strong> <span className="num">{foundOrder.awbNumber}</span>
                </>
              )}
            </div>
          )}

          <h3 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>
            Order Timeline
          </h3>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {foundOrder.timeline.map((ev, idx) => (
              <li key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={18} color="var(--lime-text)" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>{ev.status}</strong>
                  <span style={{ display: 'block', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>{ev.detail}</span>
                  <span className="num" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {new Date(ev.timestamp).toLocaleString('en-IN')}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};
