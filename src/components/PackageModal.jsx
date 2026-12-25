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
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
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
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-ivory rounded-[28px] overflow-hidden shadow-2xl border border-gold-400/40 flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close package details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-noir-950/75 text-ivory hover:bg-gold-500 hover:text-noir-950 backdrop-blur flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1">
              {/* Hero banner */}
              <div className="relative h-64 sm:h-80 overflow-hidden bg-cream">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/85 via-noir-950/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-ivory">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-gold-500 text-noir-950 text-[11px] font-semibold uppercase tracking-[0.14em]">
                      {pkg.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ivory/20 backdrop-blur text-[12px]">
                      <Star className="w-3.5 h-3.5 fill-gold-300 text-gold-300" />
                      {pkg.rating.toFixed(1)} ({pkg.reviewsCount} reviews)
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-4xl font-medium leading-tight">
                    {pkg.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ivory/85">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-gold-300" /> {pkg.destination}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-gold-300" /> {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gold-300" /> Best: {pkg.bestSeason}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-gold-300" /> {pkg.groupSize}
                    </span>
                  </div>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8">
                <p className="text-[15px] leading-relaxed text-noir-700">{pkg.summary}</p>

                {/* Tabs */}
                <div className="mt-6 flex items-center gap-2 border-b border-sand">
                  {[
                    { id: 'itinerary', label: 'Day-by-Day Itinerary' },
                    { id: 'highlights', label: 'Inclusions & Highlights' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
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
                            <div className="shrink-0 w-14 h-14 rounded-2xl bg-champagne flex flex-col items-center justify-center border border-gold-300/60">
                              <span className="text-[9px] uppercase tracking-[0.18em] text-gold-800 font-semibold">
                                Day
                              </span>
                              <span className="font-display text-xl font-semibold text-noir-950 leading-none">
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
            <div className="px-6 sm:px-8 py-4 bg-white border-t border-sand flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.18em] text-noir-500">
                  All-Inclusive Starting Price
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-noir-950">
                    {formatINR(pkg.price)}
                  </span>
                  <span className="text-xs text-noir-400 line-through">
                    {formatINR(pkg.originalPrice)}
                  </span>
                  <span className="text-xs text-noir-600">/ person</span>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-noir-900/20 text-noir-900 text-xs font-semibold uppercase tracking-[0.08em] hover:border-gold-500 hover:bg-gold-50 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold-700" />
                  WhatsApp
                </a>
                <button
                  onClick={() => {
                    onClose();
                    onInquire?.(pkg.title);
                  }}
                  className="btn-gold px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.08em] shadow-gold cursor-pointer"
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
