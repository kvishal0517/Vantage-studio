import { useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const categories = ['All', 'Branding', 'UI/UX', 'Packaging', 'Marketing', 'Motion'];

const projects = [
  {
    id: 1,
    title: 'Apex Financial Rebrand',
    category: 'Branding',
    tags: ['Brand Identity', 'Logo', 'Guidelines'],
    description: 'Complete brand overhaul for a $50M fintech company — new identity drove a 40% increase in investor confidence.',
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: '#0ea5e9',
    result: '40% investor confidence increase',
    featured: true,
  },
  {
    id: 2,
    title: 'Bloom Beauty App',
    category: 'UI/UX',
    tags: ['App Design', 'UI/UX', 'Prototype'],
    description: 'Mobile app UI for a D2C beauty brand. Clean, conversion-optimized flows that boosted app installs by 3x.',
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: '#ec4899',
    result: '3x app install rate',
    featured: false,
  },
  {
    id: 3,
    title: 'Terra Organics Packaging',
    category: 'Packaging',
    tags: ['Packaging', 'Label', 'Brand'],
    description: 'Shelf-ready packaging for an organic food line. Increased retail pickup by 60% in test markets.',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: '#22c55e',
    result: '60% retail pickup increase',
    featured: true,
  },
  {
    id: 4,
    title: 'Nova Fest Campaign',
    category: 'Marketing',
    tags: ['Social Media', 'Ads', 'Flyers'],
    description: 'Multi-channel marketing campaign for a music festival. Reached 1.2M impressions across platforms.',
    image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: '#f97316',
    result: '1.2M impressions',
    featured: false,
  },
  {
    id: 5,
    title: 'Crestline SaaS Rebrand',
    category: 'Branding',
    tags: ['Brand Identity', 'Logo', 'Web'],
    description: 'Full rebrand for a B2B SaaS platform including new visual identity, website redesign, and product UI.',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: '#0ea5e9',
    result: '55% website conversion lift',
    featured: false,
  },
  {
    id: 6,
    title: 'Lumina Motion Reel',
    category: 'Motion',
    tags: ['Motion Graphics', 'Animation', 'Brand'],
    description: 'Animated brand reveal and social content package for a luxury lifestyle brand. 2.4M views in 30 days.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: '#a855f7',
    result: '2.4M views in 30 days',
    featured: false,
  },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const sectionRef = useReveal();

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  const handleContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="py-24 lg:py-32 relative" ref={sectionRef}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 50% 40% at 80% 50%, rgba(249,115,22,0.04) 0%, transparent 60%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            Work That <span className="text-gradient">Speaks Louder</span><br />Than Words
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto reveal reveal-delay-2">
            Real projects. Real results. See how we've transformed brands and driven measurable growth.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal reveal-delay-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: active === cat ? 'linear-gradient(135deg, #0ea5e9, #0284c7)' : 'rgba(255,255,255,0.05)',
                color: active === cat ? '#fff' : '#a3a3a3',
                border: active === cat ? 'none' : '1px solid rgba(255,255,255,0.08)',
                boxShadow: active === cat ? '0 4px 16px rgba(14,165,233,0.3)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className={`reveal reveal-delay-${(i % 3) + 1} group rounded-2xl overflow-hidden cursor-pointer card-hover`}
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
              onClick={handleContact}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.5)' }}
                >
                  <div className="btn-primary text-sm py-2.5 px-5">
                    View Case Study <ExternalLink size={14} />
                  </div>
                </div>
                {project.featured && (
                  <span
                    className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(14,165,233,0.9)', color: '#fff' }}
                  >
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-full"
                      style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}22` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-bold text-white text-base mb-1.5">{project.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-3">{project.description}</p>
                <div
                  className="flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: project.color }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: project.color }} />
                  {project.result}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="mt-12 text-center reveal">
          <p className="text-neutral-400 mb-5 text-sm">Ready to see results like these for your brand?</p>
          <button onClick={handleContact} className="btn-accent">
            Start Your Project
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
