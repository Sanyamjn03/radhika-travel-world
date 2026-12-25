import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CATEGORIES, PACKAGES } from '../data/travelData';
import PackageCard from '../components/PackageCard';
import {
  LUXURY_EASE,
  Reveal,
  SectionHeading,
} from '../components/MotionPrimitives';

export default function PackagesPage({ onSelectPackage, onOpenInquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('cat') || 'all');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const catParam = searchParams.get('cat');
    const qParam = searchParams.get('q');
    if (catParam) setCategory(catParam);
    if (qParam !== null) setQuery(qParam);
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('cat');
    else next.set('cat', catId);
    setSearchParams(next, { replace: true });
  };

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PACKAGES.filter((pkg) => {
      const matchCat = category === 'all' || pkg.category.includes(category);
      const matchQ =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.region.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    } else if (sortBy === 'days') {
      list = [...list].sort((a, b) => a.days - b.days);
    }

    return list;
  }, [category, query, sortBy]);

  const clearFilters = () => {
    setCategory('all');
    setQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="bg-ivory min-h-screen pt-24 sm:pt-28 pb-20 sm:pb-24">
      {/* Header */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="Explore The World"
          title="Handcrafted Tour"
          accent="Packages"
          subtitle="Filter by travel style, destination, or duration. Every itinerary can be customized privately around your dates and preferences."
        />

        {/* Filter Bar */}
        <Reveal delay={0.12} className="mt-12 rounded-[26px] bg-white border border-sand/80 shadow-soft p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-gold-700 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Maldives, Dubai, Europe, Kerala..."
                className="w-full pl-11 pr-9 py-3 rounded-full bg-cream/70 border border-sand text-sm text-noir-950 placeholder:text-noir-400 focus:outline-none focus:border-gold-500 transition-colors"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-noir-400 hover:text-noir-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-noir-500 font-semibold">
                <SlidersHorizontal className="w-4 h-4 text-gold-700" />
                Sort
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-cream/70 border border-sand text-sm font-medium text-noir-900 focus:outline-none focus:border-gold-500 cursor-pointer"
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="days">Shortest Duration</option>
              </select>
            </div>
          </div>

          {/* Animated Category Chips */}
          <div className="mt-5 pt-5 border-t border-sand/60 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                    active ? 'text-noir-950' : 'text-noir-600 hover:text-noir-950 bg-cream/50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pkg-page-filter-pill"
                      transition={{ duration: 0.32, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-gold-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}

            <div className="w-full sm:w-auto sm:ml-auto pt-1 sm:pt-0 text-xs text-noir-500 font-medium">
              Showing <span className="font-semibold text-noir-950">{filteredPackages.length}</span>{' '}
              {filteredPackages.length === 1 ? 'journey' : 'journeys'}
            </div>
          </div>
        </Reveal>

        {/* Results Grid */}
        {filteredPackages.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg, idx) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={idx}
                  onSelect={onSelectPackage}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-16 text-center py-16 px-6 rounded-[28px] bg-white border border-sand">
            <h3 className="font-display text-2xl text-noir-950">
              No matching packages found
            </h3>
            <p className="mt-2 text-sm text-noir-600 max-w-md mx-auto">
              Try adjusting your search or ask us to craft a custom itinerary for{' '}
              <span className="font-semibold text-noir-900">“{query}”</span>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <button
                onClick={clearFilters}
                className="px-6 py-3 rounded-full border border-noir-900 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-cream cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                onClick={() => onOpenInquiry?.(query)}
                className="btn-gold px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
              >
                Request Custom Trip
              </button>
            </div>
          </div>
        )}

        {/* Custom Itinerary Banner */}
        <Reveal className="mt-20 rounded-[30px] bg-noir-950 text-ivory p-8 sm:p-12 relative overflow-hidden noir-grain border border-gold-500/30">
          <div className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold-300 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Tailor-Made Holidays
              </div>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-medium">
                Looking for a <span className="italic text-gold-light">custom destination?</span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ivory/70 leading-relaxed">
                From Japan cherry blossoms and Amalfi Coast drives to Kashmir houseboats
                and Singapore cruises—we build bespoke itineraries for any occasion.
              </p>
            </div>
            <button
              onClick={() => onOpenInquiry?.()}
              className="btn-gold w-full sm:w-auto px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.12em] shrink-0 shadow-gold cursor-pointer text-center"
            >
              Design My Itinerary
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
