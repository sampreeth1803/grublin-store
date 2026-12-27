import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShieldAlert } from 'lucide-react';
import {
  DissolveInput,
  IconSwap,
  LikeButton,
  NumberPop,
  PlusReveal,
  TextStateSwap,
  TiltCard,
} from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, inventory, addToCart, wishlist, toggleWishlist } = useStore();

  const product = products.find((p) => p.slug === slug);
  const [qty, setQty] = useState(1);
  const [jarLabel, setJarLabel] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
        <h1 className="font-display" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>
          Snack not found
        </h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
          We could not find that jar in our current lineup.
        </p>
        <Link to="/shop" className="btn btn-lime">
          Back to Shop
        </Link>
      </div>
    );
  }

  const stock = inventory[product.id] ?? 0;
  const liked = wishlist.includes(product.id);
  const outOfStock = !product.isComingSoon && stock <= 0;

  const handleAdd = (openAfter: boolean) => {
    addToCart(product.id, qty, jarLabel.trim() || undefined, openAfter);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <Link to="/shop" className="learn-more-link" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back to Shop</span>
      </Link>

      <div className="hero-grid" style={{ alignItems: 'start' }}>
        <TiltCard
          maxTilt={5}
          style={{
            background: 'var(--surface-hi)',
            border: '1px solid var(--line)',
            borderRadius: 30,
            padding: '0.9rem',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: 22, display: 'block' }}
          />
        </TiltCard>

        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="veg-mark" title="Vegetarian product" />
              <span className="pill">{product.netWeight}</span>
              <span className="num" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                {product.sku}
              </span>
            </div>
            <LikeButton
              liked={liked}
              productName={product.name}
              onToggle={() => toggleWishlist(product.id)}
            />
          </div>

          <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.6rem' }}>
            {product.name}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)', margin: '0 0 1.25rem' }}>
            {product.description}
          </p>

          {!product.isComingSoon ? (
            <>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem', marginBottom: '0.35rem' }}>
                <NumberPop value={`₹${product.price * qty}`} style={{ fontSize: '2.1rem', fontWeight: 700 }} />
                {product.comparePrice && (
                  <span className="num" style={{ fontSize: '1.05rem', color: 'var(--ink-muted)', textDecoration: 'line-through' }}>
                    ₹{product.comparePrice * qty}
                  </span>
                )}
              </div>
              <p style={{ margin: '0 0 1.35rem', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Inclusive of all applicable taxes · {outOfStock ? 'Currently out of stock' : `${stock} available in sandbox inventory`}
              </p>

              {product.personalizableJar && (
                <div className="field-group" style={{ marginBottom: '1.25rem' }}>
                  <label htmlFor="pdp-jar-label" className="field-label">
                    Optional: “this jar belongs to _____” note
                  </label>
                  <DissolveInput
                    id="pdp-jar-label"
                    value={jarLabel}
                    onChange={setJarLabel}
                    placeholder="Write a name for the packing slip (max 24 chars)"
                  />
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div className="stepper" style={{ padding: '0.3rem' }}>
                  <button
                    type="button"
                    disabled={qty <= 1}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <NumberPop value={qty} className="stepper-val" />
                  <button
                    type="button"
                    disabled={qty >= Math.max(1, stock)}
                    onClick={() => setQty((q) => Math.min(Math.max(1, stock), q + 1))}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => handleAdd(false)}
                  className={`btn ${added ? 'btn-primary' : 'btn-lime'}`}
                  style={{ flex: '1 1 180px' }}
                >
                  <IconSwap swapped={added} first={<Plus size={17} />} second={<Check size={17} />} />
                  <TextStateSwap active={added} idleLabel="Add to Bag" activeLabel="Added to Bag!" />
                </button>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => {
                    handleAdd(false);
                    navigate('/checkout');
                  }}
                  className="btn btn-primary"
                >
                  <span>Buy Now</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <div className="panel-soft" style={{ marginBottom: '1.5rem' }}>
              <p style={{ margin: '0 0 0.85rem', fontWeight: 600 }}>
                This R&amp;D drop is not open for billing yet. Tell us which freeze-dried veggie you want next!
              </p>
              <Link to="/contact" className="btn btn-primary btn-sm">
                Vote via Contact Form
              </Link>
            </div>
          )}

          {/* Product Details Accordions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <PlusReveal defaultOpen title="Highlights & Pack Contents">
              <p style={{ margin: '0 0 0.5rem' }}>
                <strong>Inside the box:</strong> {product.packContents}
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                {product.highlights.map((h) => (
                  <li key={h} style={{ marginBottom: 4 }}>
                    {h}
                  </li>
                ))}
              </ul>
            </PlusReveal>

            <PlusReveal title="Ingredients, Allergens & Storage">
              <p style={{ margin: '0 0 0.45rem' }}>
                <strong>Ingredients:</strong> {product.ingredients}
              </p>
              <p style={{ margin: '0 0 0.45rem' }}>
                <strong>Allergens:</strong> {product.allergenInfo}
              </p>
              <p style={{ margin: '0 0 0.45rem' }}>
                <strong>Storage:</strong> {product.storage}
              </p>
              <p style={{ margin: 0 }}>
                <strong>Best Before:</strong> {product.shelfLife}
              </p>
            </PlusReveal>

            <PlusReveal title="Nutrition Panel Status (Compliance)">
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', marginBottom: '0.75rem', color: 'var(--warn-ink)' }}>
                <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{product.nutritionStatus}</span>
              </div>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Nutrient</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.nutritionPreview.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td className="num">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ margin: '0.75rem 0 0', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Country of Origin: {BUSINESS_INFO.countryOfOrigin} · FSSAI: {BUSINESS_INFO.fssaiNumber}
              </p>
            </PlusReveal>
          </div>
        </div>
      </div>
    </div>
  );
};
