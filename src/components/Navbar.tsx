import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Industries', href: '#industries' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#testimonials' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLink = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(10,10,10,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleLink('#hero'); }}
            className="flex items-center gap-2 group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #fb923c)' }}
            >
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Vantage<span className="text-gradient"> Studio</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLink(link.href)}
                className="text-sm text-neutral-400 hover:text-white transition-colors duration-200 font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleLink('#contact')}
              className="btn-outline text-sm py-2.5 px-5"
            >
              Get a Quote
            </button>
            <button
              onClick={() => handleLink('#contact')}
              className="btn-primary text-sm py-2.5 px-5"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className="md:hidden transition-all duration-300 overflow-hidden"
        style={{
          maxHeight: open ? '400px' : '0',
          background: 'rgba(10,10,10,0.96)',
          backdropFilter: 'blur(20px)',
          borderBottom: open ? '1px solid rgba(255,255,255,0.08)' : 'none',
        }}
      >
        <nav className="px-4 py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleLink(link.href)}
              className="text-left text-base text-neutral-300 hover:text-white py-3 px-4 rounded-lg hover:bg-white/06 transition-colors font-medium"
            >
              {link.label}
            </button>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/10">
            <button
              onClick={() => handleLink('#contact')}
              className="btn-outline text-sm"
            >
              Get a Quote
            </button>
            <button
              onClick={() => handleLink('#contact')}
              className="btn-primary text-sm"
            >
              Book a Call
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
