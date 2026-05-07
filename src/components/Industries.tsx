import { ArrowRight, Building2, Clapperboard, ShoppingBag, GraduationCap, Cpu } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const industries = [
  {
    icon: Building2,
    title: 'Corporate & Tech',
    desc: 'Professional identities and digital experiences for enterprises, startups, and SaaS companies that demand credibility.',
    examples: ['Annual Reports', 'Pitch Decks', 'App UI/UX', 'Brand Systems'],
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=500',
    color: '#0ea5e9',
  },
  {
    icon: Clapperboard,
    title: 'Entertainment & Media',
    desc: 'Bold, expressive design for studios, artists, record labels, and media companies that thrive on visual impact.',
    examples: ['Album Art', 'Event Branding', 'Social Content', 'Motion Graphics'],
    image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=500',
    color: '#ec4899',
  },
  {
    icon: ShoppingBag,
    title: 'Retail & Consumer Goods',
    desc: 'Packaging, signage, and marketing design that drives purchase decisions and builds lasting brand loyalty on the shelf.',
    examples: ['Product Packaging', 'Retail Signage', 'Catalog Design', 'Campaign Ads'],
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=500',
    color: '#f97316',
  },
  {
    icon: GraduationCap,
    title: 'Publishing & Education',
    desc: 'Editorial design, textbooks, e-learning platforms, and institutional branding that communicate authority and clarity.',
    examples: ['Book Covers', 'Course Materials', 'E-learning UI', 'Infographics'],
    image: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=500',
    color: '#22c55e',
  },
  {
    icon: Cpu,
    title: 'Startups & Scale-ups',
    desc: 'From MVP brand kit to Series A-ready identity. We help fast-growing companies look like leaders from day one.',
    examples: ['Brand Kit', 'Pitch Decks', 'Website Design', 'Social Presence'],
    image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=500',
    color: '#a855f7',
  },
];

export default function Industries() {
  const sectionRef = useReveal();

  const handleContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="industries" className="py-24 lg:py-32 relative" ref={sectionRef}>
      <div className="divider-line mb-0" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.02) 0%, transparent 40%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            Industries We Serve
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            Deep Expertise Across <span className="text-gradient">Every Sector</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto reveal reveal-delay-2">
            We understand the unique design language of your industry. No generic templates — every project is tailored to your market.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.slice(0, 3).map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.title}
                className={`reveal reveal-delay-${i + 1} group rounded-2xl overflow-hidden card-hover cursor-pointer`}
                style={{ border: '1px solid rgba(255,255,255,0.07)' }}
                onClick={handleContact}
              >
                <div className="relative overflow-hidden h-44">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.2) 60%, transparent 100%)' }}
                  />
                  <div
                    className="absolute bottom-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${ind.color}22`, border: `1px solid ${ind.color}44` }}
                  >
                    <Icon size={18} style={{ color: ind.color }} />
                  </div>
                </div>
                <div className="p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h3 className="font-bold text-white text-lg mb-2">{ind.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">{ind.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ind.examples.map((ex) => (
                      <span
                        key={ex}
                        className="text-xs px-2.5 py-1 rounded-full"
                        style={{ background: `${ind.color}12`, color: ind.color, border: `1px solid ${ind.color}20` }}
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-6">
          {industries.slice(3).map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.title}
                className={`reveal reveal-delay-${i + 1} group rounded-2xl overflow-hidden card-hover cursor-pointer flex`}
                style={{ border: '1px solid rgba(255,255,255,0.07)' }}
                onClick={handleContact}
              >
                <div className="relative w-36 sm:w-44 flex-shrink-0 overflow-hidden">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to right, transparent 40%, rgba(10,10,10,0.6) 100%)' }}
                  />
                </div>
                <div className="p-6 flex flex-col justify-center" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={16} style={{ color: ind.color }} />
                    <h3 className="font-bold text-white text-base">{ind.title}</h3>
                  </div>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-3">{ind.desc}</p>
                  <div
                    className="flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all"
                    style={{ color: ind.color }}
                  >
                    Explore services <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
