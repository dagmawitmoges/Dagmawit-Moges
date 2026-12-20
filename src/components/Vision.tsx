import React from 'react';
import { posts } from '../data/content';
import Reveal from './Reveal';

const Vision: React.FC = () => (
  <section id="vision" className="bg-flame py-16 text-cocoa md:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <h2 className="display text-6xl text-cream md:text-8xl">my vision</h2>
        <p className="mt-4 max-w-lg font-semibold text-cocoa/80">
          Thoughts on the future of technology, design, and meaningful innovation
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
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 80} className="flex flex-col rounded-[2rem] bg-cream p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="pill bg-cocoa text-butter">{p.category}</span>
              <span className="text-cocoa/60">
                {p.date} · {p.readTime}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-extrabold leading-tight">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-cocoa/80">{p.excerpt}</p>
            <p className="mt-auto pt-5 text-sm font-bold italic text-flame">full article coming soon</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Vision;
