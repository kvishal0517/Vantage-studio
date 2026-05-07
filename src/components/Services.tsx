import { useRef } from 'react';
import { ArrowRight, Palette, TrendingUp, Monitor, Package, BookOpen, Film, MapPin } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const services = [
  {
    icon: Palette,
    title: 'Branding & Identity',
    desc: 'Build a brand that commands respect. We design logos, typography systems, brand guidelines, and full identity packages that make your business instantly recognizable.',
    items: ['Logo Design', 'Brand Guidelines', 'Typography Systems', 'Color Palettes', 'Brand Collateral'],
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.08)',
    featured: true,
  },
  {
    icon: TrendingUp,
    title: 'Marketing Design',
    desc: 'High-impact visuals that convert. From flyers and brochures to social media graphics and digital ads that stop the scroll.',
    items: ['Flyers & Brochures', 'Digital Ads', 'Social Media Kits', 'Email Templates', 'Banner Design'],
    color: '#f97316',
    bg: 'rgba(249,115,22,0.08)',
    featured: false,
  },
  {
    icon: Monitor,
    title: 'UI/UX & Web Design',
    desc: 'Intuitive, beautiful digital experiences. We design interfaces that users love — from wireframes to pixel-perfect prototypes.',
    items: ['Website Design', 'App UI/UX', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.08)',
    featured: false,
  },
  {
    icon: Package,
    title: 'Packaging Design',
    desc: 'Packaging that sells before a word is read. We create shelf-presence that drives purchase decisions and builds brand loyalty.',
    items: ['Product Packaging', 'Label Design', 'Box Design', 'Retail Packaging', 'Unboxing Experience'],
    color: '#a855f7',
    bg: 'rgba(168,85,247,0.08)',
    featured: false,
  },
  {
    icon: BookOpen,
    title: 'Print & Publication',
    desc: 'Editorial design that reads beautifully. Magazines, books, annual reports, and corporate documents that reflect your professionalism.',
    items: ['Magazine Layout', 'Annual Reports', 'Book Design', 'Catalogs', 'Corporate Documents'],
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.08)',
    featured: false,
  },
  {
    icon: Film,
    title: 'Motion Graphics',
    desc: 'Bring your brand to life. From animated logos to explainer videos, we craft motion that captures attention and tells your story.',
    items: ['Animated Logos', 'Social Reels', 'Explainer Videos', 'Title Sequences', 'GIF Animations'],
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.08)',
    featured: false,
  },
  {
    icon: MapPin,
    title: 'Signage & Environmental',
    desc: 'Make a statement in physical spaces. Retail signage, wayfinding systems, trade show displays, and branded environments.',
    items: ['Retail Signage', 'Wayfinding', 'Trade Show Displays', 'Office Branding', 'Vehicle Wraps'],
    color: '#14b8a6',
    bg: 'rgba(20,184,166,0.08)',
    featured: false,
  },
];

export default function Services() {
  const sectionRef = useReveal();
  const featuredRef = useRef<HTMLDivElement>(null);

  const handleContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 lg:py-32 relative" ref={sectionRef}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(14,165,233,0.05) 0%, transparent 60%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            What We Do
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            Every Design Service<br />
            <span className="text-gradient">Your Brand Needs</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto reveal reveal-delay-2">
            From the first sketch to the final pixel — we're your end-to-end creative partner. One studio, every design discipline.
          </p>
        </div>

        {/* Featured card */}
        <div
          className="reveal reveal-delay-1 mb-8 rounded-2xl p-8 lg:p-12 relative overflow-hidden"
          style={{ background: 'rgba(14,165,233,0.07)', border: '1px solid rgba(14,165,233,0.15)' }}
          ref={featuredRef}
        >
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #0ea5e9, transparent)', filter: 'blur(60px)', transform: 'translate(30%,-30%)' }}
          />
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.2)' }}
              >
                <Palette size={26} style={{ color: '#0ea5e9' }} />
              </div>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block"
                style={{ background: 'rgba(14,165,233,0.15)', color: '#38bdf8', border: '1px solid rgba(14,165,233,0.2)' }}
              >
                Most Popular
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">Branding & Identity</h3>
              <p className="text-neutral-400 leading-relaxed mb-6">
                Build a brand that commands respect. We design logos, typography systems, brand guidelines, and full identity packages that make your business instantly recognizable and trustworthy across every touchpoint.
              </p>
              <button onClick={handleContact} className="btn-primary">
                Start Your Brand
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Logo Design', 'Brand Guidelines', 'Typography Systems', 'Color Palettes', 'Brand Collateral', 'Visual Identity'].map((item) => (
                <div
                  key={item}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-neutral-200"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(1).map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className={`reveal reveal-delay-${(i % 3) + 1} card-hover rounded-2xl p-6 group cursor-pointer`}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                onClick={handleContact}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ background: svc.bg, border: `1px solid ${svc.color}22` }}
                >
                  <Icon size={22} style={{ color: svc.color }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">{svc.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {svc.items.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{ background: svc.bg, color: svc.color, border: `1px solid ${svc.color}22` }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div
                  className="flex items-center gap-1 mt-5 text-xs font-semibold transition-colors group-hover:gap-2"
                  style={{ color: svc.color }}
                >
                  Learn more <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
