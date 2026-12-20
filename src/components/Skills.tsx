import React from 'react';
import { highlights, skills } from '../data/content';
import Reveal from './Reveal';

const Skills: React.FC = () => (
  <section id="skills" className="bg-cocoa py-16 md:py-24">
    <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <Reveal>
          <h2 className="display text-6xl text-flame md:text-8xl">skills &</h2>
          <h2 className="display text-6xl text-butter md:text-8xl">expertise</h2>
          <p className="mt-5 max-w-md text-cream/70">
            A comprehensive toolkit for building exceptional digital experiences.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <h3 className="mb-3 text-lg font-extrabold italic text-butter">{s.title}</h3>
              <ul className="space-y-1.5 text-sm text-cream/80">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Speech bubbles */}
      <div className="flex flex-col justify-center gap-10">
        {highlights.map((h, i) => (
          <Reveal key={h.by} delay={i * 100} className={i % 2 ? 'lg:ml-10' : 'lg:mr-6'}>
            <figure>
              <blockquote className="bubble text-[15px] font-semibold leading-relaxed">{h.quote}</blockquote>
              <figcaption className="mt-5 pl-4 text-sm font-extrabold text-flame">{h.by}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
