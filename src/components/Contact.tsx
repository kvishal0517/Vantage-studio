import { useState } from 'react';
import { Send, MessageCircle, Mail, Phone, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useReveal } from '../hooks/useReveal';

const services = [
  'Branding & Identity',
  'Marketing Design',
  'UI/UX & Web Design',
  'Packaging Design',
  'Print & Publication',
  'Motion Graphics',
  'Signage & Environmental',
  'Other / Multiple Services',
];

const budgets = [
  'Under $1,000',
  '$1,000 – $3,500',
  '$3,500 – $7,500',
  '$7,500 – $20,000',
  '$20,000+',
  "I'm not sure yet",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const initial: FormData = {
  name: '', email: '', phone: '', company: '', service: '', budget: '', message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormData>(initial);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const sectionRef = useReveal();

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('leads').insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      service: form.service,
      budget: form.budget,
      message: form.message,
      source: 'contact_form',
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or email us directly.');
    } else {
      setStatus('success');
      setForm(initial);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm text-white placeholder-neutral-600 transition-all duration-200 focus:outline-none focus:ring-1`;
  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.09)',
  };

  return (
    <section id="contact" className="py-24 lg:py-32 relative" ref={sectionRef}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(14,165,233,0.07) 0%, transparent 60%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label mb-4 justify-center reveal">
            <span className="w-6 h-px bg-sky-400 inline-block" />
            Let's Work Together
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 reveal reveal-delay-1">
            Ready to Build Something <br />
            <span className="text-gradient">Remarkable?</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto reveal reveal-delay-2">
            Tell us about your project. We'll respond within 24 hours with a tailored proposal and a free strategy call.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: Info */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: Calendar,
                  title: 'Book a Free Discovery Call',
                  desc: 'Schedule a 30-min call to discuss your project, goals, and get a ballpark quote.',
                  color: '#0ea5e9',
                },
                {
                  icon: MessageCircle,
                  title: 'WhatsApp Us',
                  desc: '+1 (555) 012-3456',
                  color: '#22c55e',
                  link: 'https://wa.me/15550123456',
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  desc: 'hello@vantagestudio.co',
                  color: '#f97316',
                  link: 'mailto:hello@vantagestudio.co',
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  desc: '+1 (555) 012-3456',
                  color: '#a855f7',
                },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <div
                    className="flex items-start gap-4 p-4 rounded-xl group transition-all duration-200 hover:bg-white/5 cursor-pointer"
                    style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}18`, border: `1px solid ${item.color}28` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <p className="text-neutral-500 text-sm mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
                return item.link ? (
                  <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.title}>{content}</div>
                );
              })}
            </div>

            <div
              className="rounded-2xl p-5"
              style={{ background: 'rgba(14,165,233,0.06)', border: '1px solid rgba(14,165,233,0.12)' }}
            >
              <p className="text-sky-400 font-semibold text-sm mb-1.5">Response Guarantee</p>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We respond to every inquiry within <strong className="text-white">24 business hours</strong>. You'll receive a personalized response — not a template.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="lg:col-span-3 rounded-2xl p-7 sm:p-9 reveal reveal-delay-2"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5 animate-pulse-glow"
                  style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)' }}
                >
                  <CheckCircle2 size={32} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Message Received!</h3>
                <p className="text-neutral-400 leading-relaxed max-w-sm text-sm">
                  Thank you for reaching out. We'll review your project details and get back to you within 24 hours with next steps.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 btn-outline text-sm py-2.5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-xl font-bold text-white mb-6">Tell Us About Your Project</h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Jane Smith"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={set('email')}
                      placeholder="jane@company.com"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder="+1 (555) 000-0000"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">Company / Brand Name</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={set('company')}
                      placeholder="Your Company"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">Service Interested In</label>
                    <select
                      value={form.service}
                      onChange={set('service')}
                      className={inputClass}
                      style={{ ...inputStyle, appearance: 'none' }}
                    >
                      <option value="" style={{ background: '#1a1a1a' }}>Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s} style={{ background: '#1a1a1a' }}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">Project Budget</label>
                    <select
                      value={form.budget}
                      onChange={set('budget')}
                      className={inputClass}
                      style={{ ...inputStyle, appearance: 'none' }}
                    >
                      <option value="" style={{ background: '#1a1a1a' }}>Select a range...</option>
                      {budgets.map((b) => (
                        <option key={b} value={b} style={{ background: '#1a1a1a' }}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-medium text-neutral-400 mb-1.5">Project Description *</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={set('message')}
                    rows={4}
                    placeholder="Tell us about your project, goals, timeline, and any inspiration you have in mind..."
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                  />
                </div>

                {status === 'error' && (
                  <div
                    className="flex items-center gap-2 text-sm text-red-400 mb-4 p-3 rounded-xl"
                    style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
                  >
                    <AlertCircle size={16} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send My Project Brief
                      <Send size={16} />
                    </>
                  )}
                </button>
                <p className="text-center text-neutral-600 text-xs mt-3">
                  We respond within 24 hours. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
