import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Copy, ExternalLink, Package, Printer, ShieldCheck } from 'lucide-react';
import { IconSwap, SuccessCheck, TextStateSwap } from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { getOrderStatusBadgeClass, getPaymentBadgeClass } from '../services/orderService';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useStore();
  const [copied, setCopied] = useState(false);

  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
        <h1 className="font-display" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>
          Order not found
        </h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
          We could not find order <strong className="num">{orderId}</strong> in this browser’s local store.
        </p>
        <Link to="/track-order" className="btn btn-lime">
          Track an Order
        </Link>
      </div>
    );
  }

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 4.5rem)', maxWidth: 780 }}>
      <div className="panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ marginBottom: '1.15rem' }}>
            <SuccessCheck size={80} />
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.95rem, 4vw, 2.75rem)', marginBottom: '0.5rem' }}>
            {order.paymentStatus === 'PENDING'
              ? 'Order received — awaiting payment check'
              : `Thank you, ${order.shipping.fullName.split(' ')[0]}!`}
          </h1>
          <p style={{ margin: '0 auto', maxWidth: '52ch', color: 'var(--ink-soft)' }}>
            {order.paymentStatus === 'PENDING'
              ? 'Your payment is marked PENDING. Once confirmed, the owner will verify and pack your jars in Bengaluru.'
              : 'Your verified order is now visible inside the Owner Fulfillment Portal for packing and dispatch.'}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem', marginTop: '1.25rem' }}>
            <button type="button" onClick={() => void copyId()} className="btn btn-soft btn-sm">
              <IconSwap swapped={copied} first={<Copy size={15} />} second={<Check size={15} />} />
              <span className="num">{order.id}</span>
              <span style={{ color: 'var(--ink-muted)' }}>·</span>
              <TextStateSwap active={copied} idleLabel="Copy ID" activeLabel="Copied!" />
            </button>
            <span className={getPaymentBadgeClass(order.paymentStatus)}>
              {order.paymentStatus.replace(/_/g, ' ')}
            </span>
            <span className={getOrderStatusBadgeClass(order.orderStatus)}>
              {order.orderStatus.replace(/_/g, ' ')}
            </span>
            {order.userVerified && (
              <span className="pill pill-lime">
                <ShieldCheck size={14} aria-hidden="true" />
                User Verified
              </span>
            )}
          </div>
        </div>

        {/* Receipt Table */}
        <div className="panel-soft" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
            <div>
              <strong>Deliver To:</strong>
              <div>{order.shipping.fullName} · +91 {order.shipping.phone}</div>
              <div style={{ color: 'var(--ink-soft)' }}>
                {order.shipping.addressLine1}
                {order.shipping.landmark ? `, ${order.shipping.landmark}` : ''}, {order.shipping.city}, {order.shipping.state} – {order.shipping.pinCode}
              </div>
            </div>
            <div className="receipt-meta-right">
              <strong>Payment Reference:</strong>
              <div className="num" style={{ color: 'var(--ink-soft)' }}>{order.paymentRef ?? 'N/A'}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                {new Date(order.createdAt).toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.productId}>
                    <td>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {item.netWeight}
                        {item.jarLabel ? ` · Label: “${item.jarLabel}”` : ''}
                      </div>
                    </td>
                    <td className="num">{item.qty}</td>
                    <td className="num" style={{ textAlign: 'right', fontWeight: 700 }}>
                      ₹{item.unitPrice * item.qty}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ minWidth: 220, display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span className="num">₹{order.subtotal}</span>
              </div>
              {order.discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--lime-text)' }}>
                  <span>Discount</span>
                  <span className="num">−₹{order.discount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping</span>
                <span className="num">{order.shippingFee === 0 ? 'FREE' : `₹${order.shippingFee}`}</span>
              </div>
              {order.codFee > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>COD Fee</span>
                  <span className="num">₹{order.codFee}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.15rem', paddingTop: 6, borderTop: '1px solid var(--line)' }}>
                <span>Total (INR)</span>
                <span className="num">₹{order.total}</span>
              </div>
            </div>
          </div>
        </div>

        <p style={{ margin: '0 0 1.4rem', fontSize: '0.82rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          Sandbox Receipt · Not a live GST tax invoice until business GSTIN &amp; payment gateway keys are configured.
          Questions? {BUSINESS_INFO.supportEmail}
        </p>

        <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', justifyContent: 'center' }}>
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" />
            <span>Print Receipt</span>
          </button>
          <Link to="/track-order" className="btn btn-soft">
            <Package size={16} aria-hidden="true" />
            <span>Track Order</span>
          </Link>
          <Link to="/admin" className="btn btn-primary">
            <span>View in Owner Portal</span>
            <ExternalLink size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};
