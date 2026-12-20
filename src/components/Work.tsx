import React, { useMemo, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { projects, type Project } from '../data/content';
import Reveal from './Reveal';

const tabs = ['All', 'Full-Stack', 'UI/UX', 'Branding'] as const;
type Tab = (typeof tabs)[number];

const Card: React.FC<{ p: Project }> = ({ p }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-butter text-cocoa transition-transform duration-300 hover:-translate-y-1.5">
    <div className="relative m-3 mb-0 h-52 overflow-hidden rounded-[1.5rem] bg-cream">
      {p.image ? (
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
            p.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'
          }`}
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-flame">
          <span className="display text-7xl text-cream">{p.title.charAt(0).toLowerCase()}</span>
        </div>
      )}
      {p.status && <span className="pill absolute left-3 top-3 bg-cocoa text-butter">{p.status}</span>}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-flame">{p.category}</p>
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
            <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-flame">
              <Github size={16} /> code
            </a>
          )}
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-flame">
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
                  active === t ? 'bg-flame text-cream' : 'bg-cream/10 text-cream hover:bg-cream/20'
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
