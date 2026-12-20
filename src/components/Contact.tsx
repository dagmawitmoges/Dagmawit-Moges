import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { profile } from '../data/profile';

const projectTypes = [
  'Web Development',
  'Mobile App Development',
  'Fashion-Tech Solutions',
  'Healthcare Systems',
  'UI/UX Design',
  'Technical Consulting',
  'Other',
];

// Set VITE_CONTACT_ENDPOINT (e.g. https://formspree.io/f/your_form_id) in Vercel's environment variables
// to receive messages directly. Without it, the form opens the visitor's email app instead.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

const empty = { name: '', email: '', subject: '', message: '' };

const Contact: React.FC = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!ENDPOINT) {
      const body = `Name: ${form.name}\n\n${form.message}\n\nReply to: ${form.email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        form.subject || 'New contact'
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    setError(null);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => payload.append(k, v));
      const res = await fetch(ENDPOINT, { method: 'POST', body: payload, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error((await res.text()) || 'Failed to send message');
      setStatus('success');
      setForm(empty);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Network error');
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phoneDisplay, href: profile.phoneLink },
    { icon: MapPin, label: 'Location', value: profile.location, href: '' },
  ];

  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: Github, label: 'GitHub', href: profile.github },
    { icon: ExternalLink, label: 'Fiverr', href: profile.fiverr },
  ].filter((s) => s.href);

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's Work <span className="text-gradient">Together</span></>}
          subtitle="Ready to turn your vision into reality? Let's discuss how we can create something exceptional together."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="space-y-6">
            <div className="glow-card space-y-5 p-7">
              <h3 className="text-xl font-semibold">Get in Touch</h3>
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600/30 to-accent-500/30 text-accent-200 ring-1 ring-white/10">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
                    {href ? (
                      <a href={href} className="break-all text-white transition-colors hover:text-accent-300">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              {socials.length > 0 && (
                <div className="border-t border-white/10 pt-5">
                  <p className="mb-3 text-sm font-medium text-slate-400">Follow me</p>
                  <div className="flex gap-3">
                    {socials.map(({ icon: Icon, label, href }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent-300/50 hover:text-white"
                      >
                        <Icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 p-7 text-onbrand">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-onbrand/20 blur-2xl" />
              <h4 className="relative text-xl font-semibold text-onbrand">Work With Me</h4>
              <p className="relative mt-2 text-sm text-onbrand/85">
                Available for freelance projects and consulting opportunities.
              </p>
              {profile.fiverr && (
                <a
                  href={profile.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-5 inline-flex items-center gap-2 rounded-lg bg-onbrand px-4 py-2 text-sm font-semibold text-brand-700 transition hover:-translate-y-0.5"
                >
                  View Fiverr Profile <ExternalLink size={14} />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={onSubmit} className="glass space-y-5 p-7 md:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="field">
                  <input id="name" name="name" value={form.name} onChange={onChange} required placeholder="Your name" />
                  <label htmlFor="name">Your Name *</label>
                </div>
                <div className="field">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    required
                    placeholder="you@example.com"
                  />
                  <label htmlFor="email">Email Address *</label>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm text-slate-400">
                  Project Type
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  className="w-full rounded-xl border border-white/10 bg-ink-900/70 px-4 py-3.5 text-white outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-500/20"
                >
                  <option value="">Select a project type</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={onChange}
                  required
                  placeholder="Tell me about your project"
                />
                <label htmlFor="message">Project Details * — timeline, budget, requirements</label>
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn-glow group w-full !py-4 disabled:opacity-70">
                {status === 'sending' ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:translate-x-1" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                I typically respond within 24 hours. Looking forward to hearing from you!
              </p>
              {status === 'success' && (
                <p className="flex items-center justify-center gap-2 text-sm text-emerald-400">
                  <CheckCircle2 size={16} /> Thanks — your message has been sent.
                </p>
              )}
              {status === 'error' && <p className="text-center text-sm text-rose-400">Error sending message: {error}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
