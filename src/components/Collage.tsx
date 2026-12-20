import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { collage, projects } from '../data/content';
import ProjectLogo from './ProjectLogo';
import Reveal from './Reveal';

// Grid placement for each tile (desktop), echoing a magazine photo collage.
const spans = [
  'col-span-2 md:col-span-2 md:row-span-2',
  'md:row-span-2',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-2',
  'md:col-span-1',
];

const tiles = collage.map((id) => projects.find((p) => p.id === id)).filter((p) => p !== undefined);

const Collage: React.FC = () => (
  <section className="bg-cocoa py-12 md:py-16" aria-label="Project logos">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
        {tiles.map((p, i) => {
          const href = p.liveUrl ?? p.codeUrl ?? '#work';
          const external = href.startsWith('http');
          return (
            <a
              key={p.id}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={p.title}
              className={`group relative grid place-items-center overflow-hidden rounded-3xl ring-1 ring-inset ring-black/5 ${spans[i] ?? ''}`}
              style={{ background: p.logo.bg }}
            >
              <ProjectLogo logo={p.logo} size={i === 0 ? 'lg' : 'md'} />
              <span className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-full bg-cocoa/90 px-4 py-2 text-xs font-bold text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {p.title} <ArrowUpRight size={14} />
              </span>
            </a>
          );
        })}
      </Reveal>
    </div>
  </section>
);

export default Collage;
