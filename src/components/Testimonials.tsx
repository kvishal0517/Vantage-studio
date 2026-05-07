import { Star, Quote } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const testimonials = [
  {
    name: 'Marcus Reid',
    role: 'CEO, Apex Financial',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    text: 'Vantage Studio completely transformed our brand. Our rebrand directly contributed to a 40% lift in investor interest and our team finally feels proud of our visual identity. Exceptional quality and professionalism.',
    stars: 5,
    company: 'Apex Financial',
  },
  {
    name: 'Sophia Chen',
    role: 'Founder, Bloom Beauty',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    text: "The app UI they designed tripled our install rate within 2 months. They understood our target audience perfectly and created an experience that converts. Worth every penny — I wish we'd hired them sooner.",
    stars: 5,
    company: 'Bloom Beauty',
  },
  {
    name: 'Jordan Williams',
    role: 'Marketing Director, Nova Labs',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    text: "Our trade show presence used to be forgettable. After Vantage redesigned our booth and collateral, we had more qualified leads in one day than we'd get in an entire quarter. The ROI was immediate.",
    stars: 5,
    company: 'Nova Labs',
  },
  {
    name: 'Aisha Thompson',
    role: 'Brand Manager, Terra Organics',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    text: 'The packaging design they created helped us get stocked in 3 major retail chains. Buyers told us our packaging was the main reason they chose us. That single project paid for itself 100 times over.',
    stars: 5,
    company: 'Terra Organics',
  },
  {
    name: 'Daniel Park',
    role: 'CTO, Crestline SaaS',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    text: 'Fast turnaround, unlimited revisions, and they genuinely understood our technical audience. The new brand system gave our product team a foundation to build on consistently. Highly recommend.',
    stars: 5,
    company: 'Crestline SaaS',
  },
  {
    name: 'Priya Sharma',
    role: 'Creative Lead, Lumina Studio',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    text: "The motion reel they produced for us hit 2.4M views organically. Their attention to brand voice in motion was remarkable. It felt authentically ours while being wildly more polished than anything we'd made internally.",
    stars: 5,
    company: 'Lumina Studio',
  },
];

const clientLogos = [
  'Apex Corp', 'Nova Labs', 'Meridian', 'Crestline', 'Solaris Co', 'Vertex Group',
  'Bloom Co', 'Terra', 'Lumina', 'Peak Media',
];

export default function Testimonials() {
  const sectionRef = useReveal();

  return (
    <section id="testimonials" className="py-24 lg:py-32 relative" ref={sectionRef}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 20% 60%, rgba(14,165,233,0.04) 0%, transparent 60%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            Client Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            Don't Take Our Word — <br />
            <span className="text-gradient">Hear From Our Clients</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto reveal reveal-delay-2">
            Real outcomes from real partnerships. Every testimonial represents a brand transformed.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`reveal reveal-delay-${(i % 3) + 1} rounded-2xl p-6 flex flex-col`}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <Quote size={24} className="text-sky-500 opacity-60 mb-4" />
              <p className="text-sm text-neutral-300 leading-relaxed flex-1 mb-5">"{t.text}"</p>
              <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                    style={{ border: '2px solid rgba(14,165,233,0.3)' }}
                  />
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight">{t.name}</p>
                    <p className="text-neutral-500 text-xs">{t.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(t.stars)].map((_, idx) => (
                    <Star key={idx} size={11} fill="#fbbf24" className="text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client logos */}
        <div
          className="rounded-2xl p-8 reveal"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-center text-xs text-neutral-600 uppercase tracking-widest font-semibold mb-8">
            Brands we've partnered with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5">
            {clientLogos.map((logo) => (
              <span
                key={logo}
                className="text-sm font-bold tracking-wider text-neutral-600 hover:text-neutral-400 transition-colors cursor-default"
                style={{ letterSpacing: '0.1em' }}
              >
                {logo.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
