import React from 'react';
import { focus } from '../data/content';
import Reveal from './Reveal';

const Vision: React.FC = () => (
  <section id="vision" className="bg-flame py-16 text-cocoa md:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <h2 className="display text-6xl text-onflame md:text-8xl">my vision</h2>
        <p className="mt-4 max-w-lg font-semibold text-cocoa/80">
          What drives the way I build: design, impact, and technology that fits where it's used
        </p>
      </Reveal>

      <Reveal className="mt-10 rounded-[2.5rem] bg-cocoa p-8 text-cream md:p-12">
        <p className="text-3xl font-black leading-tight text-butter md:text-5xl">
          "Every problem is a business idea. <span className="text-flame">Let's solve them beautifully."</span>
        </p>
        <p className="mt-6 max-w-3xl text-cream/80">
          This philosophy drives everything I do. Whether it's building healthcare systems that save lives, creating
          fashion-tech platforms that empower creativity, or developing AI solutions that preserve culture — I believe in
          the power of elegant solutions to create lasting change.
        </p>
      </Reveal>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {focus.map((f, i) => (
          <Reveal key={f.title} delay={(i % 2) * 80} className="flex flex-col rounded-[2rem] bg-cream p-7">
            <span className="pill w-fit bg-cocoa text-butter">{f.tag}</span>
            <h3 className="mt-4 text-2xl font-extrabold leading-tight">{f.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-cocoa/80">{f.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Vision;
