import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, PACKAGES } from '../data/travelData';
import { Reveal, SectionHeading } from '../components/MotionPrimitives';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: '',
    guests: '2 Guests',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-ivory min-h-screen pt-24 sm:pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="Private Concierge"
          title="Let’s Plan Your Next"
          accent="Escape"
          subtitle="Reach out for a bespoke itinerary, honeymoon quote, group tour inquiry, or visa guidance. Our desk responds within 24 hours."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="rounded-[26px] sm:rounded-[28px] bg-noir-950 text-ivory p-6 sm:p-8 border border-gold-500/30 noir-grain shadow-elevated">
              <div className="font-script text-3xl text-gold-300 leading-none">
                With Radhika
              </div>
              <h3 className="mt-1 font-display text-2xl font-medium">
                Direct Concierge Desk
              </h3>
              <p className="mt-2 text-sm text-ivory/70 leading-relaxed">
                Speak directly with our travel designers—no call centers, no scripts,
                just thoughtful recommendations.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-ivory/5 border border-ivory/10 hover:border-gold-400/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-gold-300">
                      Call Us
                    </div>
                    <div className="text-sm font-medium text-ivory mt-0.5">
                      {BRAND.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-ivory/5 border border-ivory/10 hover:border-gold-400/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-gold-300">
                      Email
                    </div>
                    <div className="text-sm font-medium text-ivory mt-0.5 break-all">
                      {BRAND.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-ivory/5 border border-ivory/10">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-gold-300">
                      Office Lounge
                    </div>
                    <div className="text-sm text-ivory/85 mt-0.5 leading-snug">
                      {BRAND.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-ivory/5 border border-ivory/10">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-gold-300">
                      Concierge Hours
                    </div>
                    <div className="text-sm text-ivory/85 mt-0.5">
                      {BRAND.hours}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                  'Namaste Radhika Travel World! I would love to discuss a custom holiday.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn-gold mt-6 w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Instantly on WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Inquiry Form Column */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-[26px] sm:rounded-[28px] bg-white border border-sand/80 shadow-soft p-5 sm:p-10">
              {sent ? (
                <div className="text-center py-14">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gold-100 border border-gold-300 flex items-center justify-center text-gold-700 mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl text-noir-950">
                    Inquiry Received!
                  </h3>
                  <p className="mt-3 text-sm text-noir-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-noir-900">{form.name}</span>.
                    Our travel designer will connect with you shortly to craft your custom proposal.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', phone: '', email: '', destination: '', guests: '2 Guests', message: '' });
                    }}
                    className="mt-6 px-6 py-3 rounded-full border border-noir-900 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-cream cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-3xl font-medium text-noir-950">
                    Tell Us About Your <span className="italic text-gold-gradient">Dream Trip</span>
                  </h3>
                  <p className="mt-1.5 text-sm text-noir-600">
                    Every detail is kept private and used only to prepare your bespoke proposal.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-ivory/70 border border-sand text-sm focus:outline-none focus:border-gold-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-4 py-3 rounded-xl bg-ivory/70 border border-sand text-sm focus:outline-none focus:border-gold-500"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-ivory/70 border border-sand text-sm focus:outline-none focus:border-gold-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                          Number of Guests
                        </label>
                        <select
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-ivory/70 border border-sand text-sm focus:outline-none focus:border-gold-500"
                        >
                          <option>2 Guests (Couple)</option>
                          <option>3 – 4 Guests (Family)</option>
                          <option>5 – 8 Guests (Group)</option>
                          <option>9+ Guests (Large Group)</option>
                          <option>Solo Traveler</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                        Preferred Destination or Package
                      </label>
                      <input
                        list="contact-packages"
                        value={form.destination}
                        onChange={(e) => setForm({ ...form, destination: e.target.value })}
                        placeholder="Maldives, Switzerland, Dubai, Bali, Rajasthan..."
                        className="w-full px-4 py-3 rounded-xl bg-ivory/70 border border-sand text-sm focus:outline-none focus:border-gold-500"
                      />
                      <datalist id="contact-packages">
                        {PACKAGES.map((p) => (
                          <option key={p.id} value={p.title} />
                        ))}
                      </datalist>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-noir-600 font-semibold mb-1.5">
                        Tell Us Your Travel Vision
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Travel dates, hotel preferences, vegetarian/Jain meal requirements, special occasions..."
                        className="w-full px-4 py-3 rounded-xl bg-ivory/70 border border-sand text-sm focus:outline-none focus:border-gold-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-gold w-full py-4 rounded-full text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shadow-gold cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Send Concierge Request
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
