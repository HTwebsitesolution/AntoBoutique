import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Instagram, ChevronDown, ArrowRight } from 'lucide-react';
import HeroModelVideo from './HeroModelVideo';

const INSTAGRAM = 'https://www.instagram.com/anto_shoes_bag_boutique_/';

const heroCards = [
  {
    src: '/images/image_for_anton_boutique5.png',
    alt: 'Saint Laurent slingback heels',
    label: 'Shoes',
    depth: 120,
    x: '-18%',
    y: '-8%',
    rotate: -12,
    delay: '0s',
  },
  {
    src: '/images/bags1.png',
    alt: 'Signature leather tote',
    label: 'Bags',
    depth: 80,
    x: '82%',
    y: '-18%',
    rotate: 8,
    delay: '0.15s',
  },
  {
    src: '/images/image_for_anton_boutique7.png',
    alt: 'Lace evening set',
    label: 'Clothing',
    depth: 160,
    x: '42%',
    y: '22%',
    rotate: -4,
    delay: '0.3s',
  },
  {
    src: '/images/shoes_and_bag.png',
    alt: 'Crystal bow sandals with bag',
    label: 'Accessories',
    depth: 60,
    x: '5%',
    y: '28%',
    rotate: 14,
    delay: '0.45s',
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    if (!section || !scene || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      section.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      section.style.setProperty('--my', `${e.clientY - rect.top}px`);
      section.style.setProperty('--rx', `${y * -14}deg`);
      section.style.setProperty('--ry', `${x * 18}deg`);
      section.style.setProperty('--px', `${x * 24}px`);
      section.style.setProperty('--py', `${y * 16}px`);
    };

    section.addEventListener('mousemove', onMove);
    return () => section.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section relative min-h-screen overflow-hidden flex items-start"
    >
      {/* Aurora layers */}
      <div className="hero-aurora hero-aurora-1" aria-hidden="true" />
      <div className="hero-aurora hero-aurora-2" aria-hidden="true" />
      <div className="hero-aurora hero-aurora-3" aria-hidden="true" />

      {/* Cursor spotlight */}
      <div className="hero-spotlight" aria-hidden="true" />

      {/* Floating rings */}
      <div className="hero-ring hero-ring-1" aria-hidden="true" />
      <div className="hero-ring hero-ring-2" aria-hidden="true" />

      {/* Gold particles */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="hero-particle" style={{ '--i': i } as CSSProperties} />
        ))}
      </div>

      {/* Perspective grid floor */}
      <div className="hero-grid-floor" aria-hidden="true" />

      {/* Model walks forward from the center gap (behind → in front of content) */}
      <HeroModelVideo reducedMotion={reducedMotion} />

      <div className="hero-content relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-8 items-center min-h-[calc(100vh-10rem)]">

          {/* Copy */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div
              className={`hero-reveal flex items-center justify-center lg:justify-start gap-4 mb-8 ${loaded ? 'hero-reveal-visible' : ''}`}
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="gold-divider w-12 lg:w-16" />
              <span className="text-xs tracking-[0.4em] uppercase text-[#c9a84c]">
                Rwanda&apos;s Premier Boutique
              </span>
              <div className="gold-divider w-12 lg:w-16 hidden sm:block" />
            </div>

            <h1 className="font-serif font-light leading-[0.95] mb-6">
              <span
                className={`hero-reveal block text-[clamp(2.8rem,8vw,5.5rem)] text-[#faf6f0] tracking-tight ${loaded ? 'hero-reveal-visible' : ''}`}
                style={{ transitionDelay: '0.25s' }}
              >
                Wear Your
              </span>
              <span
                className={`hero-reveal block text-[clamp(3rem,9vw,6.5rem)] hero-confidence tracking-tight italic ${loaded ? 'hero-reveal-visible' : ''}`}
                style={{ transitionDelay: '0.45s' }}
              >
                Confidence
              </span>
            </h1>

            <p
              className={`hero-reveal text-[#9a8e85] text-sm md:text-base tracking-widest max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed ${loaded ? 'hero-reveal-visible' : ''}`}
              style={{ transitionDelay: '0.65s' }}
            >
              Curated shoes, handbags &amp; fashion for the woman who commands every room she walks into.
            </p>

            <div
              className={`hero-reveal flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 ${loaded ? 'hero-reveal-visible' : ''}`}
              style={{ transitionDelay: '0.85s' }}
            >
              <a
                href="#collection"
                className="hero-btn-primary group flex items-center gap-3 bg-[#c9a84c] text-[#0a0a0a] px-8 py-4 text-xs tracking-[0.3em] uppercase font-medium"
              >
                Explore Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-ghost flex items-center gap-3 border border-[#faf6f0]/20 text-[#faf6f0] px-8 py-4 text-xs tracking-[0.3em] uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors duration-300"
              >
                <Instagram size={14} />
                Follow on Instagram
              </a>
            </div>
          </div>

          {/* 3D product stage */}
          <div className="hero-product-stage order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              ref={sceneRef}
              className={`hero-scene ${loaded ? 'hero-scene-visible' : ''}`}
              aria-hidden="true"
            >
              <div className="hero-scene-inner">
                {/* Central glow orb */}
                <div className="hero-core-glow" />

                {heroCards.map((card) => (
                  <div
                    key={card.src}
                    className="hero-card"
                    style={{
                      '--card-x': card.x,
                      '--card-y': card.y,
                      '--card-z': `${card.depth}px`,
                      '--card-rot': `${card.rotate}deg`,
                      '--card-delay': card.delay,
                    } as CSSProperties}
                  >
                    <div className="hero-card-frame">
                      <div className="hero-card-shine" />
                      <img src={card.src} alt={card.alt} className="hero-card-img" loading="eager" />
                      <div className="hero-card-label">{card.label}</div>
                    </div>
                  </div>
                ))}

                {/* Orbital ring accent */}
                <div className="hero-orbit-ring" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#9a8e85] z-20">
        <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <ChevronDown size={16} className="hero-scroll-cue text-[#c9a84c]" />
      </div>
    </section>
  );
}
