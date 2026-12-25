import { motion } from 'framer-motion';
import { Clock, MapPin, Star } from 'lucide-react';

export default function PackageCard({ pkg, onSelect, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-[24px] overflow-hidden border border-sand/70 shadow-soft hover:shadow-elevated hover:border-gold-400/70 transition-all duration-500 flex flex-col h-full"
    >
      {/* Image */}
      <div
        onClick={() => onSelect?.(pkg)}
        className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-cream"
      >
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-950/65 via-noir-950/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] bg-noir-950/75 text-gold-200 backdrop-blur-md border border-gold-400/35">
            {pkg.badge}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] sm:text-[12px] font-semibold bg-ivory/95 text-noir-950 backdrop-blur-md shadow-sm">
            <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            {pkg.rating.toFixed(1)}
          </span>
        </div>

        {/* Bottom Overlay Destination */}
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-2 text-ivory">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-gold-200 font-medium truncate max-w-full">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{pkg.destination}</span>
            </div>
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] bg-noir-950/55 backdrop-blur-sm px-2.5 py-1 rounded-full border border-ivory/20 shrink-0 whitespace-nowrap">
            <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-300" />
            <span>{pkg.duration}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3
            onClick={() => onSelect?.(pkg)}
            className="font-display text-[19px] sm:text-[21px] leading-[1.25] font-medium text-noir-950 group-hover:text-gold-700 transition-colors cursor-pointer"
          >
            {pkg.title}
          </h3>
        </div>
        <p className="mt-2.5 text-[14px] leading-relaxed text-noir-600 line-clamp-2">
          {pkg.summary}
        </p>

        {/* Highlights micro-list */}
        <div className="mt-4 pt-4 border-t border-sand/60 flex flex-wrap gap-1.5">
          {pkg.category.slice(0, 3).map((cat) => (
            <span
              key={cat}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium capitalize bg-cream text-noir-700 border border-sand/70"
            >
              {cat}
            </span>
          ))}
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-gold-50 text-gold-800 border border-gold-200">
            {pkg.bestSeason}
          </span>
        </div>

        {/* Footer Price + Action */}
        <div className="mt-auto pt-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[10.5px] uppercase tracking-[0.16em] text-noir-500 font-medium">
              Starting From
            </div>
            <div className="flex items-baseline gap-2 mt-0.5 flex-wrap">
              <span className="font-display text-xl sm:text-2xl font-semibold text-noir-950">
                ₹{pkg.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-noir-400 line-through">
                ₹{pkg.originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="text-[11px] text-noir-500">per person • {pkg.reviewsCount} reviews</div>
          </div>

          <button
            onClick={() => onSelect?.(pkg)}
            className="px-4 py-2.5 rounded-full bg-noir-950 text-ivory text-[11.5px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase hover:bg-gold-600 hover:text-noir-950 transition-all duration-300 shadow-sm shrink-0 cursor-pointer"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
