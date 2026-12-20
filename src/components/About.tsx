import React from 'react';
import { Briefcase, Code, Heart, Languages, Lightbulb, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const highlights = [
  {
    icon: Code,
    title: 'Technical Excellence',
    description: 'Software engineering background with a passion for clean, scalable solutions',
  },
  {
    icon: Briefcase,
    title: 'Business Vision',
    description: 'Strategic thinking that turns problems into profitable opportunities',
  },
  {
    icon: Lightbulb,
    title: 'Creative Innovation',
    description: 'Bridging the gap between fashion, technology, and meaningful design',
  },
  {
    icon: Heart,
    title: 'Impactful Purpose',
    description: 'Building solutions for healthcare, AI advancement, and women in tech',
  },
];

const About: React.FC = () => (
  <section id="about" className="py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="About me" title={<>Logic meets <span className="text-gradient">creativity</span></>} />

      {/* Bento grid */}
      <div className="grid gap-5 md:grid-cols-6">
        <Reveal className="glow-card p-8 md:col-span-4 md:row-span-2">
          <div className="space-y-5 text-lg leading-relaxed text-slate-300">
            <p>
              I'm a software engineer who believes that every problem is a business opportunity waiting to be solved
              beautifully. My passion lies at the intersection of logic and creativity, where clean code meets elegant
              design.
            </p>
            <p>
              With a background in software engineering and an eye for timeless style, I specialize in building digital
              solutions that don't just work — they inspire. From healthcare systems to fashion-tech innovations, I bring
              both technical expertise and creative vision to every project.
            </p>
            <p>
              When I'm not coding, you'll find me exploring the future of AI in Ethiopia, advocating for women in tech,
              or crafting the next breakthrough in fashion technology. I believe in building not just for today, but for
              the elegant tomorrow we all deserve.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="glow-card flex flex-col justify-between p-6 md:col-span-2">
          <MapPin className="text-accent-300" size={26} />
          <div className="mt-6">
            <p className="text-sm text-slate-400">Based in</p>
            <p className="font-display text-2xl font-semibold text-white">Addis Ababa, Ethiopia</p>
          </div>
        </Reveal>

        <Reveal delay={200} className="glow-card flex flex-col justify-between p-6 md:col-span-2">
          <Languages className="text-brand-300" size={26} />
          <div className="mt-6 space-y-1">
            <p className="text-sm text-slate-400">Languages</p>
            <p className="text-white">
              <span className="font-display text-xl font-semibold">Amharic</span>{' '}
              <span className="text-sm text-slate-400">native</span>
            </p>
            <p className="text-white">
              <span className="font-display text-xl font-semibold">English</span>{' '}
              <span className="text-sm text-slate-400">fluent</span>
            </p>
          </div>
        </Reveal>

        {highlights.map(({ icon: Icon, title, description }, idx) => (
          <Reveal key={title} delay={idx * 80} className="glow-card group p-6 md:col-span-3 lg:col-span-3 xl:col-span-3">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600/30 to-accent-500/30 text-white ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                <Icon size={22} />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
