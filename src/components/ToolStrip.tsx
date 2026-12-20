import React from 'react';
import { toolStrip } from '../data/content';

const ToolStrip: React.FC = () => (
  <section className="bg-cocoa px-5 pb-4 sm:px-8" aria-label="Tools I work with">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 rounded-full bg-butter px-8 py-5 sm:justify-between">
      {toolStrip.map((t, i) => (
        <span
          key={t}
          className={`text-xl font-black tracking-tight text-cocoa md:text-2xl ${i % 2 ? 'italic' : ''}`}
        >
          {t}
        </span>
      ))}
    </div>
  </section>
);

export default ToolStrip;
