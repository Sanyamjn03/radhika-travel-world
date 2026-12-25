import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, CheckCircle2, PenLine, Star, X } from 'lucide-react';
import { PACKAGES, RATING_BREAKDOWN } from '../data/travelData';
import ReviewCard from '../components/ReviewCard';
import { LUXURY_EASE, Reveal, SectionHeading } from '../components/MotionPrimitives';

const REVIEW_FILTERS = ['All', 'Honeymoon', 'Family', 'Luxury', 'Domestic'];

export default function ReviewsPage({ reviews, onAddReview }) {
  const [filter, setFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const [draft, setDraft] = useState({
    name: '',
    location: '',
    package: PACKAGES[0].title,
    category: 'Honeymoon',
    rating: 5,
    tripHighlight: '',
    quote: '',
  });

  const filteredReviews = useMemo(() => {
    if (filter === 'All') return reviews;
    return reviews.filter((r) => r.category === filter);
  }, [reviews, filter]);

  const avgRating = useMemo(() => {
    if (!reviews.length) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const parts = draft.name.trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');

    const monthYear = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    onAddReview({
      id: `rev-${Date.now()}`,
      name: draft.name.trim(),
      location: draft.location.trim() || 'India',
      package: draft.package,
      category: draft.category,
      rating: draft.rating,
      date: monthYear,
      quote: draft.quote.trim(),
      tripHighlight: draft.tripHighlight.trim(),
      verified: true,
      initials: initials || 'RT',
    });

    setDraft({
      name: '',
      location: '',
      package: PACKAGES[0].title,
      category: 'Honeymoon',
      rating: 5,
      tripHighlight: '',
      quote: '',
    });
    setFormOpen(false);
    setFilter('All');
    setToast(true);
    setTimeout(() => setToast(false), 4500);
  };

  return (
    <div className="bg-ivory min-h-screen pt-24 sm:pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="Guest Testimonials"
          title="Verified Traveler"
          accent="Reviews"
          subtitle="Real stories from guests who trusted Radhika Travel World with their honeymoons, milestone celebrations, and family vacations."
        />

        {/* Toast confirmation */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 z-[65] w-[calc(100%-2rem)] max-w-md px-5 py-3 rounded-2xl sm:rounded-full bg-noir-950 text-gold-200 border border-gold-400/50 shadow-elevated flex items-center justify-center gap-2.5 text-sm text-center"
            >
              <CheckCircle2 className="w-4 h-4 text-gold-400" />
              Thank you! Your review is now live on this page.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rating Summary Card */}
        <Reveal delay={0.12} className="mt-10 sm:mt-12 rounded-[26px] sm:rounded-[30px] bg-noir-950 text-ivory border border-gold-500/30 shadow-elevated p-5 sm:p-10 relative overflow-hidden noir-grain">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            {/* Big Score */}
            <div className="lg:col-span-4 text-center lg:text-left lg:border-r lg:border-ivory/10 lg:pr-8">
              <div className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold">
                Overall Experience
              </div>
              <div className="mt-2 flex items-baseline justify-center lg:justify-start gap-2">
                <span className="font-display text-5xl sm:text-6xl font-medium text-gold-light">
                  {avgRating}
                </span>
                <span className="text-xl text-ivory/50">/ 5.0</span>
              </div>
              <div className="mt-2 flex items-center justify-center lg:justify-start gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-ivory/70">
                <BadgeCheck className="w-4 h-4 text-gold-400" />
                Based on {1240 + reviews.length} verified traveler reviews
              </div>
            </div>

            {/* Animated Bars */}
            <div className="lg:col-span-5 space-y-2.5">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="text-xs font-medium text-ivory/80 w-10">
                    {row.stars} star
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-ivory/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.pct}%` }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.9, ease: LUXURY_EASE }}
                      className="h-full rounded-full bg-gold-gradient"
                    />
                  </div>
                  <span className="text-xs text-gold-200 w-9 text-right">
                    {row.pct}%
                  </span>
                </div>
              ))}
            </div>

            {/* Write a Review CTA */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right">
              <div className="font-script text-3xl text-gold-300 leading-none">
                Traveled with us?
              </div>
              <p className="mt-1.5 text-xs text-ivory/65 max-w-[200px]">
                Share your favorite moment to inspire fellow explorers.
              </p>
              <button
                onClick={() => setFormOpen(true)}
                className="btn-gold mt-4 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-2 shadow-gold cursor-pointer"
              >
                <PenLine className="w-4 h-4" />
                Write a Review
              </button>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.18} className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap gap-1.5 sm:gap-2 p-2 sm:p-1.5 rounded-2xl sm:rounded-full bg-cream border border-sand/80">
            {REVIEW_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                    active ? 'text-noir-950' : 'text-noir-600 hover:text-noir-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="review-filter-pill"
                      transition={{ duration: 0.32, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-gold-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
          <div className="text-xs text-noir-500 font-medium">
            Showing <span className="font-semibold text-noir-950">{filteredReviews.length}</span>{' '}
            featured stories
          </div>
        </Reveal>

        {/* Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredReviews.map((rev, idx) => (
            <ReviewCard
              key={rev.id}
              review={rev}
              featured={idx === 0}
              index={idx}
            />
          ))}
        </div>
      </div>

      {/* Write Review Modal */}
      <AnimatePresence>
        {formOpen && (
          <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFormOpen(false)}
              className="absolute inset-0 bg-noir-950/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 36 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 36 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="relative w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-ivory border border-gold-400/50 shadow-2xl p-5 sm:p-8 max-h-[92svh] overflow-y-auto overscroll-contain"
            >
              <button
                onClick={() => setFormOpen(false)}
                aria-label="Close review modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream hover:bg-champagne flex items-center justify-center text-noir-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="font-display text-3xl text-noir-950">
                Share Your <span className="italic text-gold-gradient">Story</span>
              </h3>
              <p className="mt-1 text-sm text-noir-600">
                Tell others about your journey with Radhika Travel World.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Interactive Star Rating */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                    Your Rating
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setDraft({ ...draft, rating: star })}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= draft.rating
                              ? 'fill-gold-500 text-gold-500'
                              : 'text-sand'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm font-semibold text-noir-800">
                      {draft.rating}.0 / 5
                    </span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Neha & Karan"
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                      City *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ahmedabad"
                      value={draft.location}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                      Package Taken
                    </label>
                    <select
                      value={draft.package}
                      onChange={(e) => setDraft({ ...draft, package: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm focus:outline-none focus:border-gold-500"
                    >
                      {PACKAGES.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="Custom Bespoke Journey">Custom Bespoke Journey</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                      Trip Type
                    </label>
                    <select
                      value={draft.category}
                      onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm focus:outline-none focus:border-gold-500"
                    >
                      <option>Honeymoon</option>
                      <option>Family</option>
                      <option>Luxury</option>
                      <option>Domestic</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                    Favorite Moment
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Private sunset yacht cruise"
                    value={draft.tripHighlight}
                    onChange={(e) => setDraft({ ...draft, tripHighlight: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Share how your experience felt..."
                    value={draft.quote}
                    onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm focus:outline-none focus:border-gold-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] shadow-gold cursor-pointer"
                >
                  Publish My Review
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
