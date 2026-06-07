import { useEffect, useRef, useState } from 'react';
import { Instagram, Phone, ShoppingBag, ChevronDown, Menu, X, MapPin, Star, ArrowRight } from 'lucide-react';

const INSTAGRAM = 'https://www.instagram.com/anto_shoes_bag_boutique_/';
const PHONE = '0793085460';
const PHONE_LINK = 'tel:+250793085460';

const products = [
  {
    id: 1,
    name: 'Signature Leather Tote',
    category: 'Bags',
    desc: 'A structured silhouette in supple cognac leather. Roomy enough for your essentials, refined enough for any occasion.',
    img: '/images/bags1.png',
    tag: 'Best Seller',
  },
  {
    id: 2,
    name: 'Crystal Bow Sandals',
    category: 'Shoes',
    desc: 'Flat slide sandals adorned with hand-set crystal bow detail. Effortless luxury from morning to night.',
    img: '/images/shoes_and_bag.png',
    tag: 'New Arrival',
  },
  {
    id: 3,
    name: 'Chain Croc Clutch',
    category: 'Bags',
    desc: 'Bold croc-embossed finish with 18k gold-tone chain. The statement piece your wardrobe has been waiting for.',
    img: '/images/bags.png',
    tag: 'Trending',
  },
  {
    id: 4,
    name: 'Lace Evening Set',
    category: 'Clothing',
    desc: 'Whisper-light lace corset bodice over a dramatic split skirt. Designed for nights you will never forget.',
    img: '/images/image_for_anton_boutique7.png',
    tag: 'Limited',
  },
  {
    id: 5,
    name: 'Wide-Leg Tailored Trousers',
    category: 'Clothing',
    desc: 'Clean-cut wide-leg silhouette in eight rich colorways. Power dressing, simplified.',
    img: '/images/trousers.png',
    tag: 'New Arrival',
  },
  {
    id: 6,
    name: 'Saint Laurent Slingback',
    category: 'Shoes',
    desc: 'Deep burgundy patent leather with the iconic pointed toe and gold buckle. Timeless Parisian elegance.',
    img: '/images/image_for_anton_boutique5.png',
    tag: 'Exclusive',
  },
];

const gallery = [
  '/images/image_for_anton_boutique.png',
  '/images/image_for_anton_boutique1.png',
  '/images/image_for_anton_boutique2.png',
  '/images/image_for_anton_boutique3.png',
];

const categories = ['All', 'Bags', 'Shoes', 'Clothing'];

const marqueeItems = [
  'BAGS', 'SHOES', 'CLOTHING', 'ACCESSORIES', 'RWANDA', 'LUXURY', 'STYLE',
  'BAGS', 'SHOES', 'CLOTHING', 'ACCESSORIES', 'RWANDA', 'LUXURY', 'STYLE',
];

function useReveal(dep?: unknown) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.05 }
    );
    // Small delay so newly rendered elements are in the DOM
    const id = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 30);
    return () => {
      clearTimeout(id);
      observer.disconnect();
    };
  }, [dep]);
}

const REEL_URL = 'https://www.instagram.com/reel/DZR_MsAM0Ko/';

function InstagramReel() {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-sm rounded-xl overflow-hidden shadow-2xl" style={{ aspectRatio: '9/16' }}>
        <iframe
          src={`${REEL_URL}embed/`}
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          allowTransparency={true}
          allow="encrypted-media; autoplay; clipboard-write"
          style={{ display: 'block', border: 'none' }}
          title="Instagram Reel – @anto_shoes_bag_boutique_"
        />
      </div>
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useReveal(activeCategory);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Parallax for hero orbs
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e: MouseEvent) => {
      const { clientX, clientY, currentTarget } = e;
      const { width, height } = (currentTarget as HTMLElement).getBoundingClientRect();
      const x = (clientX / width - 0.5) * 30;
      const y = (clientY / height - 0.5) * 20;
      hero.style.setProperty('--tx', `${x}px`);
      hero.style.setProperty('--ty', `${y}px`);
    };
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="grain">

      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#c9a84c]/20 py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-8 h-8 border border-[#c9a84c] flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-500">
              <ShoppingBag size={14} className="text-[#c9a84c] -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            </div>
            <span className="font-serif text-xl tracking-widest text-[#faf6f0]">ANTO</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10 text-xs tracking-[0.2em] uppercase text-[#9a8e85]">
            {['Collection', 'Gallery', 'About', 'Contact'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link hover:text-[#c9a84c] transition-colors">
                {l}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={PHONE_LINK}
              className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#c9a84c] border border-[#c9a84c]/40 px-4 py-2 hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all duration-300"
            >
              <Phone size={12} />
              Call Us
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#faf6f0] border border-[#faf6f0]/20 px-4 py-2 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
            >
              <Instagram size={12} />
              DM
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#c9a84c]"
            onClick={() => setNavOpen(!navOpen)}
          >
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${navOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="px-6 py-4 flex flex-col gap-5 bg-[#0a0a0a]/98 border-t border-[#c9a84c]/10">
            {['Collection', 'Gallery', 'About', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm tracking-[0.2em] uppercase text-[#9a8e85] hover:text-[#c9a84c] transition-colors"
                onClick={() => setNavOpen(false)}
              >
                {l}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <a href={PHONE_LINK} className="flex-1 flex items-center justify-center gap-2 text-xs tracking-widest uppercase text-[#c9a84c] border border-[#c9a84c]/40 py-2 hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all">
                <Phone size={12} /> Call
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 text-xs tracking-widest uppercase text-[#faf6f0] border border-[#faf6f0]/20 py-2 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
                <Instagram size={12} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" ref={heroRef} className="relative min-h-screen hero-bg flex flex-col items-center justify-center overflow-hidden">
        {/* Orbs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)',
            top: '10%',
            right: '-10%',
            transform: 'translate(var(--tx, 0), var(--ty, 0))',
            transition: 'transform 0.3s ease',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
            bottom: '5%',
            left: '-5%',
            transform: 'translate(calc(var(--tx, 0) * -0.5), calc(var(--ty, 0) * -0.5))',
            transition: 'transform 0.3s ease',
          }}
        />

        {/* Grid lines */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {/* Pre-headline */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="gold-divider w-16" />
            <span className="text-xs tracking-[0.4em] uppercase text-[#c9a84c]">Rwanda's Premier Boutique</span>
            <div className="gold-divider w-16" />
          </div>

          {/* Main headline */}
          <h1 className="font-serif font-light leading-none mb-6">
            <span className="block text-[clamp(3rem,10vw,8rem)] text-[#faf6f0] tracking-tight">
              Wear Your
            </span>
            <span className="block text-[clamp(3rem,10vw,8rem)] gold-shimmer tracking-tight italic">
              Confidence
            </span>
          </h1>

          <p className="text-[#9a8e85] text-sm md:text-base tracking-widest max-w-xl mx-auto mb-12 leading-relaxed">
            Curated shoes, handbags & fashion for the woman who commands every room she walks into.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#collection"
              className="group flex items-center gap-3 bg-[#c9a84c] text-[#0a0a0a] px-8 py-4 text-xs tracking-[0.3em] uppercase font-medium hover:bg-[#e8c97a] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]"
            >
              Explore Collection
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-[#faf6f0]/20 text-[#faf6f0] px-8 py-4 text-xs tracking-[0.3em] uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
            >
              <Instagram size={14} />
              Follow on Instagram
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#9a8e85]">
          <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <ChevronDown size={16} className="animate-bounce text-[#c9a84c]" />
        </div>

        {/* Hero image collage — 3D floating cards */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-64">
          <div className="card-3d float-anim relative">
            <div className="w-48 h-64 overflow-hidden border border-[#c9a84c]/20 gold-glow ml-auto">
              <img src="/images/bags.png" alt="Boutique" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-36 h-48 overflow-hidden border border-[#c9a84c]/30" style={{ animationDelay: '1.5s' }}>
              <img src="/images/shoes.png" alt="Shoes" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-[#c9a84c] py-3 overflow-hidden">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className="text-[#0a0a0a] text-xs tracking-[0.4em] font-medium mx-8 whitespace-nowrap">
              {item} <span className="mx-4 opacity-40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image cluster */}
          <div className="relative reveal">
            <div className="relative w-full aspect-[4/5]">
              <div className="absolute inset-0 border border-[#c9a84c]/20 translate-x-4 translate-y-4" />
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src="/images/image_for_anton_boutique4.png"
                  alt="Anto Boutique"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#c9a84c] text-[#0a0a0a] p-6 text-center">
                <div className="font-serif text-3xl font-light">5+</div>
                <div className="text-[10px] tracking-[0.3em] uppercase mt-1">Years of Style</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="gold-divider w-12" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]">Our Story</span>
            </div>
            <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light text-[#faf6f0] leading-tight mb-8">
              Born from a Passion<br />
              <em className="text-[#c9a84c]">for Elegance</em>
            </h2>
            <p className="text-[#9a8e85] leading-relaxed text-sm mb-6">
              Anto Shoes & Bag Boutique is Kigali's destination for women who believe fashion is a form of self-expression. We curate only the finest shoes, handbags, and ready-to-wear pieces — bringing global luxury to the heart of Rwanda.
            </p>
            <p className="text-[#9a8e85] leading-relaxed text-sm mb-10">
              From statement heels that demand attention to structured totes that travel from boardroom to dinner, every piece in our collection is chosen with one woman in mind: you.
            </p>

            <div className="flex gap-8 mb-10">
              {[['200+', 'Unique Styles'], ['500+', 'Happy Clients'], ['3', 'Collections/Year']].map(([n, l]) => (
                <div key={l}>
                  <div className="font-serif text-2xl gold-shimmer">{n}</div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[#9a8e85] mt-1">{l}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={PHONE_LINK}
                className="flex items-center gap-2 bg-[#c9a84c] text-[#0a0a0a] px-6 py-3 text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#e8c97a] transition-all"
              >
                <Phone size={13} /> Call Now
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-[#c9a84c]/40 text-[#c9a84c] px-6 py-3 text-xs tracking-[0.25em] uppercase hover:bg-[#c9a84c]/10 transition-all"
              >
                <Instagram size={13} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider mx-6" />

      {/* ── COLLECTION ── */}
      <section id="collection" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="gold-divider w-12" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]">Curated For You</span>
            <div className="gold-divider w-12" />
          </div>
          <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light text-[#faf6f0] mb-4">
            The Collection
          </h2>
          <p className="text-[#9a8e85] text-sm tracking-wide max-w-md mx-auto">
            Handpicked pieces that blend contemporary design with timeless sophistication.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-[10px] tracking-[0.3em] uppercase transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#c9a84c] text-[#0a0a0a]'
                  : 'border border-[#faf6f0]/15 text-[#9a8e85] hover:border-[#c9a84c] hover:text-[#c9a84c]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <div
              key={product.id}
              className="reveal card-3d group cursor-pointer"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="bg-[#111] border border-[#ffffff08] hover:border-[#c9a84c]/30 transition-all duration-500 overflow-hidden">
                {/* Image */}
                <div className="product-img-wrap aspect-[4/5] relative">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Tag */}
                  <div className="absolute top-4 left-4 bg-[#c9a84c] text-[#0a0a0a] text-[9px] tracking-[0.3em] uppercase px-3 py-1 font-medium">
                    {product.tag}
                  </div>
                  {/* Hover CTA */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <div className="flex gap-2">
                      <a
                        href={PHONE_LINK}
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0a0a] py-2 text-[9px] tracking-widest uppercase font-medium hover:bg-[#e8c97a] transition-colors"
                      >
                        <Phone size={10} /> Call to Order
                      </a>
                      <a
                        href={INSTAGRAM}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-1 border border-[#faf6f0]/30 text-[#faf6f0] px-3 py-2 text-[9px] tracking-widest uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors"
                      >
                        <Instagram size={10} /> DM
                      </a>
                    </div>
                  </div>
                </div>
                {/* Info */}
                <div className="p-5">
                  <div className="text-[9px] tracking-[0.35em] uppercase text-[#c9a84c] mb-1">{product.category}</div>
                  <h3 className="font-serif text-lg text-[#faf6f0] mb-2">{product.name}</h3>
                  <p className="text-[#9a8e85] text-xs leading-relaxed">{product.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below */}
        <div className="text-center mt-16 reveal">
          <p className="text-[#9a8e85] text-sm mb-6">See our full inventory on Instagram or reach out directly</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border border-[#c9a84c]/40 text-[#c9a84c] px-8 py-3 text-xs tracking-[0.3em] uppercase hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all duration-300"
            >
              <Instagram size={13} /> View All on Instagram
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      <div className="gold-divider mx-6" />

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="gold-divider w-12" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]">Behind the Brand</span>
            <div className="gold-divider w-12" />
          </div>
          <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light text-[#faf6f0]">
            The Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {gallery.map((src, i) => (
            <div
              key={i}
              className={`reveal group overflow-hidden border border-[#ffffff06] hover:border-[#c9a84c]/30 transition-all duration-500 ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={`w-full overflow-hidden ${i === 0 ? 'aspect-square' : 'aspect-[3/4]'}`}>
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 reveal">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#c9a84c] text-xs tracking-[0.35em] uppercase hover:gap-4 transition-all"
          >
            <Instagram size={13} />
            Follow @anto_shoes_bag_boutique_
            <ArrowRight size={12} />
          </a>
        </div>
      </section>

      <div className="gold-divider mx-6" />

      {/* ── FEATURED REEL ── */}
      <section className="py-32 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-12 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="gold-divider w-12" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]">Latest from Instagram</span>
            <div className="gold-divider w-12" />
          </div>
          <h2 className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-light text-[#faf6f0]">
            Featured Reel
          </h2>
        </div>
        <div className="reveal">
          <InstagramReel />
        </div>
        <div className="text-center mt-8 reveal">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#c9a84c] text-xs tracking-[0.35em] uppercase hover:gap-4 transition-all"
          >
            <Instagram size={13} />
            See more on @anto_shoes_bag_boutique_
            <ArrowRight size={12} />
          </a>
        </div>
      </section>

      <div className="gold-divider mx-6" />

      {/* ── TESTIMONIAL / QUOTE SECTION ── */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.6) 0%, transparent 70%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10 reveal">
          <div className="font-serif text-6xl text-[#c9a84c] mb-6 opacity-30">"</div>
          <blockquote className="font-serif text-[clamp(1.2rem,3vw,2rem)] font-light text-[#faf6f0] leading-relaxed italic mb-8">
            Fashion is not just what you wear — it is how you choose to present yourself to the world. We are here to make that statement unforgettable.
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="gold-divider w-8" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]">Anto Boutique, Kigali</span>
            <div className="gold-divider w-8" />
          </div>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className="fill-[#c9a84c] text-[#c9a84c]" />
            ))}
          </div>
        </div>
      </section>

      <div className="gold-divider mx-6" />

      {/* ── CONTACT ── */}
      <section id="contact" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="reveal">
            <div className="flex items-center gap-4 mb-6">
              <div className="gold-divider w-12" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]">Get in Touch</span>
            </div>
            <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light text-[#faf6f0] leading-tight mb-8">
              Let's Find Your<br />
              <em className="text-[#c9a84c]">Perfect Piece</em>
            </h2>
            <p className="text-[#9a8e85] text-sm leading-relaxed mb-10">
              Ready to elevate your wardrobe? Reach out via call or Instagram DM and our team will guide you through our latest arrivals, help with sizing, and arrange delivery across Kigali.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <a
                href={PHONE_LINK}
                className="group flex items-center gap-5 border border-[#ffffff08] hover:border-[#c9a84c]/30 p-5 transition-all duration-300 hover:bg-[#c9a84c]/5"
              >
                <div className="w-12 h-12 border border-[#c9a84c]/40 flex items-center justify-center group-hover:bg-[#c9a84c] group-hover:border-[#c9a84c] transition-all duration-300">
                  <Phone size={16} className="text-[#c9a84c] group-hover:text-[#0a0a0a] transition-colors" />
                </div>
                <div>
                  <div className="text-[9px] tracking-[0.35em] uppercase text-[#c9a84c] mb-1">Call Us</div>
                  <div className="text-[#faf6f0] text-sm font-medium tracking-wide">{PHONE}</div>
                  <div className="text-[#9a8e85] text-xs mt-0.5">Mon – Sat, 9am – 7pm CAT</div>
                </div>
              </a>

              {/* Instagram */}
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 border border-[#ffffff08] hover:border-[#c9a84c]/30 p-5 transition-all duration-300 hover:bg-[#c9a84c]/5"
              >
                <div className="w-12 h-12 border border-[#c9a84c]/40 flex items-center justify-center group-hover:bg-[#c9a84c] group-hover:border-[#c9a84c] transition-all duration-300">
                  <Instagram size={16} className="text-[#c9a84c] group-hover:text-[#0a0a0a] transition-colors" />
                </div>
                <div>
                  <div className="text-[9px] tracking-[0.35em] uppercase text-[#c9a84c] mb-1">DM on Instagram</div>
                  <div className="text-[#faf6f0] text-sm font-medium tracking-wide">@anto_shoes_bag_boutique_</div>
                  <div className="text-[#9a8e85] text-xs mt-0.5">We reply within hours</div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-5 border border-[#ffffff08] p-5">
                <div className="w-12 h-12 border border-[#c9a84c]/40 flex items-center justify-center">
                  <MapPin size={16} className="text-[#c9a84c]" />
                </div>
                <div>
                  <div className="text-[9px] tracking-[0.35em] uppercase text-[#c9a84c] mb-1">Location</div>
                  <div className="text-[#faf6f0] text-sm font-medium tracking-wide">Kigali, Rwanda</div>
                  <div className="text-[#9a8e85] text-xs mt-0.5">Delivery available across Kigali</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: visual */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-0 border border-[#c9a84c]/20 translate-x-3 translate-y-3" />
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src="/images/two_piece_-_lady_in_red.png"
                  alt="Contact"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-serif text-2xl text-[#faf6f0] italic mb-4">
                    "Will You Be My Customer?"
                  </p>
                  <div className="flex gap-3">
                    <a
                      href={PHONE_LINK}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0a0a] py-3 text-[10px] tracking-widest uppercase font-medium hover:bg-[#e8c97a] transition-colors"
                    >
                      <Phone size={11} /> Call
                    </a>
                    <a
                      href={INSTAGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 border border-[#faf6f0]/40 text-[#faf6f0] py-3 text-[10px] tracking-widest uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors"
                    >
                      <Instagram size={11} /> DM
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#ffffff08] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 border border-[#c9a84c] flex items-center justify-center rotate-45">
                  <ShoppingBag size={12} className="text-[#c9a84c] -rotate-45" />
                </div>
                <span className="font-serif text-lg tracking-widest text-[#faf6f0]">ANTO</span>
              </div>
              <p className="text-[#9a8e85] text-xs leading-relaxed">
                Anto Shoes & Bag Boutique. Kigali's destination for curated luxury fashion.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <div className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c] mb-5">Explore</div>
              <div className="flex flex-col gap-3">
                {['Collection', 'Gallery', 'About', 'Contact'].map((l) => (
                  <a key={l} href={`#${l.toLowerCase()}`} className="text-xs text-[#9a8e85] hover:text-[#c9a84c] transition-colors tracking-wider">
                    {l}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c] mb-5">Connect</div>
              <div className="flex flex-col gap-3">
                <a href={PHONE_LINK} className="flex items-center gap-2 text-xs text-[#9a8e85] hover:text-[#c9a84c] transition-colors">
                  <Phone size={11} /> {PHONE}
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-[#9a8e85] hover:text-[#c9a84c] transition-colors">
                  <Instagram size={11} /> @anto_shoes_bag_boutique_
                </a>
                <div className="flex items-center gap-2 text-xs text-[#9a8e85]">
                  <MapPin size={11} /> Kigali, Rwanda
                </div>
              </div>
            </div>
          </div>

          <div className="gold-divider" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8">
            <p className="text-[#9a8e85] text-[10px] tracking-widest">
              © {new Date().getFullYear()} Anto Shoes & Bag Boutique. All rights reserved.
            </p>
            <div className="flex flex-col items-end gap-1">
              <p className="text-[#9a8e85] text-[10px] tracking-widest">
                Kigali · Rwanda
              </p>
              <a
                href="https://htwebsolution.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9a8e85] text-[10px] tracking-widest hover:text-[#c9a84c] transition-colors"
              >
                Designed by HTwebsolution
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
