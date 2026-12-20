import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const jobs = [
  {
    role: 'Software Project Lead',
    org: 'Duo Creations Platform',
    period: '2025 – Present',
    points: [
      'Leading the design and development of a custom event and project management platform.',
      'Coordinating between developers, designers, and content managers to ensure timely delivery.',
      'Applying Agile practices to manage sprints, documentation, and system updates.',
    ],
  },
  {
    role: 'Software Developer — ERP System (Pricelist Module)',
    org: 'BITS College Project',
    period: '2024',
    points: [
      'Contributed to the design and implementation of a college ERP system.',
      'Developed functional modules using React, TypeScript, and Node.js for data-driven management.',
      'Collaborated with backend teams to optimize system performance and database integration.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    org: 'MY Engineers and Architects Consulting',
    period: '2024',
    points: [
      "Designed and developed the company's official website and internal digital tools.",
      'Integrated dynamic components and backend APIs using Node.js and MySQL.',
      'Ensured system reliability and cross-platform compatibility.',
    ],
  },
  {
    role: 'Teaching Assistant',
    org: 'BITS College',
    period: '03/2023 – 01/2024',
    points: [
      'Supported instruction in software engineering fundamentals and project-based learning.',
      'Conducted lab sessions and coding workshops focused on problem-solving and system implementation.',
      'Mentored students on collaborative coding, debugging, and documentation practices.',
    ],
  },
  {
    role: 'Data Entry & System Support (Freelance)',
    org: 'MKS Ethiopia',
    period: '2023',
    points: [
      'Entered, verified, and managed internal data across multiple systems.',
      'Supported system organization and accuracy checks for ongoing projects.',
    ],
  },
];

const leadership = [
  { title: 'Campus Director', org: 'Hult Prize · BITS College', year: '2025' },
  { title: 'Team Lead', org: 'Google Developer Group (GDG) on Campus · BITS College', year: '2025' },
];

const Experience: React.FC = () => (
  <section id="experience" className="py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title={<>Where I've <span className="text-gradient">built & led</span></>}
        subtitle="Roles, education, and leadership along the way"
      />

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Timeline */}
        <ol className="relative ml-3 border-l border-white/10">
          {jobs.map((job, idx) => (
            <Reveal as="li" key={job.role} delay={idx * 60} className="relative mb-8 pl-8 last:mb-0">
              <span className="absolute -left-[9px] top-6 h-4 w-4 rounded-full bg-gradient-to-br from-brand-500 to-accent-400 ring-4 ring-ink-950" />
              <div className="glow-card p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="chip border-accent-300/30 text-accent-300">{job.period}</span>
                  <Briefcase size={16} className="text-slate-500" />
                </div>
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="mb-3 text-sm text-brand-300">{job.org}</p>
                <ul className="space-y-1.5 text-sm text-slate-400">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-300" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Education + leadership */}
        <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal className="glow-card p-6">
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-onbrand">
              <GraduationCap size={20} />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Education · 01/2026</p>
            <h3 className="mt-1 text-lg font-semibold">BSc in Software Engineering</h3>
            <p className="text-sm text-brand-300">BITS Business and Technology College</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Software Architecture', 'MIS', 'Product Management', 'HCI', 'AI for Creativity', 'Data Analytics', 'Networking'].map(
                (c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                )
              )}
            </div>
          </Reveal>

          {leadership.map((l, idx) => (
            <Reveal key={l.title} delay={idx * 80} className="glow-card flex items-start gap-4 p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-accent-300 ring-1 ring-white/10">
                <Award size={20} />
              </div>
              <div>
                <h3 className="font-semibold">{l.title}</h3>
                <p className="text-sm text-slate-400">{l.org}</p>
                <p className="mt-1 text-xs text-slate-500">{l.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
