import React from 'react';
import { Calendar, Clock, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const posts = [
  {
    title: 'Why Style Matters in Tech',
    excerpt:
      "In a world where functionality often overshadows form, I believe that beautiful design isn't just nice to have — it's essential for creating meaningful user experiences.",
    date: 'Dec 2024',
    readTime: '5 min read',
    category: 'Design Philosophy',
  },
  {
    title: 'The Future of AI in Ethiopia',
    excerpt:
      'Exploring how artificial intelligence can transform healthcare, education, and economic opportunities across Ethiopia while preserving our rich cultural heritage.',
    date: 'Nov 2024',
    readTime: '8 min read',
    category: 'Technology & Culture',
  },
  {
    title: 'Building Meaningful Digital Solutions',
    excerpt:
      "Every line of code should serve a purpose. Here's how I approach building solutions that don't just solve problems, but create lasting positive impact.",
    date: 'Oct 2024',
    readTime: '6 min read',
    category: 'Development',
  },
  {
    title: 'Women in Fashion-Tech',
    excerpt:
      "The intersection of fashion and technology offers unprecedented opportunities for women to lead innovation. Let's explore the crossover that's changing both industries.",
    date: 'Sep 2024',
    readTime: '7 min read',
    category: 'Industry Insights',
  },
];

const Vision: React.FC = () => (
  <section id="vision" className="py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Vision"
        title={<>My <span className="text-gradient">Vision</span></>}
        subtitle="Thoughts on the future of technology, design, and meaningful innovation"
      />

      <Reveal className="relative mb-10 overflow-hidden rounded-3xl p-[1px]">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 opacity-70" />
        <div className="relative rounded-3xl bg-ink-900/95 p-8 md:p-12">
          <Quote size={40} className="mb-4 text-violet-400" />
          <blockquote className="font-display text-2xl font-semibold leading-snug text-white md:text-4xl">
            "Every problem is a business idea. <span className="text-gradient">Let's solve them beautifully.</span>"
          </blockquote>
          <p className="mt-6 max-w-3xl text-lg text-slate-400">
            This philosophy drives everything I do. Whether it's building healthcare systems that save lives, creating
            fashion-tech platforms that empower creativity, or developing AI solutions that preserve culture — I believe in
            the power of elegant solutions to create lasting change.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {posts.map((post, idx) => (
          <Reveal key={post.title} delay={(idx % 2) * 80} className="glow-card flex flex-col p-7">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="chip border-violet-400/30 bg-violet-500/10 text-violet-300">{post.category}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={13} /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} /> {post.readTime}
              </span>
            </div>
            <h3 className="mb-3 text-xl font-semibold">{post.title}</h3>
            <p className="mb-6 leading-relaxed text-slate-400">{post.excerpt}</p>
            <span className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
              Full article coming soon
            </span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Vision;
