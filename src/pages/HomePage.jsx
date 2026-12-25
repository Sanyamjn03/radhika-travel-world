import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Headphones,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BRAND,
  CATEGORIES,
  PACKAGES,
  PROCESS_STEPS,
  STATS,
  WHY_CHOOSE,
} from '../data/travelData';
import PackageCard from '../components/PackageCard';
import ReviewCard from '../components/ReviewCard';
import {
  AnimatedCounter,
  LUXURY_EASE,
  Reveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const ICON_MAP = {
  compass: Compass,
  shield: ShieldCheck,
  headphones: Headphones,
  crown: Crown,
};

const MARQUEE_ITEMS = [
  'Maldives',
  'Dubai',
  'Switzerland',
  'Bali',
  'Paris',
  'Santorini',
  'Kerala',
  'Jaipur & Udaipur',
];

export default function HomePage({ onSelectPackage, onOpenInquiry, reviews }) {
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState('all');
  const [searchDest, setSearchDest] = useState('');
  const [searchStyle, setSearchStyle] = useState('all');
  const [reviewSlide, setReviewSlide] = useState(0);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroImgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const filteredHomePackages = (
    activeCat === 'all'
      ? PACKAGES
      : PACKAGES.filter((p) => p.category.includes(activeCat))
  ).slice(0, 6);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchDest.trim()) params.set('q', searchDest.trim());
    if (searchStyle !== 'all') params.set('cat', searchStyle);
    navigate(`/packages${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const featuredReviews = reviews.slice(0, 6);
  const visibleReviewCount = 3;
  const maxSlide = Math.max(0, featuredReviews.length - visibleReviewCount);

  return (
    <div className="bg-ivory">
      {/* ==================== FULL-BLEED LUXURY HERO ==================== */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-noir-950"
      >
        {/* Parallax Background Image */}
        <motion.div
          style={{ y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0"
        >
          <motion.img
            src={`${import.meta.env.BASE_URL}images/hero-luxury.jpg`}
            alt="Luxury overwater villas at golden hour"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 1.8, ease: LUXURY_EASE }}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Rich Editorial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-noir-950/90 via-noir-950/55 to-noir-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-950/85 via-transparent to-noir-950/40" />

        {/* Subtle Floating Golden Accent Path */}
        <svg
          viewBox="0 0 1200 320"
          fill="none"
          className="pointer-events-none hidden lg:block absolute right-0 top-[26%] w-[58%] opacity-40"
        >
          <motion.path
            d="M40 250 C 260 220, 440 40, 740 130 C 920 185, 1020 110, 1140 50"
            stroke="url(#heroGoldLine)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.4, ease: LUXURY_EASE }}
          />
          <defs>
            <linearGradient id="heroGoldLine" x1="0" y1="0" x2="1200" y2="0">
              <stop offset="0%" stopColor="#DFBE67" stopOpacity="0" />
              <stop offset="50%" stopColor="#DFBE67" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F6EED5" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Spacer for fixed header */}
        <div className="h-24" />

        {/* Hero Copy */}
        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-16"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-noir-950/50 border border-gold-300/40 backdrop-blur-md text-gold-200 text-[9.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.26em] font-medium whitespace-nowrap"
            >
              <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-300 shrink-0" />
              {BRAND.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: LUXURY_EASE }}
              className="mt-5 sm:mt-6 font-display text-[34px] min-[390px]:text-[40px] sm:text-6xl lg:text-[72px] font-medium leading-[1.08] sm:leading-[1.06] text-ivory tracking-[-0.015em]"
            >
              Journeys Crafted in{' '}
              <span className="italic font-serif font-medium text-gold-light">
                Golden Memory
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.44, ease: LUXURY_EASE }}
              className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <span className="font-script text-3xl sm:text-4xl text-gold-300 leading-none">
                With Radhika
              </span>
              <span className="h-[1px] w-7 sm:w-10 bg-gold-400/60" />
              <span className="text-[10.5px] sm:text-[12px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-ivory/75">
                Bespoke Luxury Travel
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.56, ease: LUXURY_EASE }}
              className="mt-4 sm:mt-5 text-[14.5px] sm:text-[17px] leading-relaxed text-ivory/80 max-w-xl font-light"
            >
              Private honeymoons, unforgettable family escapes, and handpicked
              international tours designed with warmth, seamless logistics, and
              unmatched attention to detail.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.68, ease: LUXURY_EASE }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <Link
                to="/packages"
                className="btn-gold px-6 sm:px-7 py-3.5 rounded-full text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 shadow-gold"
              >
                Explore Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/reviews"
                className="px-6 sm:px-7 py-3.5 rounded-full border border-ivory/35 bg-noir-950/35 backdrop-blur-md text-ivory hover:bg-ivory/15 hover:border-gold-300/70 transition-all text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2"
              >
                <Star className="w-4 h-4 fill-gold-300 text-gold-300" />
                4.9★ Guest Reviews
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Anchored Quick Trip Finder */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.82, ease: LUXURY_EASE }}
          className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-8 pb-6 sm:pb-10"
        >
          <form
            onSubmit={handleHeroSearch}
            className="rounded-[22px] sm:rounded-full bg-ivory/95 backdrop-blur-xl border border-gold-300/60 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <div className="flex-1 min-w-0 flex items-center gap-3 px-3.5 sm:px-4 py-2 border-b sm:border-b-0 sm:border-r border-sand/80">
              <Search className="w-4 h-4 text-gold-700 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-[10px] uppercase tracking-[0.2em] text-noir-500 font-semibold">
                  Destination
                </div>
                <input
                  type="text"
                  value={searchDest}
                  onChange={(e) => setSearchDest(e.target.value)}
                  placeholder="Maldives, Dubai, Switzerland..."
                  className="w-full bg-transparent text-sm text-noir-950 font-medium placeholder:text-noir-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:w-56 flex items-center gap-3 px-3.5 sm:px-4 py-2">
              <Compass className="w-4 h-4 text-gold-700 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-[10px] uppercase tracking-[0.2em] text-noir-500 font-semibold">
                  Travel Style
                </div>
                <select
                  value={searchStyle}
                  onChange={(e) => setSearchStyle(e.target.value)}
                  className="w-full bg-transparent text-sm text-noir-950 font-medium focus:outline-none cursor-pointer"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn-gold px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Plane className="w-4 h-4" />
              Find Journeys
            </button>
          </form>
        </motion.div>
      </section>

      {/* ==================== MARQUEE RIBBON ==================== */}
      <div className="bg-noir-950 border-y border-gold-500/25 py-4 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (city, i) => (
              <div
                key={`${city}-${i}`}
                className="flex items-center gap-8 px-4 text-gold-200/90 text-xs sm:text-[13px] uppercase tracking-[0.28em] font-medium whitespace-nowrap"
              >
                <span>{city}</span>
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              </div>
            )
          )}
        </div>
      </div>

      {/* ==================== CURATED PACKAGES ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-28">
        <SectionHeading
          eyebrow="Signature Collections"
          title="Curated Tour"
          accent="Packages"
          subtitle="Explore our most-loved domestic and international escapes, crafted for effortless comfort and timeless memories."
        />

        {/* Animated Category Pills */}
        <Reveal delay={0.12} className="mt-8 sm:mt-10 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-1.5 rounded-2xl sm:rounded-full bg-cream border border-sand/80">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`relative px-3.5 sm:px-5 py-2 rounded-full text-[11.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                    active ? 'text-noir-950' : 'text-noir-600 hover:text-noir-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-pkg-filter-pill"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-gold-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredHomePackages.map((pkg, idx) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                index={idx}
                onSelect={onSelectPackage}
              />
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-noir-950 text-noir-950 hover:bg-noir-950 hover:text-gold-200 transition-all duration-300 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            View All {PACKAGES.length} Signature Packages
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </section>

      {/* ==================== GOLDEN STATS STRIP ==================== */}
      <section className="relative bg-noir-950 text-ivory py-16 sm:py-20 overflow-hidden noir-grain">
        <div className="gold-rule absolute top-0 left-0 right-0" />
        <div className="gold-rule absolute bottom-0 left-0 right-0" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <div className="font-display text-4xl sm:text-5xl font-medium text-gold-light">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <div className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-ivory/65 font-medium">
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ==================== WHY RADHIKA TRAVEL WORLD ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo Side */}
          <Reveal className="lg:col-span-5 relative">
            <div className="relative rounded-[30px] overflow-hidden shadow-elevated border border-gold-300/60 aspect-[4/3] lg:aspect-[4/5] bg-cream">
              <img
                src={`${import.meta.env.BASE_URL}images/about-editorial.jpg`}
                alt="Curated travel essentials with Radhika Travel World"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/45 via-transparent to-transparent" />
            </div>

            {/* Floating Gold Seal Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.25, ease: LUXURY_EASE }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-ivory rounded-2xl p-4 sm:p-5 border border-gold-400/60 shadow-elevated flex items-center gap-3.5 w-full sm:w-auto sm:max-w-xs"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold-500/80 shrink-0 bg-[#fdfbf7]">
                <img
                  src={BRAND.logo}
                  alt="Radhika Travel World emblem"
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>
              <div>
                <div className="font-script text-2xl text-gold-700 leading-none">
                  With Radhika
                </div>
                <div className="text-xs font-semibold text-noir-950 mt-0.5">
                  Personal Care On Every Mile
                </div>
                <div className="text-[11px] text-noir-500">
                  Trusted by 12,500+ travelers
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Content Side */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="The Radhika Difference"
              title="Travel Designed Around"
              accent="Your Story"
              subtitle="We believe a holiday should feel calm before you even pack. Our boutique team blends global luxury partnerships with warm personal care."
            />

            <StaggerGrid className="mt-10 grid sm:grid-cols-2 gap-5">
              {WHY_CHOOSE.map((item) => {
                const Icon = ICON_MAP[item.icon] || Compass;
                return (
                  <StaggerItem key={item.title}>
                    <div className="p-6 rounded-[22px] bg-white border border-sand/80 shadow-soft hover:border-gold-400/70 transition-colors h-full">
                      <div className="w-12 h-12 rounded-2xl bg-champagne border border-gold-300/70 flex items-center justify-center text-gold-800">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-medium text-noir-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-noir-600">
                        {item.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>

            <Reveal className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => onOpenInquiry?.()}
                className="btn-gold px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
              >
                Speak With Our Designer
              </button>
              <Link
                to="/about"
                className="px-7 py-3.5 rounded-full border border-sand bg-white text-noir-900 hover:border-gold-500 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                Read Our Story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== GUEST REVIEWS SHOWCASE ==================== */}
      <section className="relative bg-cream/70 border-y border-sand/70 py-16 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Verified Guest Love"
              title="Stories From"
              accent="Happy Travelers"
              subtitle="Over 94% five-star reviews from couples, families, and luxury explorers who traveled with Radhika."
            />

            {/* Carousel Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setReviewSlide((s) => Math.max(0, s - 1))}
                disabled={reviewSlide === 0}
                aria-label="Previous reviews"
                className="w-11 h-11 rounded-full border border-gold-400/50 bg-ivory flex items-center justify-center text-noir-900 hover:bg-gold-500 hover:text-noir-950 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setReviewSlide((s) => Math.min(maxSlide, s + 1))}
                disabled={reviewSlide >= maxSlide}
                aria-label="Next reviews"
                className="w-11 h-11 rounded-full border border-gold-400/50 bg-ivory flex items-center justify-center text-noir-900 hover:bg-gold-500 hover:text-noir-950 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {featuredReviews
                .slice(reviewSlide, reviewSlide + visibleReviewCount)
                .map((rev, idx) => (
                  <ReviewCard
                    key={rev.id}
                    review={rev}
                    featured={idx === 1}
                    index={idx}
                  />
                ))}
            </AnimatePresence>
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              to="/reviews"
              className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] shadow-gold"
            >
              Read All Reviews & Share Yours
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ==================== 4-STEP PROCESS ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-28">
        <SectionHeading
          eyebrow="Effortless Planning"
          title="From First Message to"
          accent="Takeoff"
          subtitle="A calm, transparent four-step process so planning feels just as joyful as the vacation itself."
        />

        <div className="relative mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connecting gold line on desktop */}
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.1} className="relative">
              <div className="p-7 rounded-[24px] bg-white border border-sand/80 shadow-soft hover:border-gold-400/70 transition-colors h-full">
                <div className="w-12 h-12 rounded-full bg-noir-950 text-gold-300 font-display text-lg font-semibold flex items-center justify-center ring-4 ring-ivory relative z-10">
                  {item.step}
                </div>
                <h3 className="mt-5 font-display text-xl font-medium text-noir-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-noir-600">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
