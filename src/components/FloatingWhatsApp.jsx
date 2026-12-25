import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND } from '../data/travelData';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
        'Namaste Radhika Travel World! I would like to plan a luxury trip.'
      )}`}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 group flex items-center gap-2 sm:gap-2.5 px-3.5 py-3 sm:px-4 rounded-full bg-noir-950 text-gold-200 border border-gold-400/50 shadow-[0_14px_34px_-10px_rgba(13,12,11,0.5)] hover:bg-gold-500 hover:text-noir-950 transition-colors"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
      </span>
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.08em]">
        Concierge
      </span>
    </motion.a>
  );
}
