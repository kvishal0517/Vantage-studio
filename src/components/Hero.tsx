import { ArrowRight, Play, Star, CheckCircle2 } from 'lucide-react';

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '8+', label: 'Years Experience' },
  { value: '40+', label: 'Brands Launched' },
];

const trustedBy = [
  'Apex Corp', 'Nova Labs', 'Meridian', 'Crestline', 'Solaris Co', 'Vertex Group',
];

const badges = [
  'Award-Winning Design',
  'Fast Turnaround',
  'Unlimited Revisions',
];

export default function Hero() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(14,165,233,0.15) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 60%, rgba(249,115,22,0.08) 0%, transparent 60%), #0a0a0a',
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full opacity-10 animate-float"
        style={{ background: 'radial-gradient(circle, #0ea5e9, transparent)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute bottom-1/3 left-1/5 w-48 h-48 rounded-full opacity-8 animate-float"
        style={{ background: 'radial-gradient(circle, #f97316, transparent)', filter: 'blur(50px)', animationDelay: '2s' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Badge strip */}
        <div className="flex flex-wrap items-center gap-3 mb-8 animate-fade-in">
          {badges.map((badge) => (
            <span
              key={badge}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#d4d4d4' }}
            >
              <CheckCircle2 size={11} className="text-sky-400" />
              {badge}
            </span>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <div className="section-label mb-5 animate-slide-up">
              <span className="w-6 h-px bg-sky-400 inline-block" />
              Premium Graphic Design Studio
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-6 animate-slide-up"
              style={{ animationDelay: '0.1s' }}
            >
              Design That{' '}
              <span className="font-display italic text-gradient">Commands</span>
              <br />
              Attention &amp; Drives Results
            </h1>
            <p
              className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-xl mb-8 animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              We craft bold brand identities, stunning visuals, and conversion-focused design systems that transform businesses into unforgettable brands. From logo to launch — we've got you covered.
            </p>

            <div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12 animate-slide-up"
              style={{ animationDelay: '0.3s' }}
            >
              <button onClick={() => handleScroll('#contact')} className="btn-primary text-base">
                Book a Free Call
                <ArrowRight size={16} />
              </button>
              <button onClick={() => handleScroll('#portfolio')} className="btn-outline text-base flex items-center gap-2">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.1)' }}
                >
                  <Play size={12} fill="white" />
                </span>
                View Our Work
              </button>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex -space-x-2">
                {[
                  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1',
                  'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1',
                  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Client"
                    className="w-8 h-8 rounded-full border-2 object-cover"
                    style={{ borderColor: '#0a0a0a' }}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#fbbf24" className="text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">
                  <span className="text-white font-semibold">4.9/5</span> from 120+ happy clients
                </p>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative">
              {/* Main image */}
              <div
                className="rounded-2xl overflow-hidden aspect-[4/3]"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <img
                  src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Design workspace"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.3), transparent)' }}
                />
              </div>

              {/* Floating card: Projects */}
              <div
                className="absolute -bottom-6 -left-8 glass rounded-2xl p-4 animate-float"
                style={{ animationDelay: '1s' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: 'linear-gradient(135deg, #0ea5e9, #0284c7)' }}
                  >
                    🎨
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg leading-none">200+</p>
                    <p className="text-neutral-400 text-xs mt-0.5">Projects Done</p>
                  </div>
                </div>
              </div>

              {/* Floating card: Award */}
              <div
                className="absolute -top-4 -right-6 glass rounded-2xl p-4 animate-float"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="text-white font-semibold text-sm">Top Rated</p>
                    <p className="text-neutral-400 text-xs">2024 Design Awards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="mt-16 pt-8 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x"
            style={{ '--divide-color': 'rgba(255,255,255,0.06)' } as React.CSSProperties}
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col items-center md:items-start text-center md:text-left px-4 animate-slide-up"
                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
              >
                <span className="text-3xl font-extrabold text-gradient">{stat.value}</span>
                <span className="text-xs text-neutral-500 mt-1 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted by marquee */}
        <div className="mt-12">
          <p className="text-center text-xs text-neutral-600 uppercase tracking-widest font-semibold mb-6">
            Trusted by forward-thinking brands
          </p>
          <div className="flex items-center gap-8 overflow-hidden">
            <div className="flex items-center gap-12 animate-marquee whitespace-nowrap" style={{ willChange: 'transform' }}>
              {[...trustedBy, ...trustedBy].map((name, i) => (
                <span
                  key={i}
                  className="text-sm font-bold tracking-wider opacity-30 hover:opacity-60 transition-opacity cursor-default"
                  style={{ color: '#a3a3a3', letterSpacing: '0.1em' }}
                >
                  {name.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
