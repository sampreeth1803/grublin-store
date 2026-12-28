import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types/store';
import { IconSwap, LikeButton, TextStateSwap, TiltCard } from './Transitions';

const ACCENT_BG: Record<Product['accent'], string> = {
  mango: 'var(--surface-mango)',
  apple: 'var(--surface-apple)',
  lime: 'var(--surface-lime)',
  tangerine: 'var(--surface-tangerine)',
};

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, inventory, wishlist, toggleWishlist } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const stock = inventory[product.id] ?? 0;
  const liked = wishlist.includes(product.id);
  const isOutOfStock = !product.isComingSoon && stock <= 0;

  const handleAdd = () => {
    addToCart(product.id, 1, undefined, false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1250);
  };

  return (
    <TiltCard
      maxTilt={5}
      style={{
        background: 'var(--surface-hi)',
        border: '1px solid var(--line)',
        borderRadius: 26,
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem',
        boxShadow: 'var(--shadow-sm)',
        height: '100%',
      }}
    >
      <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', background: ACCENT_BG[product.accent] }}>
        <Link to={`/product/${product.slug}`} aria-label={`View details for ${product.name}`} style={{ display: 'block' }}>
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
          />
        </Link>

        {product.badge && (
          <span
            className={`pill ${product.isComingSoon ? 'pill-info' : product.accent === 'apple' ? 'pill-berry' : 'pill-dark'}`}
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              maxWidth: 'calc(100% - 68px)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            {product.badge}
          </span>
        )}

        <div style={{ position: 'absolute', top: 10, right: 10 }}>
          <LikeButton
            liked={liked}
            productName={product.name}
            onToggle={() => toggleWishlist(product.id)}
          />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
            <span className="veg-mark" title="Vegetarian product" />
            <span>{product.netWeight}</span>
          </span>
          <span className="num" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            {product.sku}
          </span>
        </div>

        <Link to={`/product/${product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
          <h3 className="font-display" style={{ fontSize: '1.3rem', marginTop: 2 }}>
            {product.name}
          </h3>
        </Link>
        <p style={{ margin: 0, color: 'var(--ink-soft)', fontSize: '0.92rem', flex: 1 }}>
          {product.tagline}
        </p>

        {/* Honest live inventory status (NO fake scarcity!) */}
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', fontWeight: 700, color: isOutOfStock ? 'var(--berry-text)' : 'var(--lime-text)' }}>
          {product.isComingSoon
            ? 'In R&D — not billed yet'
            : isOutOfStock
              ? 'Out of stock in sandbox inventory'
              : stock <= 5
                ? `Low stock (${stock} left in inventory)`
                : `In stock (${stock} available)`}
        </p>
      </div>

      {product.isComingSoon ? (
        <Link to={`/product/${product.slug}`} className="btn btn-soft" style={{ width: '100%' }}>
          <span>Preview R&amp;D Drop</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', paddingTop: '0.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.45rem' }}>
            <span className="num" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
              ₹{product.price}
            </span>
            {product.comparePrice && (
              <span className="num" style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', textDecoration: 'line-through' }}>
                ₹{product.comparePrice}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleAdd}
            className={`btn btn-sm ${justAdded ? 'btn-primary' : 'btn-lime'}`}
            style={{ minHeight: 42, paddingInline: '0.85rem', flex: '1 1 128px', maxWidth: '100%' }}
            aria-label={`Add ${product.name} to shopping bag`}
          >
            <IconSwap swapped={justAdded} first={<Plus size={16} />} second={<Check size={16} />} />
            <TextStateSwap active={justAdded} idleLabel="Add to Bag" activeLabel="Added!" />
          </button>
        </div>
      )}
    </TiltCard>
  );
};
