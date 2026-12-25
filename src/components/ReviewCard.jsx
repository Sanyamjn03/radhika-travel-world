import { BadgeCheck, Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReviewCard({ review, featured = false, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className={`relative rounded-[22px] sm:rounded-[24px] p-5 sm:p-7 flex flex-col h-full transition-all duration-500 border ${
        featured
          ? 'bg-noir-900 text-ivory border-gold-500/35 shadow-elevated'
          : 'bg-white text-noir-900 border-sand/80 shadow-soft hover:border-gold-400/70 hover:shadow-elevated'
      }`}
    >
      {/* Top Row: Stars & Quote Icon */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.rating
                  ? 'fill-gold-400 text-gold-400'
                  : featured
                  ? 'text-ivory/20'
                  : 'text-sand'
              }`}
            />
          ))}
        </div>
        <Quote
          className={`w-8 h-8 ${
            featured ? 'text-gold-400/40' : 'text-gold-500/30'
          }`}
        />
      </div>

      {/* Quote */}
      <blockquote
        className={`mt-5 font-serif text-[19px] sm:text-[20px] leading-[1.55] italic ${
          featured ? 'text-ivory/95' : 'text-noir-800'
        }`}
      >
        “{review.quote}”
      </blockquote>

      {/* Trip Highlight Pill */}
      {review.tripHighlight && (
        <div
          className={`mt-5 px-3.5 py-2.5 rounded-xl text-[12.5px] leading-snug border ${
            featured
              ? 'bg-ivory/5 border-gold-400/25 text-gold-200'
              : 'bg-gold-50/80 border-gold-200 text-gold-900'
          }`}
        >
          <span className="font-semibold">Favorite moment:</span> {review.tripHighlight}
        </div>
      )}

      {/* Footer Reviewer Info */}
      <div
        className={`mt-auto pt-5 border-t flex items-center justify-between gap-3 ${
          featured ? 'border-ivory/10' : 'border-sand/70'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gold-gradient text-noir-950 font-display font-semibold text-sm flex items-center justify-center shadow-sm shrink-0">
            {review.initials}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span
                className={`font-semibold text-[14.5px] ${
                  featured ? 'text-ivory' : 'text-noir-950'
                }`}
              >
                {review.name}
              </span>
              {review.verified && (
                <BadgeCheck className="w-4 h-4 text-gold-500 shrink-0" />
              )}
            </div>
            <div
              className={`text-xs ${
                featured ? 'text-ivory/60' : 'text-noir-500'
              }`}
            >
              {review.location} • {review.date}
            </div>
          </div>
        </div>

        <span
          className={`hidden sm:inline-block px-2.5 py-1 rounded-full text-[10.5px] font-medium whitespace-nowrap ${
            featured
              ? 'bg-ivory/10 text-gold-200'
              : 'bg-cream text-noir-700 border border-sand/60'
          }`}
        >
          {review.category}
        </span>
      </div>

      {/* Package tag */}
      <div
        className={`mt-3 text-[11.5px] font-medium ${
          featured ? 'text-gold-300/90' : 'text-gold-700'
        }`}
      >
        Journey: {review.package}
      </div>
    </motion.article>
  );
}
