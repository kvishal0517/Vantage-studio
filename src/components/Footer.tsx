import { Zap, Twitter, Instagram, Linkedin, Dribbble, ArrowRight } from 'lucide-react';

const links = {
  Services: [
    'Branding & Identity',
    'Marketing Design',
    'UI/UX & Web Design',
    'Packaging Design',
    'Motion Graphics',
    'Print & Publication',
  ],
  Company: [
    'About Us',
    'Our Process',
    'Case Studies',
    'Blog',
    'Careers',
    'Contact',
  ],
  Legal: [
    'Privacy Policy',
    'Terms of Service',
    'Cookie Policy',
  ],
};

const socials = [
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#' },
  { Icon: Dribbble, label: 'Dribbble', href: '#' },
];

export default function Footer() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* CTA band */}
      <div
        className="relative overflow-hidden py-16"
        style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(249,115,22,0.05) 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Your Next Great Brand Starts<br />
            <span className="text-gradient">With One Conversation</span>
          </h2>
          <p className="text-neutral-400 mb-8 text-base max-w-xl mx-auto">
            Don't leave your brand to chance. Let's build something you're proud of — and your customers won't forget.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => handleScroll('#contact')}
              className="btn-primary text-base px-8 py-4"
            >
              Start Your Project Today
              <ArrowRight size={16} />
            </button>
            <a
              href="https://wa.me/15550123456"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-base px-8 py-4"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleScroll('#hero'); }}
              className="flex items-center gap-2 mb-4 group"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #fb923c)' }}
              >
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Vantage<span className="text-gradient"> Studio</span>
              </span>
            </a>
            <p className="text-neutral-500 text-sm leading-relaxed mb-6 max-w-xs">
              A premium graphic design studio crafting bold brands, stunning visuals, and conversion-focused design for businesses worldwide.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:text-white transition-colors"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-sm mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (item === 'Contact') handleScroll('#contact');
                        else if (item === 'Case Studies') handleScroll('#portfolio');
                      }}
                      className="text-neutral-500 hover:text-neutral-300 text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-neutral-600 text-xs">
            &copy; {new Date().getFullYear()} Vantage Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-neutral-600 text-xs">Available for new projects</span>
          </div>
          <p className="text-neutral-600 text-xs">
            Crafted with care for brands that mean business.
          </p>
        </div>
      </div>
    </footer>
  );
}
