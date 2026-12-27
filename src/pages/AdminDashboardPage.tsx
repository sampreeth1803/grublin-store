import React, { useMemo, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Lock,
  Package,
  Plus,
  Printer,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { CustomCheckbox, DissolveInput, IconSwap, NumberPop } from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { COURIER_PARTNERS } from '../data/products';
import {
  buildOrderCsv,
  createSampleSandboxOrder,
  getOrderStatusBadgeClass,
  getPaymentBadgeClass,
  isOrderReadyToShip,
} from '../services/orderService';
import { Order, OrderStatus } from '../types/store';

export const AdminDashboardPage: React.FC = () => {
  const {
    orders,
    products,
    inventory,
    addOrder,
    updateOrderPayment,
    updateOrderStatus,
    updateOrderChecklist,
    updateOrderShippingMeta,
    deleteOrder,
    setProductStock,
    pushToast,
  } = useStore();

  const [unlocked, setUnlocked] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [activeTab, setActiveTab] = useState<'orders' | 'inventory' | 'backend'>('orders');
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [search, setSearch] = useState('');
  const [labelOrder, setLabelOrder] = useState<Order | null>(null);
  const [draftCourier, setDraftCourier] = useState<Record<string, string>>({});
  const [draftAwb, setDraftAwb] = useState<Record<string, string>>({});

  const kpis = useMemo(() => {
    const verifiedRevenue = orders
      .filter((o) => o.paymentStatus === 'PAID_VERIFIED')
      .reduce((sum, o) => sum + o.total, 0);
    const awaitingAction = orders.filter(
      (o) => o.orderStatus === 'CONFIRMED' || o.orderStatus === 'PACKING' || o.orderStatus === 'AWAITING_PAYMENT',
    ).length;
    const shipped = orders.filter((o) => o.orderStatus === 'SHIPPED' || o.orderStatus === 'DELIVERED').length;
    return { total: orders.length, verifiedRevenue, awaitingAction, shipped };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'ALL' && o.orderStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.shipping.fullName.toLowerCase().includes(q) ||
        o.shipping.city.toLowerCase().includes(q) ||
        o.shipping.phone.includes(q)
      );
    });
  }, [orders, statusFilter, search]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (BUSINESS_INFO.demoAdminPasscode && passInput === BUSINESS_INFO.demoAdminPasscode) {
      setUnlocked(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      window.setTimeout(() => setAuthError(false), 650);
    }
  };

  const handleExportCsv = () => {
    const csv = buildOrderCsv(orders);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grublin-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Orders CSV downloaded for shipping upload.', 'lime');
  };

  if (!unlocked) {
    return (
      <div className="container" style={{ paddingBlock: 'clamp(3rem, 7vw, 5.5rem)', maxWidth: 480 }}>
        <div className="panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
            <Lock size={22} color="var(--mango-text)" aria-hidden="true" />
            <h1 className="font-display" style={{ fontSize: '1.75rem' }}>
              Owner Fulfillment Portal
            </h1>
          </div>

          <div
            style={{
              background: 'var(--warn-bg)',
              color: 'var(--warn-ink)',
              padding: '0.75rem 0.95rem',
              borderRadius: 14,
              fontSize: '0.84rem',
              marginBottom: '1.25rem',
            }}
          >
            <strong>Protected Portal:</strong>{' '}
            {BUSINESS_INFO.demoAdminPasscode
              ? 'Enter your configured owner passcode to unlock the sandbox dashboard. In production, replace with Amazon Cognito.'
              : 'Owner portal is locked because VITE_ADMIN_PASSCODE is not configured for this public build.'}
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div className="field-group">
              <label htmlFor="admin-pass" className="field-label">Demo Passcode</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  id="admin-pass"
                  type={showPass ? 'text' : 'password'}
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  className={`field-input ${authError ? 'is-shaking' : ''}`}
                  style={{ paddingRight: '3rem' }}
                  placeholder="Enter owner passcode"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                  style={{
                    position: 'absolute',
                    right: 10,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--ink-muted)',
                    display: 'inline-flex',
                  }}
                >
                  <IconSwap swapped={showPass} first={<Eye size={18} />} second={<EyeOff size={18} />} />
                </button>
              </div>
              {authError && (
                <span className="field-error">
                  {BUSINESS_INFO.demoAdminPasscode
                    ? 'Incorrect passcode.'
                    : 'Portal is locked in this public build.'}
                </span>
              )}
            </div>
            <button type="submit" className="btn btn-primary">
              Unlock Sandbox Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2rem, 5vw, 3.5rem)' }}>
      {/* Security reminder */}
      <div
        className="no-print"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          background: 'var(--warn-bg)',
          color: 'var(--warn-ink)',
          padding: '0.8rem 1.15rem',
          borderRadius: 16,
          fontSize: '0.86rem',
          marginBottom: '1.5rem',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldAlert size={18} aria-hidden="true" />
          <strong>Sandbox Owner View:</strong> Orders live in this browser’s localStorage only. Wire AWS Amplify Gen 2 + Razorpay Webhooks before accepting real payments.
        </span>
        <button type="button" className="btn btn-soft btn-sm" onClick={() => setUnlocked(false)}>
          Lock Portal
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.75rem)' }}>
            Grublin Fulfillment Dashboard
          </h1>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--ink-soft)' }}>
            Verify payments, inspect user verification, pack jars, assign AWB tracking, and ship orders.
          </p>
        </div>
        <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => {
              addOrder(createSampleSandboxOrder());
              pushToast('Loaded 1 synthetic test order for workflow testing.', 'mango');
            }}
          >
            <Plus size={15} /> Load Sample Test Order
          </button>
          <button type="button" className="btn btn-lime btn-sm" disabled={orders.length === 0} onClick={handleExportCsv}>
            <Download size={15} /> Export Orders CSV
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: '1.75rem' }}>
        <div className="panel" style={{ padding: '1.1rem 1.25rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>Total Orders</span>
          <div><NumberPop value={kpis.total} style={{ fontSize: '2rem', fontWeight: 700 }} /></div>
        </div>
        <div className="panel" style={{ padding: '1.1rem 1.25rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>Verified Paid Revenue</span>
          <div><NumberPop value={`₹${kpis.verifiedRevenue}`} style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--lime-text)' }} /></div>
        </div>
        <div className="panel" style={{ padding: '1.1rem 1.25rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>Needs Verification / Pack</span>
          <div><NumberPop value={kpis.awaitingAction} style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--mango-text)' }} /></div>
        </div>
        <div className="panel" style={{ padding: '1.1rem 1.25rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>Shipped / Delivered</span>
          <div><NumberPop value={kpis.shipped} style={{ fontSize: '2rem', fontWeight: 700 }} /></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <button type="button" className={`btn btn-sm ${activeTab === 'orders' ? 'btn-primary' : 'btn-soft'}`} onClick={() => setActiveTab('orders')}>
          <Package size={15} /> Orders ({orders.length})
        </button>
        <button type="button" className={`btn btn-sm ${activeTab === 'inventory' ? 'btn-primary' : 'btn-soft'}`} onClick={() => setActiveTab('inventory')}>
          Live Inventory
        </button>
        <button type="button" className={`btn btn-sm ${activeTab === 'backend' ? 'btn-primary' : 'btn-soft'}`} onClick={() => setActiveTab('backend')}>
          <Server size={15} /> Go-Live Backend Wiring
        </button>
      </div>

      {activeTab === 'orders' && (
        <>
          <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ flex: '1 1 240px', maxWidth: 340 }}>
              <DissolveInput
                value={search}
                onChange={setSearch}
                placeholder="Search ID, name, city, phone..."
                label="Search orders"
                leadingIcon={<Search size={16} />}
              />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {(['ALL', 'AWAITING_PAYMENT', 'CONFIRMED', 'PACKING', 'SHIPPED', 'DELIVERED', 'PAYMENT_FAILED'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : 'btn-soft'}`}
                  style={{ fontSize: '0.78rem' }}
                >
                  {st.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="panel" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <h2 className="font-display" style={{ fontSize: '1.4rem', marginBottom: '0.45rem' }}>
                No orders yet in this browser
              </h2>
              <p style={{ color: 'var(--ink-soft)', margin: '0 0 1.25rem' }}>
                Place a test order through Checkout or click “Load Sample Test Order” above to preview the packing checklist and shipping label.
              </p>
              <button
                type="button"
                className="btn btn-lime btn-sm"
                onClick={() => addOrder(createSampleSandboxOrder())}
              >
                Load Sample Test Order
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {filteredOrders.map((order) => {
                const checklistDone = isOrderReadyToShip(order.packingChecklist);
                const courierVal = draftCourier[order.id] ?? order.courierName ?? COURIER_PARTNERS[0];
                const awbVal = draftAwb[order.id] ?? order.awbNumber ?? '';

                return (
                  <article key={order.id} className="panel">
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '0.9rem', borderBottom: '1px solid var(--line)' }}>
                      <div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                          <h2 className="font-display num" style={{ fontSize: '1.25rem' }}>{order.id}</h2>
                          <span className={getPaymentBadgeClass(order.paymentStatus)}>
                            {order.paymentStatus.replace(/_/g, ' ')}
                          </span>
                          <span className={getOrderStatusBadgeClass(order.orderStatus)}>
                            {order.orderStatus.replace(/_/g, ' ')}
                          </span>
                          {order.userVerified && (
                            <span className="pill pill-lime">
                              <ShieldCheck size={13} /> OTP Verified
                            </span>
                          )}
                        </div>
                        <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                          {new Date(order.createdAt).toLocaleString('en-IN')} · Ref: <span className="num">{order.paymentRef ?? 'N/A'}</span> · Method: {order.paymentMethod}
                        </p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span className="num" style={{ fontSize: '1.4rem', fontWeight: 700 }}>₹{order.total}</span>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setLabelOrder(order)}
                          aria-label={`Print shipping label for ${order.id}`}
                        >
                          <Printer size={14} /> Label
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-icon"
                          style={{ width: 36, height: 36, minHeight: 36 }}
                          onClick={() => {
                            deleteOrder(order.id);
                            pushToast(`Deleted ${order.id} from sandbox.`, 'ink');
                          }}
                          aria-label={`Delete order ${order.id}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="grid-3" style={{ gap: '1.25rem' }}>
                      {/* Customer & Address */}
                      <div>
                        <h3 className="font-display" style={{ fontSize: '1rem', marginBottom: '0.45rem' }}>
                          Customer &amp; Shipping Address
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 700 }}>{order.shipping.fullName}</p>
                        <p style={{ margin: '0.15rem 0', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                          +91 {order.shipping.phone} · {order.shipping.email}
                        </p>
                        <p style={{ margin: '0.3rem 0 0', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                          {order.shipping.addressLine1}
                          {order.shipping.landmark ? `, ${order.shipping.landmark}` : ''}, {order.shipping.city}, {order.shipping.state} – <strong className="num">{order.shipping.pinCode}</strong>
                        </p>
                        {order.shipping.notes && (
                          <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem', color: 'var(--mango-text)', fontWeight: 600 }}>
                            Note: {order.shipping.notes}
                          </p>
                        )}
                      </div>

                      {/* Items & Jar Labels */}
                      <div>
                        <h3 className="font-display" style={{ fontSize: '1rem', marginBottom: '0.45rem' }}>
                          Items to Pack
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
                          {order.items.map((item) => (
                            <li key={item.productId}>
                              <strong className="num">{item.qty}×</strong> {item.name}
                              {item.jarLabel && (
                                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--berry-text)', fontWeight: 700 }}>
                                  Write on jar: “{item.jarLabel}”
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>

                        {/* Payment Reconciliation */}
                        {order.paymentStatus !== 'PAID_VERIFIED' && order.paymentStatus !== 'REFUNDED' && (
                          <div style={{ marginTop: '0.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                            <button
                              type="button"
                              className="btn btn-lime btn-sm"
                              onClick={() => {
                                updateOrderPayment(order.id, 'PAID_VERIFIED');
                                pushToast(`Marked ${order.id} as Paid & Verified.`, 'lime');
                              }}
                            >
                              Mark Payment Verified
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Pre-Ship Packing Checklist */}
                      <div>
                        <h3 className="font-display" style={{ fontSize: '1rem', marginBottom: '0.45rem' }}>
                          Pre-Ship Checklist
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
                          {(
                            [
                              ['lidSealed', 'White lid snapped & tamper-sealed'],
                              ['vegMarkChecked', 'Green veg dot & net qty visible'],
                              ['batchDateStamped', 'Batch No. & Best Before printed'],
                              ['protectiveWrap', 'Cushioned wrap for jar protection'],
                              ['invoiceIncluded', 'Receipt/tax invoice placed inside'],
                            ] as const
                          ).map(([key, label]) => (
                            <CustomCheckbox
                              key={key}
                              id={`${order.id}-${key}`}
                              checked={order.packingChecklist[key]}
                              onChange={(val) => updateOrderChecklist(order.id, key, val)}
                            >
                              <span style={{ fontSize: '0.82rem' }}>{label}</span>
                            </CustomCheckbox>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Dispatch Controls */}
                    <div
                      style={{
                        marginTop: '1rem',
                        paddingTop: '0.9rem',
                        borderTop: '1px solid var(--line)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '0.65rem',
                      }}
                    >
                      <select
                        aria-label={`Courier partner for ${order.id}`}
                        className="field-select"
                        style={{ maxWidth: 210, padding: '0.52rem 0.8rem', fontSize: '0.88rem' }}
                        value={courierVal}
                        onChange={(e) => setDraftCourier((prev) => ({ ...prev, [order.id]: e.target.value }))}
                      >
                        {COURIER_PARTNERS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>

                      <input
                        type="text"
                        aria-label={`AWB tracking number for ${order.id}`}
                        className="field-input num"
                        style={{ maxWidth: 210, padding: '0.52rem 0.8rem', fontSize: '0.88rem' }}
                        placeholder="AWB Tracking No."
                        value={awbVal}
                        onChange={(e) => setDraftAwb((prev) => ({ ...prev, [order.id]: e.target.value }))}
                      />

                      <button
                        type="button"
                        className="btn btn-soft btn-sm"
                        onClick={() => {
                          updateOrderShippingMeta(order.id, courierVal, awbVal.trim());
                          pushToast(`Courier saved for ${order.id}.`, 'ink');
                        }}
                      >
                        Save Courier
                      </button>

                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={!checklistDone}
                        title={checklistDone ? 'Mark order as shipped' : 'Complete the 5-point packing checklist first'}
                        onClick={() => {
                          updateOrderShippingMeta(order.id, courierVal, awbVal.trim());
                          updateOrderStatus(order.id, 'SHIPPED', `Dispatched via ${courierVal}${awbVal ? ` (AWB: ${awbVal})` : ''}.`);
                          pushToast(`Order ${order.id} marked SHIPPED!`, 'lime');
                        }}
                      >
                        Mark Shipped
                      </button>

                      {order.orderStatus === 'SHIPPED' && (
                        <button
                          type="button"
                          className="btn btn-lime btn-sm"
                          onClick={() => {
                            updateOrderStatus(order.id, 'DELIVERED', 'Marked delivered by owner.');
                            pushToast(`Order ${order.id} delivered!`, 'lime');
                          }}
                        >
                          Mark Delivered
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {activeTab === 'inventory' && (
        <div className="panel">
          <h2 className="font-display" style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>
            Live Inventory Controls
          </h2>
          <p style={{ margin: '0 0 1.25rem', fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
            Storefront stock badges read directly from these numbers — zero fake scarcity!
          </p>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock Available</th>
                </tr>
              </thead>
              <tbody>
                {products
                  .filter((p) => !p.isComingSoon)
                  .map((p) => (
                    <tr key={p.id}>
                      <td className="num">{p.sku}</td>
                      <td><strong>{p.name}</strong></td>
                      <td className="num">₹{p.price}</td>
                      <td>
                        <input
                          type="number"
                          min={0}
                          max={9999}
                          aria-label={`Stock quantity for ${p.name}`}
                          className="field-input num"
                          style={{ maxWidth: 110, padding: '0.45rem 0.7rem' }}
                          value={inventory[p.id] ?? 0}
                          onChange={(e) => setProductStock(p.id, Number(e.target.value))}
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'backend' && (
        <div className="panel legal-prose" style={{ maxWidth: '100%' }}>
          <h2>Moving From Sandbox to Real Payments on AWS Amplify</h2>
          <p>
            This storefront already separates payment and order logic into <code>src/services/orderService.ts</code> and <code>src/services/paymentService.ts</code>. To process real money safely in India:
          </p>
          <ol>
            <li><strong>Database &amp; Auth:</strong> Enable <strong>AWS Amplify Gen 2</strong> (Amazon DynamoDB for orders/inventory + Amazon Cognito to protect <code>/admin</code>).</li>
            <li><strong>OTP Verification:</strong> Add a backend Lambda using <strong>Amazon SNS / SES</strong> or an Indian DLT-compliant SMS provider (e.g., MSG91 / Twilio) to send &amp; verify OTPs server-side.</li>
            <li><strong>Live Payments (Razorpay / Cashfree):</strong> Create an order server-side via <code>POST /api/orders/create</code>, open Razorpay Checkout on the client, then verify the HMAC-SHA256 signature on your server AND listen to Razorpay’s webhook (<code>payment.captured</code>) before marking any order <code>PAID_VERIFIED</code>.</li>
            <li><strong>Shipping Automation:</strong> Push verified orders to <strong>Shiprocket / Delhivery</strong> APIs to auto-generate AWB numbers and printable shipping labels.</li>
            <li><strong>Order Emails:</strong> Send customer receipts &amp; owner new-order alerts via <strong>Amazon SES</strong>.</li>
          </ol>
        </div>
      )}

      {/* Printable Shipping Label Modal */}
      {labelOrder && (
        <div
          className="drawer-backdrop is-open"
          role="dialog"
          aria-modal="true"
          aria-label="Printable shipping label"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 150 }}
        >
          <div className="panel" style={{ width: '100%', maxWidth: 480, border: '2px solid #000' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #000', paddingBottom: '0.6rem', marginBottom: '0.85rem' }}>
              <strong className="font-display" style={{ fontSize: '1.35rem' }}>GRUBLIN</strong>
              <span className="num" style={{ fontWeight: 700 }}>{labelOrder.id}</span>
            </div>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.85rem' }}>
              <strong>SHIP TO:</strong><br />
              <strong style={{ fontSize: '1.05rem' }}>{labelOrder.shipping.fullName}</strong><br />
              {labelOrder.shipping.addressLine1}
              {labelOrder.shipping.landmark ? `, ${labelOrder.shipping.landmark}` : ''}<br />
              {labelOrder.shipping.city}, {labelOrder.shipping.state} – <strong className="num">{labelOrder.shipping.pinCode}</strong><br />
              Phone: +91 {labelOrder.shipping.phone}
            </p>
            <p style={{ margin: '0.65rem 0', fontSize: '0.82rem', borderTop: '1px dashed #666', paddingTop: '0.55rem' }}>
              <strong>Payment:</strong> {labelOrder.paymentStatus} {labelOrder.paymentMethod === 'cod' ? `(COLLECT ₹${labelOrder.total})` : '(PREPAID)'}<br />
              <strong>Contents:</strong> {labelOrder.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
            </p>
            <p style={{ margin: '0.5rem 0 1rem', fontSize: '0.76rem', color: '#444' }}>
              <strong>FROM:</strong> {BUSINESS_INFO.legalEntityName}, {BUSINESS_INFO.registeredAddress}
            </p>
            <div className="no-print" style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-soft btn-sm" onClick={() => setLabelOrder(null)}>
                Close
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
                <Printer size={15} /> Print Label
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
