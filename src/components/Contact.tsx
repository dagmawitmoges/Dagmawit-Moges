import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { projectTypes } from '../data/content';
import Reveal from './Reveal';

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

  const info = [
    { icon: Mail, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, value: profile.phoneDisplay, href: profile.phoneLink },
    { icon: MapPin, value: profile.location, href: '' },
  ];
  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: Github, label: 'GitHub', href: profile.github },
    { icon: ExternalLink, label: 'Fiverr', href: profile.fiverr },
  ].filter((s) => s.href);

  return (
    <section id="contact" className="bg-butter py-16 text-cocoa md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="display text-6xl md:text-8xl">
            let's work
            <br />
            <span className="text-flame">together</span>
          </h2>
          <p className="mt-6 max-w-md text-cocoa/80">
            Ready to turn your vision into reality? Let's discuss how we can create something exceptional together.
          </p>

          <ul className="mt-8 space-y-4">
            {info.map(({ icon: Icon, value, href }) => (
              <li key={value} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cocoa text-butter">
                  <Icon size={18} />
                </span>
                {href ? (
                  <a href={href} className="break-all font-bold hover:text-flame">
                    {value}
                  </a>
                ) : (
                  <span className="font-bold">{value}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-12 w-12 place-items-center rounded-full bg-flame text-cocoa transition hover:-translate-y-1 hover:bg-cocoa hover:text-butter"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          <div className="bubble mt-12 !bg-cocoa !text-cream after:!border-t-cocoa">
            <p className="font-extrabold text-butter">Work with me</p>
            <p className="mt-1 text-sm text-cream/80">Available for freelance projects and consulting opportunities.</p>
            {profile.fiverr && (
              <a href={profile.fiverr} target="_blank" rel="noopener noreferrer" className="btn-flame mt-4 !py-2">
                view fiverr profile <ExternalLink size={14} />
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={onSubmit} className="space-y-4 rounded-[2.5rem] bg-butter-light p-7 shadow-xl shadow-cocoa/10 md:p-9">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold">your name *</span>
                <input name="name" value={form.name} onChange={onChange} required className="input" placeholder="Full name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold">email address *</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  className="input"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">project type</span>
              <select name="subject" value={form.subject} onChange={onChange} className="input">
                <option value="">Select a project type</option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">project details *</span>
              <textarea
                name="message"
                rows={6}
                value={form.message}
                onChange={onChange}
                required
                className="input"
                placeholder="Tell me about your project, timeline, budget, and any specific requirements..."
              />
            </label>
            <button type="submit" disabled={status === 'sending'} className="btn-cocoa w-full !py-4 disabled:opacity-70">
              {status === 'sending' ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-butter/30 border-t-butter" /> sending...
                </>
              ) : (
                <>
                  <Send size={18} /> send message
                </>
              )}
            </button>
            <p className="text-center text-sm text-cocoa/60">
              I typically respond within 24 hours. Looking forward to hearing from you!
            </p>
            {status === 'success' && (
              <p className="flex items-center justify-center gap-2 text-sm font-bold text-green-800">
                <CheckCircle2 size={16} /> Thanks — your message has been sent.
              </p>
            )}
            {status === 'error' && <p className="text-center text-sm font-bold text-red-700">Error sending message: {error}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
