import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Github, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import myConsultingImg from '../assets/ny.jpg';
import duoImg from '../assets/image2.jpg';
import communityImg from '../assets/image4.jpg';
import grabbitImg from '../assets/image5.jpg';

type Category = 'Full-Stack' | 'UI/UX' | 'Branding';

type Project = {
  id: string;
  title: string;
  category: Category;
  status?: string;
  description: string;
  tags: string[];
  image?: string;
  imageFit?: 'cover' | 'contain';
  codeUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
};

// Leave codeUrl / liveUrl out to hide that button.
const projects: Project[] = [
  {
    id: 'my-consulting',
    title: 'MY Consulting Website',
    category: 'Full-Stack',
    status: 'Live',
    description:
      'Professional portfolio website for MY Consulting, an engineering and architectural firm showcasing projects, services, and core expertise.',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    image: myConsultingImg,
    liveUrl: 'https://my-consulting-portfolio.vercel.app/',
  },
  {
    id: 'grabbit',
    title: 'GRABBIT — Surplus Food App',
    category: 'Full-Stack',
    status: 'Mobile App',
    description:
      'A food-rescue marketplace where nearby cafés and bakeries sell surplus food as discounted "Magic Bags" — with customer, vendor, and admin apps.',
    tags: ['Mobile', 'Vendor App', 'Admin Dashboard'],
    image: grabbitImg,
    imageFit: 'contain',
    codeUrl: 'https://github.com/dagmawitmoges/GRABBIT',
  },
  {
    id: 'erp',
    title: 'College ERP System',
    category: 'Full-Stack',
    status: 'BITS College',
    description:
      'Built and optimized internal management modules — including the pricelist module — for college operations.',
    tags: ['React', 'TypeScript', 'Node.js'],
  },
  {
    id: 'modish',
    title: 'Modish Co. — Fashion Tech Platform',
    category: 'Full-Stack',
    status: 'In Development',
    description:
      'Fashion-tech platform combining AI-driven style recommendations with a sustainable marketplace and virtual try-on experiences.',
    tags: ['Next.js', 'Supabase', 'AI/ML', 'Framer Motion'],
    image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'community-ui',
    title: 'Community Platform UI',
    category: 'UI/UX',
    status: 'Concept',
    description: 'A modern community dashboard focused on discoverability and events.',
    tags: ['Figma'],
    image: communityImg,
    liveUrl: 'https://community-frontend-git-integration-bete77.vercel.app/',
    liveLabel: 'View Design',
  },
  {
    id: 'fashion-dashboard',
    title: 'Fashion Dashboard Concept',
    category: 'UI/UX',
    status: 'In Progress',
    description: 'Dashboard for stylists to manage looks, inventory, and client appointments.',
    tags: ['Figma'],
  },
  {
    id: 'duo-creations',
    title: 'Duo Creations — Logo & Identity',
    category: 'Branding',
    status: 'Live',
    description: 'A playful, minimal identity designed to communicate collaborative creativity.',
    tags: ['Figma', 'Illustrator', 'React', 'Next.js'],
    image: duoImg,
    liveUrl: 'https://duo-creations-portfolio.vercel.app/',
    liveLabel: 'Visit Site',
  },
  {
    id: 'gishmar',
    title: 'Gishmar — Logo & Variations',
    category: 'Branding',
    status: 'In Concept',
    description: 'Bold and modern mark for a lifestyle brand.',
    tags: ['Figma', 'Illustrator'],
  },
];

const tabs = ['All', 'Full-Stack', 'UI/UX', 'Branding'] as const;
type Tab = (typeof tabs)[number];

const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <div className="relative grid h-full w-full place-items-center overflow-hidden bg-ink-800">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,.45),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,.35),transparent_55%)]" />
    <div className="relative flex flex-col items-center gap-2 text-white/90">
      <Layers size={34} />
      <span className="font-display text-4xl font-bold">{title.charAt(0)}</span>
    </div>
  </div>
);

const ProjectCard: React.FC<{ p: Project }> = ({ p }) => (
  <article className="glow-card group flex h-full flex-col overflow-hidden">
    <div className="relative h-52 overflow-hidden rounded-t-2xl bg-ink-800">
      {p.image ? (
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
            p.imageFit === 'contain' ? 'object-contain py-3' : 'object-cover'
          }`}
        />
      ) : (
        <Placeholder title={p.title} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
      <div className="absolute left-4 top-4 flex gap-2">
        <span className="chip border-white/20 bg-ink-950/60 text-white backdrop-blur">{p.category}</span>
        {p.status && (
          <span className="chip border-transparent bg-gradient-to-r from-violet-600 to-cyan-500 text-white">{p.status}</span>
        )}
      </div>
    </div>

    <div className="flex flex-1 flex-col p-6">
      <h3 className="mb-2 text-xl font-semibold">{p.title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-400">{p.description}</p>
      <div className="mb-5 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>

      {(p.codeUrl || p.liveUrl) && (
        <div className="mt-auto flex gap-5 border-t border-white/10 pt-4">
          {p.codeUrl && (
            <a
              href={p.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              <Github size={16} /> Code
            </a>
          )}
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              <ExternalLink size={16} /> {p.liveLabel ?? 'Live Demo'}
            </a>
          )}
        </div>
      )}
    </div>
  </article>
);

const Projects: React.FC = () => {
  const [active, setActive] = useState<Tab>('All');
  const shown = useMemo(() => (active === 'All' ? projects : projects.filter((p) => p.category === active)), [active]);

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title={<>Featured <span className="text-gradient">Projects</span></>}
          subtitle="Selected work across full-stack development, UI/UX design, and branding."
        />

        <div className="mb-10 flex justify-center">
          <div className="glass inline-flex flex-wrap justify-center gap-1 !rounded-full p-1.5">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                aria-pressed={active === t}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  active === t
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, idx) => (
            <Reveal key={`${active}-${p.id}`} delay={(idx % 3) * 80} className="h-full">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a href="#contact" className="btn-glow group">
            Let's Build Something Amazing
            <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
