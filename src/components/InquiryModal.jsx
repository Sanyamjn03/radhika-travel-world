import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Send, Sparkles, X } from 'lucide-react';
import { BRAND, PACKAGES } from '../data/travelData';
import { LUXURY_EASE } from './MotionPrimitives';

export default function InquiryModal({ isOpen, initialDestination = '', onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: initialDestination || '',
    travelers: '2 Guests',
    month: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        destination: initialDestination || prev.destination,
      }));
    }
  }, [isOpen, initialDestination]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-noir-950/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 36 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="relative w-full max-w-lg max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-[28px] sm:rounded-[28px] bg-ivory border border-gold-400/40 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close inquiry modal"
              className="sticky sm:absolute top-4 right-4 ml-auto mt-4 mr-4 sm:m-0 z-10 w-9 h-9 rounded-full bg-cream hover:bg-champagne flex items-center justify-center text-noir-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="px-5 pb-6 pt-0 sm:p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gold-100 border border-gold-300 flex items-center justify-center text-gold-700 mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl text-noir-950">
                    Thank You, <span className="italic text-gold-gradient">{form.name || 'Traveler'}</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-noir-600 max-w-sm mx-auto">
                    Your bespoke inquiry for{' '}
                    <span className="font-semibold text-noir-900">
                      {form.destination || 'your dream escape'}
                    </span>{' '}
                    has been received. Our concierge team will reach out within 24 hours.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                        `Hi Radhika Travel World! My name is ${form.name}. I just submitted an inquiry for ${form.destination || 'a holiday'} (${form.travelers}).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.08em]"
                    >
                      Chat on WhatsApp Now
                    </a>
                    <button
                      onClick={onClose}
                      className="px-6 py-3 rounded-full border border-sand text-xs font-semibold uppercase tracking-[0.08em] text-noir-800 hover:bg-cream cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-700 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Bespoke Travel Concierge
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-medium text-noir-950">
                    Plan Your <span className="italic text-gold-gradient">Dream Escape</span>
                  </h3>
                  <p className="mt-1.5 text-sm text-noir-600">
                    Share a few details and we will craft a tailored itinerary & quote.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Aarav Patel"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm text-noir-900 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 98XXX XXXXX"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm text-noir-900 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                        Destination or Package
                      </label>
                      <input
                        list="rtw-destinations"
                        placeholder="Maldives, Dubai, Switzerland, Bali..."
                        value={form.destination}
                        onChange={(e) => setForm({ ...form, destination: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm text-noir-900 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                      <datalist id="rtw-destinations">
                        {PACKAGES.map((p) => (
                          <option key={p.id} value={p.title} />
                        ))}
                      </datalist>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Travelers
                        </label>
                        <select
                          value={form.travelers}
                          onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm text-noir-900 focus:outline-none focus:border-gold-500 transition-colors"
                        >
                          <option>2 Guests (Couple)</option>
                          <option>3 – 4 Guests (Family)</option>
                          <option>5 – 8 Guests (Group)</option>
                          <option>9+ Guests (Large Group)</option>
                          <option>Solo Traveler</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Preferred Month
                        </label>
                        <input
                          type="month"
                          value={form.month}
                          onChange={(e) => setForm({ ...form, month: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm text-noir-900 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                        Special Requests
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Honeymoon surprise, Jain/veg meals, flight inclusions..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-sm text-noir-900 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-gold w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 shadow-gold cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Request Custom Proposal
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
