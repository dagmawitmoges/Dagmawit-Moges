import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { collage } from '../data/content';
import Reveal from './Reveal';

// Grid placement for each tile (desktop), echoing a magazine photo collage.
const spans = [
  'md:col-span-2 md:row-span-2',
  'md:row-span-2',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-2',
  'md:col-span-1',
];

const Collage: React.FC = () => (
  <section className="bg-cocoa py-12 md:py-16" aria-label="Work gallery">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
        {collage.map((c, i) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative overflow-hidden rounded-3xl bg-cream ${spans[i] ?? ''} ${i === 0 ? 'col-span-2' : ''}`}
          >
            <img
              src={c.src}
              alt={c.label}
              loading="lazy"
              className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                c.src.includes('image5') ? 'object-contain py-2' : 'object-cover object-left-top'
              }`}
            />
            <span className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-full bg-cocoa/90 px-4 py-2 text-xs font-bold text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {c.label} <ArrowUpRight size={14} />
            </span>
          </a>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Collage;
