import React from 'react';
import Reveal from './Reveal';

type Props = { eyebrow: string; title: React.ReactNode; subtitle?: string };

const SectionHeading: React.FC<Props> = ({ eyebrow, title, subtitle }) => (
  <Reveal className="mx-auto mb-14 max-w-2xl text-center">
    <span className="section-eyebrow">{eyebrow}</span>
    <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
    {subtitle && <p className="mt-4 text-lg text-slate-400">{subtitle}</p>}
  </Reveal>
);

export default SectionHeading;
