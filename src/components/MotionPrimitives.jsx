import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-gold-300 via-gold-500 to-gold-700"
    />
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.75,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.08 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.68, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value, suffix = '', decimals = 0, duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime = null;
    let rafId;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-IN');

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.42, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const alignClass =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[1px] bg-gold-500/70" />
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${
              dark ? 'text-gold-300' : 'text-gold-700'
            }`}
          >
            {eyebrow}
          </span>
          {align === 'center' && <span className="w-8 h-[1px] bg-gold-500/70" />}
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] font-medium tracking-[-0.01em] ${
          dark ? 'text-ivory' : 'text-noir-950'
        }`}
      >
        {title}{' '}
        {accent && (
          <span className={`italic font-serif font-medium ${dark ? 'text-gold-light' : 'text-gold-gradient'}`}>
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-[15px] sm:text-base leading-relaxed font-normal ${
            dark ? 'text-ivory/70' : 'text-noir-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
