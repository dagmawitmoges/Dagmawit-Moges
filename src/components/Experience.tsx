import React from 'react';
import { education, jobs } from '../data/content';
import Reveal from './Reveal';

const Experience: React.FC = () => (
  <section id="experience" className="bg-butter py-16 text-cocoa md:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-6xl md:text-8xl">experience</h2>
        <p className="font-script text-5xl text-ink md:text-6xl">where I've built & led</p>
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <ol className="divide-y-2 divide-cocoa/10 border-y-2 border-cocoa/10">
          {jobs.map((job, i) => (
            <Reveal as="li" key={`${job.role}-${job.period}`} delay={i * 50} className="grid gap-3 py-7 sm:grid-cols-[10.5rem_1fr]">
              <span className="pill h-fit w-fit whitespace-nowrap bg-flame text-onflame">{job.period}</span>
              <div>
                <h3 className="text-xl font-extrabold leading-snug">{job.role}</h3>
                <p className="font-semibold italic text-cocoa/70">{job.org}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-cocoa/80 empty:hidden">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="h-fit rounded-[2rem] bg-cocoa p-8 text-cream lg:sticky lg:top-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-butter/70">education · {education.date}</p>
          <h3 className="mt-3 text-3xl font-black leading-tight text-butter">{education.degree}</h3>
          <p className="mt-1 font-semibold italic text-ink">{education.school}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {education.courses.map((c) => (
              <span key={c} className="pill bg-cream/10 text-cream">
                {c}
              </span>
            ))}
          </div>
          <div className="mt-8 border-t border-cream/15 pt-6 text-sm">
            <p className="font-bold text-butter">Certification</p>
            {education.certifications.map((c) => (
              <p key={c} className="mt-1 text-cream/80">
                {c}
              </p>
            ))}
            <p className="mt-5 font-bold text-butter">Languages</p>
            <p className="mt-1 text-cream/80">Amharic — native · English — fluent</p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Experience;
