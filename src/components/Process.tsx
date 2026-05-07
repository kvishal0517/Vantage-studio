import { Search, Lightbulb, PenTool, Rocket } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Discovery',
    desc: 'We dive deep into your brand, audience, and goals. A free strategy call sets the foundation for everything that follows.',
    color: '#0ea5e9',
  },
  {
    num: '02',
    icon: Lightbulb,
    title: 'Strategy & Concept',
    desc: 'Our team develops concepts rooted in research. We present strategic directions — not just pretty pictures.',
    color: '#f97316',
  },
  {
    num: '03',
    icon: PenTool,
    title: 'Design & Refine',
    desc: "We design, you respond. Unlimited revisions ensure the final result is exactly what you envisioned — and more.",
    color: '#22c55e',
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Deliver & Launch',
    desc: "You receive print-ready, web-ready, and future-proof files. We support your launch and remain your creative partner.",
    color: '#a855f7',
  },
];

export default function Process() {
  const sectionRef = useReveal();

  return (
    <section className="py-20 lg:py-28 relative" ref={sectionRef}>
      <div className="divider-line" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-0">
        <div className="text-center mb-14">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            How We Work
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            A Process Built for <span className="text-gradient">Results</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto reveal reveal-delay-2">
            No guesswork. No endless back-and-forths. Our proven 4-step process delivers on time, every time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className={`reveal reveal-delay-${i + 1} rounded-2xl p-6 relative`}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${step.color}18`, border: `1px solid ${step.color}28` }}
                  >
                    <Icon size={22} style={{ color: step.color }} />
                  </div>
                  <span
                    className="text-4xl font-extrabold opacity-10"
                    style={{ color: step.color, lineHeight: 1 }}
                  >
                    {step.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{step.desc}</p>

                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-10 -right-3 w-6 h-px"
                    style={{ background: `linear-gradient(90deg, ${step.color}50, transparent)` }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
