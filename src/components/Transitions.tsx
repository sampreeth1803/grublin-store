import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Heart, Plus, X } from 'lucide-react';
import { assetUrl } from '../utils/assets';

/* 1. 3D TILT CARD */
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
}> = ({ children, className = '', style, maxTilt = 7 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [sheen, setSheen] = useState('radial-gradient(circle at 50% 50%, rgba(255,255,255,0.28), transparent 62%)');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0,-3px,0)`);
    setSheen(
      `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.34), transparent 58%)`,
    );
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ ...style, transform }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
      <span className="tilt-sheen" style={{ background: sheen }} aria-hidden="true" />
    </div>
  );
};

/* 2. NUMBER POP IN */
export const NumberPop: React.FC<{ value: string | number; className?: string; style?: React.CSSProperties }> = ({
  value,
  className = '',
  style,
}) => (
  <span key={String(value)} className={`num num-pop ${className}`} style={style}>
    {value}
  </span>
);

/* 3. TEXT STATE SWAP */
export const TextStateSwap: React.FC<{ active: boolean; idleLabel: string; activeLabel: string }> = ({
  active,
  idleLabel,
  activeLabel,
}) => (
  <span className="state-swap">
    <span className={active ? 'state-swap-exit-up' : 'state-swap-enter'} aria-hidden={active}>
      {idleLabel}
    </span>
    <span className={active ? 'state-swap-enter' : 'state-swap-exit-down'} aria-hidden={!active}>
      {activeLabel}
    </span>
  </span>
);

/* 4. CONFETTI BURST */
const CONFETTI_COLORS = ['#8CC63F', '#F5A623', '#D81E68', '#F26419', '#181611'];
export const ConfettiBurst: React.FC<{ triggerKey: number }> = ({ triggerKey }) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (triggerKey === 0) return;
    setActive(true);
    const t = window.setTimeout(() => setActive(false), 1650);
    return () => window.clearTimeout(t);
  }, [triggerKey]);

  if (!active) return null;

  const pieces = Array.from({ length: 34 }, (_, idx) => {
    const angle = (idx / 34) * Math.PI * 2 + (idx % 3) * 0.14;
    const dist = 120 + (idx % 5) * 48;
    const cx = `${Math.round(Math.cos(angle) * dist)}px`;
    const cy = `${Math.round(Math.sin(angle) * dist + 140)}px`;
    const cr = `${(idx % 2 === 0 ? 1 : -1) * (320 + idx * 14)}deg`;
    const cd = `${(1.0 + (idx % 4) * 0.14).toFixed(2)}s`;
    const color = CONFETTI_COLORS[idx % CONFETTI_COLORS.length];
    return { idx, cx, cy, cr, cd, color };
  });

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={`${triggerKey}-${p.idx}`}
          className="confetti-piece"
          style={
            {
              backgroundColor: p.color,
              '--cx': p.cx,
              '--cy': p.cy,
              '--cr': p.cr,
              '--cd': p.cd,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

/* 5. GUI PLUS REVEAL */
export const PlusReveal: React.FC<{
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  subtitle?: string;
}> = ({ title, subtitle, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useRef(`plus-${Math.random().toString(36).slice(2, 9)}`).current;

  return (
    <div
      className={`plus-reveal-item ${open ? 'is-open' : ''}`}
      style={{
        background: 'var(--surface-hi)',
        border: '1px solid var(--line)',
        borderRadius: 20,
        padding: '1.05rem 1.25rem',
        boxShadow: 'var(--shadow-xs)',
      }}
    >
      <button
        type="button"
        className="plus-reveal-btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span>
          <span className="font-display" style={{ display: 'block', fontSize: '1.08rem', fontWeight: 600 }}>
            {title}
          </span>
          {subtitle && (
            <span style={{ display: 'block', fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: 2 }}>
              {subtitle}
            </span>
          )}
        </span>
        <span className="plus-icon-badge" aria-hidden="true">
          <Plus size={18} strokeWidth={2.5} />
        </span>
      </button>
      <div id={panelId} className="plus-reveal-panel">
        <div className="plus-reveal-inner">
          <div style={{ paddingTop: '0.85rem', color: 'var(--ink-soft)', fontSize: '0.95rem' }}>{children}</div>
        </div>
      </div>
    </div>
  );
};

/* 6. ICON SWAP */
export const IconSwap: React.FC<{
  swapped: boolean;
  first: React.ReactNode;
  second: React.ReactNode;
}> = ({ swapped, first, second }) => (
  <span className="icon-swap" aria-hidden="true">
    <span className={swapped ? 'is-hidden' : 'is-shown'}>{first}</span>
    <span className={swapped ? 'is-shown' : 'is-hidden'}>{second}</span>
  </span>
);

/* 7. SUCCESS CHECK */
export const SuccessCheck: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <span className="success-check-wrap" style={{ width: size, height: size }} aria-hidden="true">
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 36 36" fill="none">
      <path
        className="success-check-path"
        d="M7 18.5L14.5 26L29 10"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

/* 8. AVATAR GROUP HOVER (Uses real Grublin brand badges — zero fake customer photos) */
const BRAND_BADGES = [
  { short: 'g', label: 'Grublin Lime', bg: '#8CC63F', fg: '#181611' },
  { short: 'M', label: 'Mango Cubes', bg: '#F5A623', fg: '#181611' },
  { short: 'A', label: 'Apple Slices', bg: '#D81E68', fg: '#FFFFFF' },
  { short: 'V', label: 'Veggies Soon', bg: '#F26419', fg: '#181611' },
];
export const AvatarGroupHover: React.FC = () => (
  <div className="avatar-group" role="list" aria-label="Grublin flavour lineup badges">
    {BRAND_BADGES.map((b) => (
      <button
        key={b.label}
        type="button"
        role="listitem"
        className="avatar-chip"
        style={{ background: b.bg, color: b.fg }}
        aria-label={b.label}
      >
        <span aria-hidden="true">{b.short}</span>
        <span className="avatar-tooltip" aria-hidden="true">
          {b.label}
        </span>
      </button>
    ))}
  </div>
);

/* 9. CARD STACK HOVER */
export const CardStackHover: React.FC<{ onExplore?: () => void }> = ({ onExplore }) => (
  <div
    className="card-stack"
    tabIndex={0}
    role="group"
    aria-label="Hover or focus to fan out Grublin flavour cards"
    onClick={onExplore}
    onKeyDown={(e) => {
      if ((e.key === 'Enter' || e.key === ' ') && onExplore) {
        e.preventDefault();
        onExplore();
      }
    }}
  >
    <div className="stack-card stack-card-1">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="pill pill-berry">Apple</span>
        <span className="veg-mark" title="Vegetarian" />
      </div>
      <img
        src={assetUrl('images/apple-jar.jpg')}
        alt="Grublin freeze-dried apple jar"
        style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 18 }}
      />
      <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
        Crisp Apple Slices
      </div>
    </div>

    <div className="stack-card stack-card-2">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="pill pill-mango">Mango</span>
        <span className="veg-mark" title="Vegetarian" />
      </div>
      <img
        src={assetUrl('images/mango-jar.jpg')}
        alt="Grublin freeze-dried mango jar"
        style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 18 }}
      />
      <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
        Golden Mango Cubes
      </div>
    </div>

    <div className="stack-card stack-card-3">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="pill pill-lime">Signature Duo</span>
        <span className="veg-mark" title="Vegetarian" />
      </div>
      <img
        src={assetUrl('images/hero-duo.jpg')}
        alt="Grublin apple and mango jars side by side"
        style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 18 }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
          Both Jars Together
        </span>
        <span className="num" style={{ fontWeight: 700, color: 'var(--lime-text)' }}>
          ₹349
        </span>
      </div>
    </div>
  </div>
);

/* 11. INPUT CLEAR WITH DISSOLVE */
export const DissolveInput: React.FC<{
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
  leadingIcon?: React.ReactNode;
}> = ({ id, value, onChange, placeholder, label, className = '', leadingIcon }) => {
  const [dissolving, setDissolving] = useState(false);

  const handleClear = () => {
    setDissolving(true);
    window.setTimeout(() => {
      onChange('');
      setDissolving(false);
    }, 200);
  };

  return (
    <div className={`dissolve-wrap ${dissolving ? 'is-dissolving' : ''} ${className}`}>
      {leadingIcon && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 14,
            color: 'var(--ink-muted)',
            display: 'inline-flex',
            pointerEvents: 'none',
          }}
        >
          {leadingIcon}
        </span>
      )}
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        className="field-input dissolve-input"
        style={{
          paddingLeft: leadingIcon ? '2.65rem' : undefined,
          paddingRight: value ? '2.8rem' : undefined,
        }}
      />
      {value && (
        <button
          type="button"
          className="dissolve-clear-btn"
          onClick={handleClear}
          aria-label="Clear input"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
};

/* 13. TEXT REVEAL */
export const TextReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  immediate?: boolean;
}> = ({ children, delayMs = 0, immediate = false }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const t = window.setTimeout(() => setVisible(true), delayMs);
      return () => window.clearTimeout(t);
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate, delayMs]);

  return (
    <span ref={ref} className={`text-reveal-mask ${visible ? 'is-visible' : ''}`}>
      <span className="text-reveal-inner" style={{ transitionDelay: `${delayMs}ms` }}>
        {children}
      </span>
    </span>
  );
};

/* 16. DROPDOWN MENU MORPH */
export interface MorphOption<T extends string> {
  value: T;
  label: string;
}
export function MorphDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: MorphOption<T>[];
  onChange: (value: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={wrapRef} className="morph-dd-wrap">
      <button
        type="button"
        className="btn btn-outline btn-sm"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${selected.label}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
          {label}:
        </span>
        <span>{selected.label}</span>
        <ChevronDown
          size={16}
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.25s var(--ease-bounce)',
          }}
        />
      </button>
      <div className={`morph-dd-panel ${open ? 'is-open' : ''}`} role="listbox" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            role="option"
            aria-selected={opt.value === value}
            className={`morph-dd-option ${opt.value === value ? 'is-selected' : ''}`}
            onClick={() => {
              onChange(opt.value);
              setOpen(false);
            }}
          >
            <span>{opt.label}</span>
            {opt.value === value && <Check size={16} />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 18. LIKE BUTTON */
export const LikeButton: React.FC<{
  liked: boolean;
  onToggle: () => void;
  productName: string;
}> = ({ liked, onToggle, productName }) => {
  const [popping, setPopping] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!liked) {
      setPopping(true);
      window.setTimeout(() => setPopping(false), 500);
    }
    onToggle();
  };

  return (
    <button
      type="button"
      className={`like-btn ${liked ? 'is-liked' : ''} ${popping ? 'is-popping' : ''}`}
      onClick={handleClick}
      aria-pressed={liked}
      aria-label={liked ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
    >
      <Heart size={19} fill={liked ? 'currentColor' : 'none'} strokeWidth={2.2} />
    </button>
  );
};

/* 20. CUSTOM CHECKBOX CHECK */
export const CustomCheckbox: React.FC<{
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
  error?: boolean;
  required?: boolean;
}> = ({ id, checked, onChange, children, error = false, required = false }) => (
  <label
    htmlFor={id}
    className={`custom-check-label ${error ? 'is-shaking' : ''}`}
    style={{
      padding: error ? '0.45rem 0.65rem' : undefined,
      borderRadius: error ? 12 : undefined,
      border: error ? '1.5px solid var(--berry)' : undefined,
    }}
  >
    <input
      id={id}
      type="checkbox"
      className="custom-check-input"
      checked={checked}
      required={required}
      onChange={(e) => onChange(e.target.checked)}
    />
    <span className="custom-check-box" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
        <path
          d="M3.5 9.5L7.3 13.3L14.5 5.5"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <span style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', lineHeight: 1.5 }}>{children}</span>
  </label>
);
