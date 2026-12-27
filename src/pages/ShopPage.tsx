import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { DissolveInput, MorphDropdown, MorphOption } from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { ProductCategory } from '../types/store';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name';

const SORT_OPTIONS: MorphOption<SortMode>[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A–Z' },
];

const CATEGORY_TABS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: 'All Items' },
  { id: 'jars', label: 'Single Jars' },
  { id: 'combos', label: 'Value Combos' },
  { id: 'coming-soon', label: 'Coming Soon' },
];

export const ShopPage: React.FC = () => {
  const { products } = useStore();
  const [category, setCategory] = useState<ProductCategory>('all');
  const [sort, setSort] = useState<SortMode>('featured');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  // Brief tactile skeleton loader & reveal on filter/sort changes (#12)
  useEffect(() => {
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 260);
    return () => window.clearTimeout(t);
  }, [category, sort]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => (a.isComingSoon ? 1 : b.isComingSoon ? -1 : a.price - b.price));
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => (a.isComingSoon ? 1 : b.isComingSoon ? -1 : b.price - a.price));
    } else if (sort === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [products, category, sort, search]);

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4rem)' }}>
      <div style={{ maxWidth: 660, marginBottom: '2rem' }}>
        <span className="pill pill-lime" style={{ marginBottom: '0.7rem' }}>
          Shop Grublin
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.3rem)', marginBottom: '0.6rem' }}>
          Freeze-dried fruit jars
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-soft)', fontSize: '1.03rem' }}>
          Prices in INR, inclusive of applicable taxes. Free shipping automatically unlocks above{' '}
          <strong className="num">₹{BUSINESS_INFO.freeShippingThreshold}</strong>.
        </p>
      </div>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }} role="tablist" aria-label="Filter snacks by category">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              onClick={() => setCategory(tab.id)}
              className={`btn btn-sm ${category === tab.id ? 'btn-primary' : 'btn-soft'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', flex: '1 1 300px', justifyContent: 'flex-end' }}>
          <div style={{ flex: '1 1 220px', maxWidth: 320 }}>
            <DissolveInput
              value={search}
              onChange={setSearch}
              placeholder="Search mango, apple, duo..."
              label="Search products"
              leadingIcon={<Search size={17} />}
            />
          </div>
          <MorphDropdown label="Sort" value={sort} options={SORT_OPTIONS} onChange={setSort} />
        </div>
      </div>

      {/* Skeleton Loader & Reveal (#12) */}
      {loading ? (
        <div className="grid-4" aria-busy="true" aria-label="Loading products">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              style={{
                background: 'var(--surface-hi)',
                border: '1px solid var(--line)',
                borderRadius: 26,
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <div className="skeleton" style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 20 }} />
              <div className="skeleton" style={{ width: '45%', height: 14 }} />
              <div className="skeleton" style={{ width: '82%', height: 22 }} />
              <div className="skeleton" style={{ width: '100%', height: 34 }} />
              <div className="skeleton" style={{ width: '100%', height: 42, borderRadius: 999 }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            No matching jars found
          </h2>
          <p style={{ color: 'var(--ink-soft)', margin: '0 0 1.25rem' }}>
            Try clearing your search or switching back to “All Items”.
          </p>
          <button
            type="button"
            className="btn btn-lime"
            onClick={() => {
              setSearch('');
              setCategory('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-4 reveal-content">
          {filtered.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      )}

      {/* Label verification transparency note */}
      <p style={{ marginTop: '2.5rem', fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
        * Before taking live commercial orders, confirm final Apple jar net weight, ingredients, Best Before duration, and FSSAI lab-tested nutrition table against your printed batch labels.
      </p>
    </div>
  );
};
