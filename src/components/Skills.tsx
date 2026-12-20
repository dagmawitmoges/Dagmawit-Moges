import React from 'react';
import { Code2, Database, Globe, Palette, Server, Smartphone, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Code2,
    skills: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
  },
  {
    title: 'Backend & Database',
    icon: Server,
    skills: ['Node.js', 'Express', 'Supabase', 'PostgreSQL', 'MySQL', 'REST APIs'],
  },
  {
    title: 'Design & UX',
    icon: Palette,
    skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Responsive Design', 'Design Systems'],
  },
  {
    title: 'Business & Leadership',
    icon: Users,
    skills: ['Project Management', 'Agile & Scrum', 'Technical Writing', 'Team Leadership', 'Strategic Planning'],
  },
];

const specialties = [
  { icon: Globe, label: 'Web Development' },
  { icon: Smartphone, label: 'Mobile-First Design' },
  { icon: Database, label: 'Database Architecture' },
];

const marquee = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase', 'PostgreSQL',
  'MySQL', 'Python', 'Figma', 'Git & GitHub', 'JIRA', 'Framer Motion',
];

const Skills: React.FC = () => (
  <section id="skills" className="py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Skills"
        title={<>Skills & <span className="text-gradient">Expertise</span></>}
        subtitle="A comprehensive toolkit for building exceptional digital experiences"
      />

      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map(({ title, icon: Icon, skills }, idx) => (
          <Reveal key={title} delay={idx * 80} className="glow-card p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-onbrand">
                <Icon size={20} />
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="chip px-3.5 py-1.5 text-sm hover:border-accent-300/50 hover:text-white">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5 grid gap-5 sm:grid-cols-3">
        {specialties.map(({ icon: Icon, label }) => (
          <div key={label} className="glow-card group flex items-center gap-4 p-5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-accent-300 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-onbrand">
              <Icon size={20} />
            </div>
            <p className="font-medium text-white">{label}</p>
          </div>
        ))}
      </Reveal>
    </div>

    {/* Sliding tech strip */}
    <div className="relative mt-16 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {[...marquee, ...marquee].map((t, i) => (
          <span key={i} aria-hidden={i >= marquee.length} className="chip whitespace-nowrap px-5 py-2 text-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
