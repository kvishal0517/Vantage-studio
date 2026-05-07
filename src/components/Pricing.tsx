import { CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const plans = [
  {
    name: 'Starter',
    price: '$1,200',
    period: 'one-time',
    desc: 'Perfect for solo founders, new businesses, and startups needing a professional foundation.',
    features: [
      'Logo Design (3 concepts)',
      'Brand Style Guide',
      'Business Card Design',
      'Letterhead & Email Signature',
      '2 Social Media Templates',
      '3 Revision Rounds',
      '7-Day Delivery',
    ],
    cta: 'Get Started',
    color: '#0ea5e9',
    popular: false,
  },
  {
    name: 'Growth',
    price: '$3,500',
    period: 'one-time',
    desc: 'For growing businesses ready for a complete brand identity and marketing design system.',
    features: [
      'Full Brand Identity System',
      'Comprehensive Brand Guidelines',
      'Logo Suite (Primary + Variants)',
      'Marketing Design Kit (10 templates)',
      'Social Media Branding Pack',
      'Website Design (up to 5 pages)',
      'Unlimited Revisions',
      '14-Day Delivery',
      'Priority Support',
    ],
    cta: 'Most Popular',
    color: '#f97316',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'quote',
    desc: 'Complete creative partnership for established companies with complex design needs.',
    features: [
      'Everything in Growth',
      'Packaging Design',
      'Motion Graphics & Animation',
      'Signage & Environmental Design',
      'Print & Publication Design',
      'UI/UX Design',
      'Dedicated Design Manager',
      'Ongoing Monthly Retainer Option',
      'Brand Campaign Strategy',
    ],
    cta: 'Book a Discovery Call',
    color: '#22c55e',
    popular: false,
  },
];

const addons = [
  { name: 'Additional Logo Concept', price: '$250' },
  { name: 'Social Media Content Kit (30 posts)', price: '$800' },
  { name: 'Pitch Deck Design (20 slides)', price: '$1,200' },
  { name: 'App / Web UI Design (per screen)', price: '$150' },
  { name: 'Animated Logo', price: '$450' },
  { name: 'Packaging Design', price: 'from $600' },
];

export default function Pricing() {
  const sectionRef = useReveal();

  const handleContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 lg:py-32 relative" ref={sectionRef}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(14,165,233,0.05) 0%, transparent 60%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            Invest In Design That <span className="text-gradient">Pays For Itself</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto reveal reveal-delay-2">
            No hidden fees, no scope creep surprises. Clear packages designed to deliver maximum value at every budget level.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal reveal-delay-${i + 1} rounded-2xl p-7 flex flex-col relative overflow-hidden`}
              style={{
                background: plan.popular
                  ? 'linear-gradient(135deg, rgba(249,115,22,0.1) 0%, rgba(234,88,12,0.07) 100%)'
                  : 'rgba(255,255,255,0.03)',
                border: plan.popular
                  ? '1.5px solid rgba(249,115,22,0.3)'
                  : '1px solid rgba(255,255,255,0.07)',
                transform: plan.popular ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              {plan.popular && (
                <>
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-20 rounded-bl-full"
                    style={{ background: 'radial-gradient(circle, #f97316, transparent)' }}
                  />
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full mb-5 self-start"
                    style={{ background: 'rgba(249,115,22,0.2)', color: '#fb923c', border: '1px solid rgba(249,115,22,0.3)' }}
                  >
                    <Zap size={11} fill="#fb923c" />
                    Most Popular
                  </span>
                </>
              )}

              <div className="mb-6">
                <p className="text-neutral-400 text-sm font-medium mb-1">{plan.name}</p>
                <div className="flex items-end gap-1.5 mb-2">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  {plan.period !== 'quote' && (
                    <span className="text-neutral-500 text-sm mb-1.5">{plan.period}</span>
                  )}
                </div>
                <p className="text-neutral-500 text-sm leading-relaxed">{plan.desc}</p>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleContact}
                className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2`}
                style={
                  plan.popular
                    ? { background: 'linear-gradient(135deg, #f97316, #ea580c)', color: '#fff', boxShadow: '0 4px 20px rgba(249,115,22,0.35)' }
                    : { background: 'rgba(255,255,255,0.07)', color: '#fafafa', border: '1px solid rgba(255,255,255,0.1)' }
                }
                onMouseEnter={(e) => {
                  if (!plan.popular) {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.12)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!plan.popular) {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.07)';
                  }
                }}
              >
                {plan.cta}
                <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div
          className="rounded-2xl p-8 reveal"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <h3 className="text-xl font-bold text-white mb-6 text-center">A La Carte Add-Ons</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="flex items-center justify-between px-4 py-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <span className="text-sm text-neutral-300 font-medium">{addon.name}</span>
                <span className="text-sm font-bold" style={{ color: '#0ea5e9' }}>{addon.price}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-neutral-600 text-xs mt-6">
            Need something custom? <button onClick={handleContact} className="text-sky-400 hover:text-sky-300 transition-colors underline-offset-2 hover:underline">Let's talk about your project.</button>
          </p>
        </div>
      </div>
    </section>
  );
}
