import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  Users,
  X,
} from 'lucide-react';
import { BRAND, formatINR } from '../data/travelData';
import { LUXURY_EASE } from './MotionPrimitives';

export default function PackageModal({ pkg, onClose, onInquire }) {
  const [activeTab, setActiveTab] = useState('itinerary');

  useEffect(() => {
    setActiveTab('itinerary');
  }, [pkg?.id]);

  useEffect(() => {
    if (!pkg) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [pkg, onClose]);

  const whatsappUrl = pkg
    ? `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
        `Namaste Radhika Travel World! I am interested in the "${pkg.title}" (${pkg.duration}) package starting from ${formatINR(pkg.price)} per person. Please share details & availability.`
      )}`
    : '#';

  return (
    <AnimatePresence>
      {pkg && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-noir-950/70 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 36 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="relative w-full max-w-4xl max-h-[92svh] sm:max-h-[90vh] bg-ivory rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl border border-gold-400/40 flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close package details"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-noir-950/75 text-ivory hover:bg-gold-500 hover:text-noir-950 backdrop-blur flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 overscroll-contain">
              {/* Hero banner */}
              <div className="relative h-56 sm:h-80 overflow-hidden bg-cream">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/90 via-noir-950/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 text-ivory">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-gold-500 text-noir-950 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
                      {pkg.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ivory/20 backdrop-blur text-[11px] sm:text-[12px]">
                      <Star className="w-3.5 h-3.5 fill-gold-300 text-gold-300" />
                      {pkg.rating.toFixed(1)} ({pkg.reviewsCount} reviews)
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-4xl font-medium leading-tight">
                    {pkg.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-ivory/85">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-300" /> {pkg.destination}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-300" /> {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-300" /> Best: {pkg.bestSeason}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-300" /> {pkg.groupSize}
                    </span>
                  </div>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-5 sm:p-8">
                <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-noir-700">{pkg.summary}</p>

                {/* Tabs */}
                <div className="mt-5 sm:mt-6 flex items-center gap-1 sm:gap-2 border-b border-sand overflow-x-auto no-scrollbar">
                  {[
                    { id: 'itinerary', label: 'Day-by-Day Itinerary' },
                    { id: 'highlights', label: 'Inclusions & Highlights' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        activeTab === tab.id ? 'text-noir-950' : 'text-noir-500 hover:text-noir-800'
                      }`}
                    >
                      {tab.label}
                      {activeTab === tab.id && (
                        <motion.span
                          layoutId="modal-tab-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-500"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-6 min-h-[200px]">
                  <AnimatePresence mode="wait">
                    {activeTab === 'itinerary' ? (
                      <motion.div
                        key="itinerary"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        {pkg.itinerary.map((item) => (
                          <div
                            key={item.day}
                            className="flex gap-4 p-4 rounded-2xl bg-white border border-sand/70 hover:border-gold-400/60 transition-colors"
                          >
                            <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-champagne flex flex-col items-center justify-center border border-gold-300/60">
                              <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-gold-800 font-semibold">
                                Day
                              </span>
                              <span className="font-display text-lg sm:text-xl font-semibold text-noir-950 leading-none">
                                {String(item.day).padStart(2, '0')}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-display text-lg font-semibold text-noir-950">
                                {item.title}
                              </h4>
                              <p className="mt-1 text-sm leading-relaxed text-noir-600">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="highlights"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="grid sm:grid-cols-2 gap-3.5"
                      >
                        {pkg.highlights.map((hl) => (
                          <div
                            key={hl}
                            className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-sand/70"
                          >
                            <div className="mt-0.5 w-6 h-6 rounded-full bg-gold-100 border border-gold-300 flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 text-gold-800" />
                            </div>
                            <span className="text-sm leading-relaxed text-noir-800">{hl}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="px-4 sm:px-8 py-3.5 sm:py-4 bg-white border-t border-sand flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-baseline justify-between sm:block">
                <div className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.16em] text-noir-500">
                  Starting Price
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-noir-950">
                    {formatINR(pkg.price)}
                  </span>
                  <span className="text-xs text-noir-400 line-through hidden min-[380px]:inline">
                    {formatINR(pkg.originalPrice)}
                  </span>
                  <span className="text-[11px] sm:text-xs text-noir-600">/ person</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3 rounded-full border border-noir-900/20 text-noir-900 text-[11.5px] sm:text-xs font-semibold uppercase tracking-[0.08em] hover:border-gold-500 hover:bg-gold-50 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold-700 shrink-0" />
                  WhatsApp
                </a>
                <button
                  onClick={() => {
                    onClose();
                    onInquire?.(pkg.title);
                  }}
                  className="btn-gold px-4 sm:px-6 py-3 rounded-full text-[11.5px] sm:text-xs font-semibold uppercase tracking-[0.06em] sm:tracking-[0.08em] shadow-gold cursor-pointer whitespace-nowrap"
                >
                  Customize & Book
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
