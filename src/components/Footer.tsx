import React from 'react';
import { ArrowUp, Github, Heart, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Vision', href: '#vision' },
  { label: 'Contact', href: '#contact' },
];

const services = ['Web Development', 'Mobile Apps', 'Fashion Tech', 'Healthcare Systems', 'UI/UX Design', 'Technical Consulting'];

const Footer: React.FC = () => {
  const socials = [
    { icon: Mail, label: 'Email', href: `mailto:${profile.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: Github, label: 'GitHub', href: profile.github },
  ].filter((s) => s.href);

  return (
    <footer className="relative mt-10 border-t border-white/10 bg-ink-950/80">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold">
              Dagmawit <span className="text-gradient">Moges</span>
            </h3>
            <p className="mt-4 max-w-md text-slate-400">
              Building elegant solutions at the intersection of technology, design, and meaningful impact. Every problem is
              an opportunity to create something beautiful.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-violet-600 hover:to-cyan-500 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-slate-400 transition-colors hover:text-cyan-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Services</h4>
            <ul className="space-y-2 text-slate-400">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Dagmawit Moges. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={15} className="fill-fuchsia-500 text-fuchsia-500" /> in Addis Ababa
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
