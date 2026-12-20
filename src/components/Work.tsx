import React, { useMemo, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { projects, type Logo, type Project } from '../data/content';
import Reveal from './Reveal';

const tabs = ['All', 'Full-Stack', 'UI/UX', 'Branding'] as const;
type Tab = (typeof tabs)[number];

const ProjectLogo: React.FC<{ logo: Logo }> = ({ logo }) => {
  if (logo.kind === 'image') {
    return (
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        className="h-full max-h-36 w-auto max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  const Icon = logo.icon;
  return (
    <div className="flex max-w-[85%] items-center gap-3 transition-transform duration-500 group-hover:scale-105" aria-hidden>
      {Icon && (
        <span
          className={`grid shrink-0 place-items-center ${logo.iconBg ? 'h-14 w-14 rounded-2xl' : ''}`}
          style={{ background: logo.iconBg, color: logo.iconColor }}
        >
          <Icon size={logo.iconBg ? 28 : 44} />
        </span>
      )}
      <span
        className={`font-black leading-tight tracking-tight ${logo.name.length > 14 ? 'text-xl' : 'text-3xl'}`}
        style={{ color: logo.color }}
      >
        {logo.name}
      </span>
    </div>
  );
};

const Card: React.FC<{ p: Project }> = ({ p }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-butter text-cocoa transition-transform duration-300 hover:-translate-y-1.5">
    <div
      className="relative m-3 mb-0 grid h-52 place-items-center overflow-hidden rounded-[1.5rem] ring-1 ring-inset ring-black/5"
      style={{ background: p.logo.bg }}
    >
      <ProjectLogo logo={p.logo} />
      {p.status && <span className="pill absolute left-3 top-3 bg-cocoa text-butter">{p.status}</span>}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-ink">{p.category}</p>
      <h3 className="mt-1 text-xl font-extrabold leading-snug">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cocoa/80">{p.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="pill bg-cocoa/10 text-cocoa">
            {t}
          </span>
        ))}
      </div>
      {(p.codeUrl || p.liveUrl) && (
        <div className="mt-auto flex gap-5 pt-5 text-sm font-bold">
          {p.codeUrl && (
            <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <Github size={16} /> code
            </a>
          )}
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <ExternalLink size={16} /> {(p.liveLabel ?? 'Live Demo').toLowerCase()}
            </a>
          )}
        </div>
      )}
    </div>
  </article>
);

const Work: React.FC = () => {
  const [active, setActive] = useState<Tab>('All');
  const shown = useMemo(() => (active === 'All' ? projects : projects.filter((p) => p.category === active)), [active]);

  return (
    <section id="work" className="bg-cocoa py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display text-6xl text-flame md:text-8xl">featured</h2>
            <h2 className="display text-6xl text-butter md:text-8xl">projects</h2>
            <p className="mt-4 max-w-md text-cream/70">
              Selected work across full-stack development, UI/UX design, and branding.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                aria-pressed={active === t}
                className={`rounded-full px-5 py-2 text-sm font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-flame/50 ${
                  active === t ? 'bg-flame text-onflame' : 'bg-cream/10 text-cream hover:bg-cream/20'
                }`}
              >
                {t.toLowerCase()}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={`${active}-${p.id}`} delay={(i % 3) * 80} className="h-full">
              <Card p={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#contact" className="btn-flame">
            let's build something amazing →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;
