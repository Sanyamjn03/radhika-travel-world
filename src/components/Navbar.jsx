import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X, Sparkles } from 'lucide-react';
import { BRAND } from '../data/travelData';
import { LUXURY_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/packages', label: 'Packages' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solidHeader
          ? 'bg-ivory/95 backdrop-blur-xl border-b border-gold-500/20 shadow-[0_8px_30px_-18px_rgba(20,19,17,0.18)] py-3'
          : 'bg-gradient-to-b from-noir-950/65 via-noir-950/30 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div
            className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 transition-all duration-500 bg-[#fdfbf7] shadow-md ${
              solidHeader
                ? 'ring-gold-500/80 group-hover:ring-gold-600'
                : 'ring-gold-300/90 group-hover:ring-gold-200'
            }`}
          >
            <img
              src={BRAND.logo}
              alt="Radhika Travel World logo"
              className="w-full h-full object-cover scale-[1.03] group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="leading-none">
            <div
              className={`font-display text-[17px] sm:text-[21px] font-semibold tracking-[0.01em] transition-colors ${
                solidHeader ? 'text-noir-950' : 'text-ivory'
              }`}
            >
              Radhika
            </div>
            <div
              className={`text-[9px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.26em] font-medium mt-1 transition-colors ${
                solidHeader ? 'text-gold-700' : 'text-gold-200'
              }`}
            >
              Travel World
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 border transition-all duration-500 border-transparent">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-4 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                  isActive
                    ? solidHeader
                      ? 'text-noir-950'
                      : 'text-gold-200'
                    : solidHeader
                    ? 'text-noir-600 hover:text-noir-950'
                    : 'text-ivory/85 hover:text-ivory'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ duration: 0.4, ease: LUXURY_EASE }}
                      className={`absolute left-4 right-4 bottom-0.5 h-[2px] rounded-full ${
                        solidHeader
                          ? 'bg-gradient-to-r from-gold-400 via-gold-600 to-gold-400'
                          : 'bg-gold-300'
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
            className={`hidden xl:flex items-center gap-2 text-[12.5px] font-medium tracking-wide transition-colors ${
              solidHeader
                ? 'text-noir-700 hover:text-gold-700'
                : 'text-ivory/90 hover:text-gold-200'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-gold-500" />
            <span>{BRAND.phone}</span>
          </a>
          <button
            onClick={() => onOpenInquiry?.()}
            className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[12.5px] font-semibold tracking-[0.06em] uppercase shadow-gold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Plan Trip
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className={`lg:hidden p-2 rounded-full border transition-colors ${
            solidHeader
              ? 'text-noir-950 border-gold-500/30 bg-ivory'
              : 'text-ivory border-ivory/30 bg-noir-950/30 backdrop-blur'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="lg:hidden overflow-y-auto max-h-[calc(100svh-68px)] bg-ivory border-t border-gold-500/20"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-medium text-[15px] transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-champagne/70 text-noir-950 border border-gold-400/40'
                        : 'text-noir-700 hover:bg-cream'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-gold-600 text-xs">→</span>
                </NavLink>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry?.();
                }}
                className="btn-gold mt-3 py-3.5 rounded-full text-[13px] font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Plan Your Journey
              </button>
              <a
                href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                className="mt-2 py-2.5 text-center text-sm text-noir-600 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-gold-600" />
                {BRAND.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
