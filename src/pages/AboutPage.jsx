import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Crown, Heart, ShieldCheck, Headphones } from 'lucide-react';
import { BRAND, PROCESS_STEPS, STATS, WHY_CHOOSE } from '../data/travelData';
import {
  AnimatedCounter,
  Reveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const ICON_MAP = {
  compass: Compass,
  shield: ShieldCheck,
  headphones: Headphones,
  crown: Crown,
};

export default function AboutPage({ onOpenInquiry }) {
  return (
    <div className="bg-ivory min-h-screen pt-24 sm:pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Hero Split */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-gold-700 font-semibold">
              <Heart className="w-3.5 h-3.5 text-gold-600" />
              Our Story
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-noir-950">
              Curating Journeys{' '}
              <span className="italic font-serif text-gold-gradient">With Radhika</span>
            </h1>
            <p className="mt-5 text-[15.5px] leading-relaxed text-noir-600">
              Born from a genuine passion for discovering beauty across cultures,
              <span className="font-semibold text-noir-900"> Radhika Travel World</span>{' '}
              was founded with a simple promise: every trip should feel effortless,
              deeply personal, and extraordinarily memorable.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-noir-600">
              Whether it’s your first international flight, a golden honeymoon over
              turquoise lagoons, or a multi-generation family celebration in Europe,
              we handle every stay, transfer, dining preference, and visa detail as
              if we were planning it for our own family.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                onClick={() => onOpenInquiry?.()}
                className="btn-gold px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
              >
                Start Planning With Us
              </button>
              <Link
                to="/packages"
                className="px-7 py-3.5 rounded-full border border-noir-950 text-noir-950 hover:bg-noir-950 hover:text-gold-200 transition-colors text-xs font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-2"
              >
                Browse Packages <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-6 flex justify-center">
            <div className="relative p-6 sm:p-12 rounded-[28px] sm:rounded-[36px] bg-white border border-gold-300/60 shadow-elevated max-w-md w-full text-center">
              <div className="w-44 h-44 sm:w-64 sm:h-64 mx-auto rounded-full overflow-hidden ring-4 ring-gold-400/60 shadow-gold bg-[#fdfbf7]">
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>
              <div className="mt-6 font-display text-2xl text-noir-950">
                {BRAND.name}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.26em] text-gold-700 font-semibold">
                {BRAND.tagline}
              </div>
              <div className="gold-rule my-5" />
              <p className="text-sm italic font-serif text-noir-600 text-[17px]">
                “We don’t just book itineraries—we design stories you’ll retell for a lifetime.”
              </p>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <section className="mt-20 rounded-[30px] bg-noir-950 text-ivory py-14 px-6 border border-gold-500/30 noir-grain">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <div className="font-display text-4xl sm:text-5xl text-gold-light">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-ivory/65">
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Pillars */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Our Values"
            title="Why Travelers Choose"
            accent="Radhika"
            subtitle="Luxury is never just about five-star hotels—it’s about calm, trust, and genuine human warmth."
          />
          <StaggerGrid className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item) => {
              const Icon = ICON_MAP[item.icon] || Compass;
              return (
                <StaggerItem key={item.title}>
                  <div className="p-6 rounded-[24px] bg-white border border-sand/80 shadow-soft h-full">
                    <div className="w-12 h-12 rounded-2xl bg-champagne border border-gold-300/70 flex items-center justify-center text-gold-800">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-medium text-noir-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-noir-600">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>

        {/* Process */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="How We Craft"
            title="Your Seamless"
            accent="Journey"
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.08}>
                <div className="p-6 rounded-[24px] bg-cream/70 border border-sand h-full">
                  <div className="font-display text-3xl text-gold-600 font-semibold">
                    {step.step}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-medium text-noir-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-noir-600">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
