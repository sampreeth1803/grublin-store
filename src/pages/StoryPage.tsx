import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { TextReveal, TiltCard } from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { assetUrl } from '../utils/assets';

export const StoryPage: React.FC = () => (
  <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
    <div className="hero-grid" style={{ marginBottom: '3.5rem' }}>
      <div>
        <span className="pill pill-lime" style={{ marginBottom: '0.8rem' }}>
          <MapPin size={14} aria-hidden="true" />
          <span>Bengaluru, Karnataka</span>
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.6rem)', marginBottom: '1.1rem' }}>
          <TextReveal immediate>
            Building a snack brand <span className="highlight-lime">from scratch.</span>
          </TextReveal>
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)', margin: '0 0 1rem' }}>
          Grublin started on Instagram (<strong className="num">@grublin.in</strong>) with a simple idea: fresh fruit bruises in backpacks, gets sticky on commutes, and rarely scratches the crunchy snack itch.
        </p>
        <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)', margin: '0 0 1.65rem' }}>
          So we packed freeze-dried mango cubes and crisp apple slices into clear, resealable jars you can label with your own name. Next up in our kitchen experiments: crunchy freeze-dried vegetables.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link to="/shop" className="btn btn-primary">
            <span>Shop the Jars</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <span>Follow the Journey</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <TiltCard
        maxTilt={6}
        style={{
          background: 'var(--surface-hi)',
          padding: '0.85rem',
          borderRadius: 32,
          border: '1px solid var(--line)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <img
          src={assetUrl('images/story-flatlay.jpg')}
          alt="Fresh mango and apple beside freeze-dried cubes, slices, and open clear Grublin jars"
          style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 24, display: 'block' }}
        />
      </TiltCard>
    </div>

    <div className="grid-3">
      <div className="panel">
        <span className="num" style={{ color: 'var(--lime-text)', fontWeight: 700 }}>
          01
        </span>
        <h2 className="font-display" style={{ fontSize: '1.45rem', margin: '0.35rem 0 0.5rem' }}>
          Simple, Recognisable Food
        </h2>
        <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
          Actual mango cubes and skin-on apple slices — clearly labelled with FSSAI vegetarian marks and honest product descriptions.
        </p>
      </div>
      <div className="panel">
        <span className="num" style={{ color: 'var(--mango-text)', fontWeight: 700 }}>
          02
        </span>
        <h2 className="font-display" style={{ fontSize: '1.45rem', margin: '0.35rem 0 0.5rem' }}>
          From DM Orders to Real Store
        </h2>
        <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
          No more waiting for someone to read a DM to get a price or share an address. Order, verify, track, and receive receipts right here.
        </p>
      </div>
      <div className="panel">
        <span className="num" style={{ color: 'var(--berry-text)', fontWeight: 700 }}>
          03
        </span>
        <h2 className="font-display" style={{ fontSize: '1.45rem', margin: '0.35rem 0 0.5rem' }}>
          Zero Dark Patterns
        </h2>
        <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
          No fake urgency timers, no invented 5-star reviews, no hidden tracking pixels. Just clean e-commerce and crunchy fruit.
        </p>
      </div>
    </div>
  </div>
);
