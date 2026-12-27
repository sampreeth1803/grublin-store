import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, Package, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import {
  AvatarGroupHover,
  CardStackHover,
  DissolveInput,
  PlusReveal,
  TextReveal,
  TiltCard,
} from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';
import { FAQ_ITEMS } from '../data/products';
import { assetUrl } from '../utils/assets';

export const HomePage: React.FC = () => {
  const { products, addToCart } = useStore();
  const navigate = useNavigate();
  const [jarName, setJarName] = useState('');

  const featured = products.slice(0, 4);

  const handleAddPersonalized = (e: React.FormEvent) => {
    e.preventDefault();
    addToCart('mango-apple-duo', 1, jarName.trim() || undefined, true);
  };

  return (
    <div>
      {/* HERO */}
      <section className="organic-shimmer" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 5rem)' }}>
        <div className="container hero-grid">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span className="pill pill-lime">
                <Sparkles size={14} aria-hidden="true" />
                <span>Bengaluru · Small-Batch Fruit Snacks</span>
              </span>
              <span className="pill">
                <span className="veg-mark" aria-hidden="true" />
                <span>Vegetarian</span>
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.55rem, 5.5vw, 4.45rem)',
                fontWeight: 700,
                marginBottom: '1.15rem',
                lineHeight: 1.07,
              }}
            >
              <TextReveal immediate delayMs={0}>
                Real fruit,
              </TextReveal>{' '}
              <br />
              <TextReveal immediate delayMs={120}>
                now with a <span className="shimmer-text">serious crunch.</span>
              </TextReveal>
            </h1>

            <p style={{ fontSize: 'clamp(1.04rem, 1.4vw, 1.18rem)', color: 'var(--ink-soft)', maxWidth: '50ch', margin: '0 0 1.65rem' }}>
              We started <strong>Grublin</strong> in Bengaluru to turn everyday fruit into light, crunchy snack jars you can actually toss in your bag. Skip the Instagram DM queue and order directly online.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.65rem' }}>
              <button
                type="button"
                onClick={() => addToCart('mango-apple-duo', 1, undefined, true)}
                className="btn btn-primary"
              >
                <span>Order Mango + Apple Duo — ₹349</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <Link to="/shop" className="learn-more-link" style={{ marginLeft: '0.35rem' }}>
                <span>Browse all jars</span>
                <span className="learn-arrow" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
              <AvatarGroupHover />
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', lineHeight: 1.35 }}>
                <strong style={{ color: 'var(--ink)', display: 'block' }}>Mango · Apple · Veggies Soon</strong>
                <span>Free shipping above ₹{BUSINESS_INFO.freeShippingThreshold}</span>
              </div>
            </div>
          </div>

          <TiltCard
            maxTilt={7}
            style={{
              position: 'relative',
              borderRadius: 34,
              background: 'var(--surface-hi)',
              padding: '0.9rem',
              border: '1px solid var(--line)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <img
              src={assetUrl('images/hero-duo.jpg')}
              alt="Two clear Grublin freeze-dried snack jars side by side: apple slices on the left and golden mango cubes on the right"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                objectFit: 'cover',
                borderRadius: 26,
                display: 'block',
              }}
            />
            <div
              className="float-gentle"
              style={{
                position: 'absolute',
                top: 22,
                left: 22,
                background: 'var(--surface-hi)',
                border: '1px solid var(--line)',
                borderRadius: 999,
                padding: '0.4rem 0.85rem',
                fontWeight: 700,
                fontSize: '0.82rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <span style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--berry)' }} aria-hidden="true" />
              <span>Apple Slices</span>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 22,
                right: 22,
                background: 'var(--ink)',
                color: 'var(--surface-hi)',
                borderRadius: 999,
                padding: '0.42rem 0.9rem',
                fontWeight: 700,
                fontSize: '0.82rem',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              Mango Cubes · 25g Jar
            </div>
          </TiltCard>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div
        className="marquee-wrap"
        style={{ background: 'var(--ink)', color: 'var(--lime-bright)', paddingBlock: '0.85rem', overflow: 'hidden' }}
        aria-label="Brand highlights"
      >
        <div className="marquee-track font-display" style={{ gap: '2.25rem', fontSize: '1.08rem', fontWeight: 600 }}>
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <React.Fragment key={loopIdx}>
              <span>FREEZE-DRIED MANGO</span>
              <span aria-hidden="true">✦</span>
              <span>CRISP APPLE SLICES</span>
              <span aria-hidden="true">✦</span>
              <span>RESEALABLE CLEAR JARS</span>
              <span aria-hidden="true">✦</span>
              <span>BUILT IN BENGALURU</span>
              <span aria-hidden="true">✦</span>
              <span>ZERO THIRD-PARTY TRACKERS</span>
              <span aria-hidden="true">✦</span>
              <span>PAN-INDIA DISPATCH</span>
              <span aria-hidden="true">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="container" style={{ paddingBlock: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="pill pill-mango" style={{ marginBottom: '0.65rem' }}>
              The Jar Lineup
            </span>
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)' }}>
              <TextReveal>Pick your crunch</TextReveal>
            </h2>
          </div>
          <Link to="/shop" className="learn-more-link">
            <span>View full shop &amp; R&amp;D drops</span>
            <span className="learn-arrow" aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          </Link>
        </div>

        <div className="grid-4">
          {featured.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* CARD STACK HOVER + TRUST STRIP */}
      <section style={{ background: 'var(--surface)', borderBlock: '1px solid var(--line)', paddingBlock: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <div className="container hero-grid">
          <div>
            <span className="pill pill-lime" style={{ marginBottom: '0.75rem' }}>
              Hover or tap to fan out
            </span>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.95rem, 3.8vw, 2.75rem)', marginBottom: '1rem' }}>
              Why clear <span className="highlight-lime">resealable jars</span> beat flimsy pouches
            </h2>
            <p style={{ color: 'var(--ink-soft)', margin: '0 0 1.5rem', maxWidth: '50ch' }}>
              Freeze-dried fruit is super delicate and light. Packing it in a sturdy clear jar with a snap-on white lid helps prevent crushing in your bag and lets you see the real mango cubes and apple slices before you even open it.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.9rem' }}>
              <div className="panel" style={{ padding: '1rem 1.15rem', boxShadow: 'none' }}>
                <Package size={22} color="var(--lime-text)" style={{ marginBottom: 6 }} aria-hidden="true" />
                <h3 className="font-display" style={{ fontSize: '1.08rem', marginBottom: 4 }}>Built to reseal</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>Snap the lid back shut to help lock out humidity between snack breaks.</p>
              </div>
              <div className="panel" style={{ padding: '1rem 1.15rem', boxShadow: 'none' }}>
                <Truck size={22} color="var(--mango-text)" style={{ marginBottom: 6 }} aria-hidden="true" />
                <h3 className="font-display" style={{ fontSize: '1.08rem', marginBottom: 4 }}>Verified dispatch</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>Every order verifies contact &amp; payment status before packing in Bengaluru.</p>
              </div>
              <div className="panel" style={{ padding: '1rem 1.15rem', boxShadow: 'none' }}>
                <ShieldCheck size={22} color="var(--berry-text)" style={{ marginBottom: 6 }} aria-hidden="true" />
                <h3 className="font-display" style={{ fontSize: '1.08rem', marginBottom: 4 }}>Honest labels</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>No fake reviews, no made-up awards, and clear ingredient disclosures.</p>
              </div>
            </div>
          </div>

          <CardStackHover onExplore={() => navigate('/shop')} />
        </div>
      </section>

      {/* INTERACTIVE "THIS JAR BELONGS TO ___" PERSONALIZER */}
      <section className="container" style={{ paddingBlock: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <div
          className="panel"
          style={{
            background: 'linear-gradient(135deg, var(--surface-mango) 0%, var(--surface-hi) 48%, var(--surface-apple) 100%)',
            borderRadius: 34,
            padding: 'clamp(1.75rem, 4.5vw, 3.25rem)',
          }}
        >
          <div className="hero-grid" style={{ gap: '2.25rem' }}>
            <div>
              <span className="pill pill-berry" style={{ marginBottom: '0.75rem' }}>
                Signature Label Detail
              </span>
              <h2 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.6rem)', marginBottom: '0.75rem' }}>
                Claim your jar before someone else does.
              </h2>
              <p style={{ color: 'var(--ink-soft)', margin: '0 0 1.4rem' }}>
                Every real Grublin jar label includes a blank line reading <em>“this jar belongs to _____”</em>. Type a name below and we will attach it as a note for the packing team on your Duo Jar order.
              </p>

              <form onSubmit={handleAddPersonalized} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <div style={{ flex: '1 1 220px' }}>
                  <DissolveInput
                    id="home-jar-label"
                    value={jarName}
                    onChange={setJarName}
                    placeholder="Type a name (e.g. Ananya)"
                    label="Name for your jar label"
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  <span>Add Personalized Duo</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Live label sticker preview */}
            <TiltCard
              maxTilt={8}
              style={{
                background: '#ffffff',
                borderRadius: 24,
                padding: '1.75rem 1.85rem',
                border: '2px dashed var(--line-strong)',
                boxShadow: 'var(--shadow-md)',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span className="veg-mark" title="Vegetarian" />
                <span className="num" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                  LIVE LABEL PREVIEW
                </span>
              </div>
              <div
                className="font-display"
                style={{ fontSize: '2.4rem', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1 }}
                aria-hidden="true"
              >
                <span style={{ color: '#5b8b14' }}>g</span>
                <span style={{ color: '#8c7b0e' }}>r</span>
                <span style={{ color: '#c81d6b' }}>u</span>
                <span style={{ color: '#d8510f' }}>b</span>
                <span style={{ color: '#5c8e18' }}>l</span>
                <span style={{ color: '#a86b00' }}>i</span>
                <span style={{ color: '#d41862' }}>n</span>
              </div>
              <p style={{ margin: '0.55rem 0 1rem', fontWeight: 800, fontSize: '0.88rem', letterSpacing: '0.06em', color: 'var(--ink-soft)' }}>
                FREEZE-DRIED MANGO &amp; APPLE
              </p>
              <div style={{ fontSize: '1.05rem', color: 'var(--ink)', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 600 }}>this jar belongs to</span>
                <span
                  className="font-display"
                  style={{
                    minWidth: 130,
                    borderBottom: '2.5px solid var(--ink)',
                    paddingInline: 8,
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: jarName.trim() ? 'var(--berry-text)' : 'var(--ink-muted)',
                  }}
                >
                  {jarName.trim() || 'your name'}
                </span>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* EDITORIAL FRESH -> CRUNCH STORY + GUI PLUS REVEAL */}
      <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <div className="hero-grid">
          <TiltCard
            maxTilt={5}
            style={{
              background: 'var(--surface-hi)',
              padding: '0.8rem',
              borderRadius: 30,
              border: '1px solid var(--line)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <img
              src={assetUrl('images/story-flatlay.jpg')}
              alt="Overhead flat-lay comparing a fresh mango and fresh apple with crisp freeze-dried mango cubes and apple slices beside open clear jars"
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 22, display: 'block' }}
            />
          </TiltCard>

          <div>
            <span className="pill pill-lime" style={{ marginBottom: '0.65rem' }}>
              Inside the Jar
            </span>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.6rem)', marginBottom: '1rem' }}>
              Tap the <span className="sr-only">plus button</span><span aria-hidden="true">+</span> to peek inside
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PlusReveal defaultOpen title="01 · Ripe Fruit Prep" subtitle="Mango cubes & thin-cut apple slices">
                We start with recognisable fruit pieces — bright golden mango cubes and skin-on apple slices — never mystery powders or flattened fruit leather.
              </PlusReveal>
              <PlusReveal title="02 · Vacuum Freeze-Drying" subtitle="Moisture out, crunch in">
                Freeze-drying removes water while keeping the fruit airy, porous, and crisp. That is why every jar feels featherlight compared to fresh fruit weight.
              </PlusReveal>
              <PlusReveal title="03 · Sealed Jar Packing" subtitle="Bengaluru small-batch fulfilment">
                Each jar is packed cleanly, checked against our pre-ship sealing and vegetarian-mark checklist, and assigned a tracked courier once payment is verified.
              </PlusReveal>
            </div>
          </div>
        </div>
      </section>

      {/* HONEST EARLY-STAGE COMMUNITY SECTION (NO FAKE REVIEWS!) */}
      <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <div
          className="panel-soft"
          style={{
            borderRadius: 32,
            padding: 'clamp(1.75rem, 4vw, 3rem)',
            textAlign: 'center',
          }}
        >
          <span className="pill pill-info" style={{ marginBottom: '0.85rem' }}>
            Transparent Brand Note — Zero Fake Reviews
          </span>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.45rem)', marginBottom: '0.75rem' }}>
            We are building Grublin from scratch in Bengaluru.
          </h2>
          <p style={{ maxWidth: '58ch', margin: '0 auto 1.5rem', color: 'var(--ink-soft)' }}>
            We refuse to put fake 5-star reviews or inflated customer counts on our website. We are a real early-stage brand sharing our journey publicly on Instagram. Tried a jar? Send us your honest feedback and help shape our upcoming veggie crunch line!
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Follow {BUSINESS_INFO.instagramHandle}</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <Link to="/contact" className="btn btn-outline">
              Share Honest Feedback
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ (GUI Plus Reveal) */}
      <section className="container" style={{ maxWidth: 820, paddingBottom: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.85rem' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.5rem)', marginBottom: '0.45rem' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
            Straight answers on our jars, shipping, payments, and safety.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {FAQ_ITEMS.map((item, idx) => (
            <PlusReveal key={item.q} title={item.q} defaultOpen={idx === 0}>
              {item.a}
            </PlusReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
