import { useState, useEffect } from 'react';
import { ChefHat, ArrowRight, Scale, RefreshCw, ShieldCheck, Percent, Sun, Moon, Sparkles } from 'lucide-react';

interface Props {
  onEnter: () => void;
  isDark: boolean;
  toggleDark: () => void;
}

const FLOAT_WORDS = [
  'flour', 'butter', 'vanilla', 'salt', 'eggs',
  'sugar', 'yeast', 'cream', 'saffron', 'olive oil',
  'paprika', 'thyme', 'cardamom', 'miso', 'tahini',
];

const FEATURES = [
  {
    icon: Scale,
    label: '01',
    title: 'Mathematically precise scaling',
    desc: 'Every quantity is recalculated using culinary-aware algorithms. Non-linear ingredients like baking powder scale correctly — never just by multiplication.',
    color: 'var(--color-accent)',
    bg: 'var(--color-accent-light)',
  },
  {
    icon: RefreshCw,
    label: '02',
    title: 'Intelligent substitutions',
    desc: 'Out of an ingredient? The engine suggests the best substitutes ranked by culinary compatibility, with automatic quantity adjustments.',
    color: 'var(--color-secondary)',
    bg: 'var(--color-secondary-light)',
  },
  {
    icon: ShieldCheck,
    label: '03',
    title: 'Dietary-aware suggestions',
    desc: 'Set your dietary preferences once — vegan, gluten-free, nut-free — and every substitution suggestion filters automatically.',
    color: 'var(--color-gold)',
    bg: 'var(--color-gold-light)',
  },
  {
    icon: Percent,
    label: '04',
    title: "Baker's percentage mode",
    desc: "Scale ingredients relative to flour weight for professional-level precision. A tool borrowed from bakeries, now in your browser.",
    color: '#9b7ec8',
    bg: 'rgba(155,126,200,0.12)',
  },
];

const STATS = [
  { value: '200+', label: 'max servings' },
  { value: '60+', label: 'ingredient types' },
  { value: '5', label: 'dietary filters' },
  { value: '∞', label: 'recipe possibilities' },
];

export default function LandingPage({ onEnter, isDark, toggleDark }: Props) {
  const [floatItems] = useState(() =>
    FLOAT_WORDS.map((word, i) => ({
      word,
      top: `${8 + (i * 19) % 78}%`,
      left: `${4 + (i * 14) % 85}%`,
      delay: `${(i * 0.5) % 4}s`,
      duration: `${14 + (i * 2.1) % 10}s`,
    }))
  );

  const [statsVisible, setStatsVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const btnBase: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
    border: 'none', cursor: 'pointer',
    fontFamily: 'Outfit, system-ui, sans-serif',
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-surface-dim)', overflowX: 'hidden' }}>

      {/* ── NAV ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem',
          height: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div style={{
              width: '2.2rem', height: '2.2rem', borderRadius: '50%',
              background: 'var(--color-accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <ChefHat size={16} strokeWidth={2} color="#fff" />
            </div>
            <div>
              <div style={{
                fontFamily: 'Cormorant Garamond, Georgia, serif',
                fontSize: '1.15rem', fontWeight: 600,
                color: 'var(--color-text-primary)', letterSpacing: '-0.01em', lineHeight: 1,
              }}>
                Algorithmic Cook
              </div>
              <div style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.14em',
                color: 'var(--color-text-faint)', marginTop: '2px',
              }}>
                Ingredient Engine
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={toggleDark}
              title={isDark ? 'Light mode' : 'Dark mode'}
              style={{
                ...btnBase,
                width: '2.2rem', height: '2.2rem', borderRadius: '0.5rem',
                background: 'var(--color-surface-muted)',
                color: 'var(--color-text-muted)',
                justifyContent: 'center',
              }}
            >
              {isDark ? <Sun size={15} strokeWidth={2} /> : <Moon size={15} strokeWidth={2} />}
            </button>
            <button
              onClick={onEnter}
              style={{
                ...btnBase,
                padding: '0.5rem 1.1rem', borderRadius: '0.5rem',
                background: 'var(--color-text-primary)', color: 'var(--color-surface)',
                fontSize: '0.85rem', fontWeight: 500,
              }}
            >
              Open App <ArrowRight size={13} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        minHeight: 'calc(100vh - 4rem)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '5rem 1.5rem 7rem',
        textAlign: 'center',
        overflow: 'hidden',
      }}>

        {/* LAYER 0 — floating words (behind everything) */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        }}>
          {floatItems.map((item, i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                top: item.top, left: item.left,
                fontFamily: 'DM Mono, monospace',
                fontSize: '10px', letterSpacing: '0.06em',
                textTransform: 'lowercase',
                color: 'var(--color-text-primary)',
                opacity: 0.05,
                userSelect: 'none',
                whiteSpace: 'nowrap',
                animation: `lp-float ${item.duration} ${item.delay} ease-in-out infinite alternate`,
              }}
            >
              {item.word}
            </span>
          ))}
        </div>

        {/* LAYER 1 — soft radial glow (behind text) */}
        <div aria-hidden style={{
          position: 'absolute', top: '35%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px', height: '700px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,132,122,0.07) 0%, transparent 65%)',
          zIndex: 0, pointerEvents: 'none',
        }} />

        {/* LAYER 2 — hero content */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Eyebrow badge */}
          <div className="animate-fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
            padding: '0.3rem 0.85rem', borderRadius: '999px',
            background: 'var(--color-accent-light)',
            border: '1px solid var(--color-accent)',
            marginBottom: '2.5rem',
          }}>
            <Sparkles size={10} color="var(--color-accent)" strokeWidth={2.5} />
            <span style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '10px', textTransform: 'uppercase',
              letterSpacing: '0.12em', color: 'var(--color-accent)',
            }}>
              Smart Ingredient Scaling Engine
            </span>
          </div>

          {/* Headline line 1 — bold upright */}
          <div
            className="animate-fade-up stagger-1"
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(3.2rem, 7vw, 6.5rem)',
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              color: 'var(--color-text-primary)',
              marginBottom: '0.15em',
            }}
          >
            Cook any recipe,
          </div>

          {/* Headline line 2 — italic, single solid color (no gradient to avoid bleed-through) */}
          <div
            className="animate-fade-up stagger-2"
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(3.2rem, 7vw, 6.5rem)',
              fontWeight: 600,
              fontStyle: 'italic',
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              color: 'var(--color-accent)',
              marginBottom: '2rem',
            }}
          >
            exactly your way.
          </div>

          {/* Subtext */}
          <p
            className="animate-fade-up stagger-3"
            style={{
              fontFamily: 'Outfit, system-ui, sans-serif',
              fontSize: '1.05rem', lineHeight: 1.75,
              color: 'var(--color-text-muted)',
              maxWidth: '480px', margin: '0 auto 3rem',
            }}
          >
            Paste a recipe. Scale to any serving size. Swap ingredients
            you don't have. The math is done for you — down to the last gram.
          </p>

          {/* CTA */}
          <div className="animate-fade-up stagger-4" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '1rem', flexWrap: 'wrap',
          }}>
            <button
              id="hero-cta"
              onClick={onEnter}
              style={{
                ...btnBase,
                padding: '0.95rem 2.2rem', borderRadius: '0.75rem',
                background: 'var(--color-accent)', color: '#fff',
                fontSize: '1rem', fontWeight: 600,
                boxShadow: '0 6px 24px rgba(201,132,122,0.38)',
                transition: 'transform 200ms ease, box-shadow 200ms ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 32px rgba(201,132,122,0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(201,132,122,0.38)';
              }}
            >
              Start Scaling
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>
            <div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: 'var(--color-text-faint)', letterSpacing: '0.04em' }}>
                No account · No cost
              </div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: 'var(--color-text-faint)', letterSpacing: '0.04em' }}>
                Runs entirely in your browser
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: '2.5rem', left: '50%',
          transform: 'translateX(-50%)', zIndex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        }}>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-faint)' }}>
            scroll
          </div>
          <div style={{ width: '1px', height: '2.5rem', background: 'linear-gradient(to bottom, var(--color-border-strong), transparent)' }} />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: '2.5rem 1.5rem',
      }}>
        <div style={{
          maxWidth: '900px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '1rem',
              borderRight: i < STATS.length - 1 ? '1px solid var(--color-border)' : 'none',
            }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, Georgia, serif',
                fontSize: '3rem', fontWeight: 700,
                letterSpacing: '-0.04em', lineHeight: 1,
                color: 'var(--color-accent)',
                opacity: statsVisible ? 1 : 0,
                transform: statsVisible ? 'translateY(0)' : 'translateY(8px)',
                transition: `opacity 600ms ${i * 100}ms ease, transform 600ms ${i * 100}ms ease`,
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '9px', textTransform: 'uppercase',
                letterSpacing: '0.12em', color: 'var(--color-text-faint)',
                marginTop: '0.4rem',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES — editorial alternating ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '7rem 1.5rem' }}>
        <div style={{ marginBottom: '5rem' }}>
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--color-text-faint)', marginBottom: '1rem' }}>
            What it does
          </p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
            fontWeight: 600, letterSpacing: '-0.03em',
            color: 'var(--color-text-primary)',
            lineHeight: 1.1, maxWidth: '580px',
          }}>
            A complete engine for{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>precise</span>{' '}
            cooking.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className={`animate-fade-up stagger-${Math.min(i + 1, 5)}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '3rem', alignItems: 'center',
                }}
              >
                {/* Visual card */}
                <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                  <div style={{
                    borderRadius: '1.25rem',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    padding: '2.5rem',
                    position: 'relative', overflow: 'hidden',
                    minHeight: '160px',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'flex-start', gap: '1.25rem',
                  }}>
                    {/* Ghost number */}
                    <div style={{
                      position: 'absolute', bottom: '-1rem', right: '1rem',
                      fontFamily: 'Cormorant Garamond, Georgia, serif',
                      fontSize: '7rem', fontWeight: 800,
                      color: f.color, opacity: 0.08,
                      lineHeight: 1, letterSpacing: '-0.06em',
                      userSelect: 'none', pointerEvents: 'none',
                    }}>
                      {f.label}
                    </div>
                    <div style={{
                      width: '2.75rem', height: '2.75rem', borderRadius: '0.65rem',
                      background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={18} color={f.color} strokeWidth={1.75} />
                    </div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', color: f.color }}>
                      Feature {f.label}
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-faint)', marginBottom: '0.75rem' }}>
                    {f.label}
                  </div>
                  <h3 style={{
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)',
                    fontWeight: 600, letterSpacing: '-0.02em',
                    color: 'var(--color-text-primary)', lineHeight: 1.2,
                    marginBottom: '1rem',
                  }}>
                    {f.title}
                  </h3>
                  <p style={{ fontFamily: 'Outfit, system-ui, sans-serif', fontSize: '0.95rem', lineHeight: 1.75, color: 'var(--color-text-muted)' }}>
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── PULL QUOTE ── */}
      <section style={{
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: '6rem 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ width: '2.5rem', height: '2px', background: 'var(--color-accent)', margin: '0 auto 2.5rem' }} />
          <blockquote style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            fontSize: 'clamp(1.6rem, 3vw, 2.6rem)',
            fontStyle: 'italic', fontWeight: 400,
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
            lineHeight: 1.35, marginBottom: '1.5rem',
          }}>
            "Cooking is a science. Scaling it shouldn't be guesswork."
          </blockquote>
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-text-faint)' }}>
            Algorithmic Cook — built for precision
          </p>
          <div style={{ width: '2.5rem', height: '2px', background: 'var(--color-accent)', margin: '2.5rem auto 0' }} />
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '7rem 1.5rem' }}>
        <div style={{
          borderRadius: '2rem', padding: 'clamp(3rem, 6vw, 5rem)',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '3rem', alignItems: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          <div aria-hidden style={{
            position: 'absolute', right: '-100px', top: '-100px',
            width: '350px', height: '350px', borderRadius: '50%',
            background: 'radial-gradient(circle, var(--color-accent-light) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '3rem', height: '3rem', borderRadius: '50%',
              background: 'var(--color-accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '1.5rem',
            }}>
              <ChefHat size={18} color="#fff" strokeWidth={2} />
            </div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
              fontWeight: 600, letterSpacing: '-0.025em',
              color: 'var(--color-text-primary)',
              lineHeight: 1.15, marginBottom: '1rem',
            }}>
              Ready to cook with{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--color-accent)' }}>perfect precision?</span>
            </h2>
            <p style={{ fontFamily: 'Outfit, system-ui, sans-serif', fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
              Paste any recipe — blog post, cookbook page, handwritten note —
              and Algorithmic Cook handles the rest.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
            <button
              id="final-cta"
              onClick={onEnter}
              style={{
                ...btnBase,
                justifyContent: 'center',
                padding: '1.1rem 2rem', borderRadius: '0.875rem',
                background: 'var(--color-text-primary)', color: 'var(--color-surface)',
                fontSize: '1rem', fontWeight: 500,
                transition: 'opacity 200ms',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Parse a Recipe <ArrowRight size={15} strokeWidth={2.5} />
            </button>
            <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: 'var(--color-text-faint)', textAlign: 'center', letterSpacing: '0.06em' }}>
              No sign-up · No cost · Fully private
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: '1px solid var(--color-border)',
        padding: '1.5rem 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem',
        maxWidth: '1200px', margin: '0 auto',
      }}>
        <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: 'var(--color-text-faint)', letterSpacing: '0.06em' }}>
          © 2025 Algorithmic Cook · Smart Ingredient Scaling Engine
        </p>
        <button
          onClick={toggleDark}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--color-text-faint)',
            fontFamily: 'DM Mono, monospace', fontSize: '9px',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}
        >
          {isDark ? <Sun size={11} strokeWidth={2} /> : <Moon size={11} strokeWidth={2} />}
          {isDark ? 'Light mode' : 'Dark mode'}
        </button>
      </footer>

      <style>{`
        @keyframes lp-float {
          from { transform: translateY(0px); }
          to   { transform: translateY(-16px); }
        }
      `}</style>
    </div>
  );
}
