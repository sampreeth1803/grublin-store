import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export const WishlistPage: React.FC = () => {
  const { wishlist, products } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4rem)' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="pill pill-berry" style={{ marginBottom: '0.7rem' }}>
          <Heart size={14} fill="currentColor" aria-hidden="true" />
          <span>Saved on this device</span>
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', marginBottom: '0.45rem' }}>
          Your Wishlist
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
          Stored privately in your browser’s local storage — never sent to ad networks.
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            Nothing saved yet
          </h2>
          <p style={{ color: 'var(--ink-soft)', margin: '0 0 1.4rem' }}>
            Tap the heart icon on any Grublin jar to bookmark it here.
          </p>
          <Link to="/shop" className="btn btn-lime">
            Explore Jars
          </Link>
        </div>
      ) : (
        <div className="grid-4">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};
