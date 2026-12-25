import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { BRAND } from '../data/travelData';

export default function Footer({ onOpenInquiry }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-noir-950 text-ivory overflow-hidden noir-grain">
      {/* Top golden hairline */}
      <div className="gold-rule" />

      {/* Subtle warm radial glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gold-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-12">
        {/* Top CTA strip */}
        <div className="rounded-[24px] sm:rounded-[28px] border border-gold-500/25 bg-noir-900/70 backdrop-blur p-6 sm:p-10 mb-12 sm:mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="font-script text-3xl text-gold-300 leading-none mb-1">
              With Radhika
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-ivory">
              Ready to turn your next holiday into a{' '}
              <span className="italic text-gold-light">timeless memory?</span>
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
            <button
              onClick={() => onOpenInquiry?.()}
              className="btn-gold w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer text-center"
            >
              Plan My Trip
            </button>
            <Link
              to="/packages"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-gold-400/40 text-gold-200 hover:bg-gold-500/10 text-xs font-semibold uppercase tracking-[0.1em] transition-colors inline-flex items-center justify-center gap-2"
            >
              Explore Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-ivory/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-gold-400/70 bg-[#fdfbf7] shrink-0 shadow-lg">
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-ivory leading-none">
                  Radhika
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.28em] text-gold-300 mt-1.5">
                  Travel World
                </div>
                <div className="text-[11px] text-ivory/50 mt-1 italic font-serif">
                  {BRAND.tagline}
                </div>
              </div>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-ivory/65 max-w-sm">
              Crafting soulful luxury journeys, romantic honeymoons, and effortless
              family vacations across India and the world—always with personal warmth.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              {[
                { label: 'Home', to: '/' },
                { label: 'All Packages', to: '/packages' },
                { label: 'Traveler Reviews', to: '/reviews' },
                { label: 'Our Story', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-gold-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300 mb-4">
              Concierge Desk
            </h4>
            <ul className="space-y-3 text-sm text-ivory/70">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="hover:text-gold-200 transition-colors">
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-gold-200 transition-colors">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{BRAND.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300 mb-4">
              Private Travel Notes
            </h4>
            <p className="text-sm text-ivory/65 leading-relaxed">
              Receive seasonal luxury offers, visa tips, and handpicked new escapes.
            </p>
            {subscribed ? (
              <div className="mt-4 p-3.5 rounded-2xl bg-gold-500/15 border border-gold-400/40 text-gold-200 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Welcome aboard our travel journal!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="px-4 py-3 rounded-full bg-noir-900 border border-ivory/15 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold-400"
                />
                <button
                  type="submit"
                  className="btn-gold py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/45">
          <div>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Crafted with care</span>
            <span className="text-gold-400">♦</span>
            <span className="font-script text-lg text-gold-300 leading-none">With Radhika</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
