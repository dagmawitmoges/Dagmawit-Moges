import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionLabel from './SectionLabel';
import image1 from '../assets/image1.png';
import image2 from '../assets/image2.jpg';  
import image3 from '../assets/image4.jpg';
// Types for the three categories
type DevProject = {
  id: string;
  title: string;
  description: string;
  status?: string;
  impact?: string;
  techStack: string[];
  codeUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
};

type DesignProject = {
  id: string;
  title: string;
  status?: string;
  screenshotUrl: string;
  shortDescription: string;
  tools: string[];
  designUrl?: string;
};

type BrandingProject = {
  id: string;
  title: string;
  status?: string;
  logoImageUrl: string;
  brandOverview: string;
  tools: string[];
  brandingUrl?: string;
};

const devProjects: DevProject[] = [
  {
    id: 'fs-1',
    title: 'MY Consulting Website',
    status: 'Live',
    description:
      'Professional portfolio website for MY Consulting, an engineering and architectural firm showcasing projects, services, and core expertise.',
    impact: 'Improved client outreach and brand visibility with a clean, professional online presence.',
    techStack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    liveUrl: 'https://my-consulting-portfolio.vercel.app/',
    imageUrl: image1
  },
  {
    id: 'fs-2',
    title: 'Modish Co. - Fashion Tech Platform',
    status: 'In Development',
    description:
      'Revolutionary fashion-tech platform combining AI-driven style recommendations with a sustainable marketplace and virtual try-on experiences.',
    techStack: ['Next.js', 'Supabase', 'AI/ML', 'Framer Motion'],
    imageUrl:
      'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

const designProjects: DesignProject[] = [
  {
    id: 'ux-1',
    title: 'Community Platform UI',
    status: 'Concept',
    screenshotUrl: image3,
    shortDescription: 'A modern community dashboard focused on discoverability and events.',
    tools: ['Figma'],
    designUrl: 'https://community-frontend-git-integration-bete77.vercel.app/'
  },
  {
    id: 'ux-2',
    title: 'Fashion Dashboard Concept',
    status: 'In Progress',
    screenshotUrl: '',
    shortDescription: 'Dashboard for stylists to manage looks, inventory, and client appointments.',
    tools: ['Figma'],
  }
];

const brandingProjects: BrandingProject[] = [
  {
    id: 'brand-1',
    title: 'Duo Creations — Logo & Identity',
    status: 'Live',
    logoImageUrl: image2,
    brandOverview:
      'A playful, minimal identity designed to communicate collaborative creativity.',
    tools: ['Figma', 'Illustrator'],
    brandingUrl: 'https://duo-creations-portfolio.vercel.app/'
  },
  {
    id: 'brand-2',
    title: 'Gishmar — Logo & Variations',
    status: 'In Concept',
    logoImageUrl: '',
    brandOverview: 'Bold and modern mark for a lifestyle brand.',
    tools: ['Figma', 'Illustrator'],
  }
];

const Tabs = ['All', 'Full-Stack', 'UI/UX', 'Branding'] as const;
type Tab = typeof Tabs[number];

type Entry = {
  id: string;
  category: Exclude<Tab, 'All'>;
  title: string;
  status?: string;
  text: string;
  impact?: string;
  tags: string[];
  image?: string;
  contain?: boolean;
  links: { label: string; url?: string }[];
};

const entries: Entry[] = [
  ...devProjects.map((p): Entry => ({
    id: p.id, category: 'Full-Stack', title: p.title, status: p.status, text: p.description,
    impact: p.impact, tags: p.techStack, image: p.imageUrl,
    links: [{ label: 'Code', url: p.codeUrl }, { label: 'Live site', url: p.liveUrl }],
  })),
  ...designProjects.map((p): Entry => ({
    id: p.id, category: 'UI/UX', title: p.title, status: p.status, text: p.shortDescription,
    tags: p.tools, image: p.screenshotUrl, links: [{ label: 'View design', url: p.designUrl }],
  })),
  ...brandingProjects.map((p): Entry => ({
    id: p.id, category: 'Branding', title: p.title, status: p.status, text: p.brandOverview,
    tags: p.tools, image: p.logoImageUrl, contain: true,
    links: [{ label: 'View branding', url: p.brandingUrl }],
  })),
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState<Tab>('All');
  const visible = entries.filter((e) => activeTab === 'All' || e.category === activeTab);

  return (
    <section id="projects" className="py-24 bg-white text-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel number="03" title="Selected Work" />
        <div className="flex flex-wrap gap-6 mb-16">
          {Tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              aria-pressed={activeTab === t}
              className={`text-xs uppercase tracking-[0.2em] pb-2 border-b-2 ${
                activeTab === t ? 'border-vintage-600 text-navy-900' : 'border-transparent text-navy-500'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-24">
          {visible.map((e, i) => (
            <article key={e.id} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className={`lg:col-span-7 aspect-[4/3] overflow-hidden bg-cream-100 ${i % 2 ? 'lg:order-2' : ''}`}>
                {e.image ? (
                  <img
                    src={e.image}
                    alt={e.title}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      e.contain ? 'object-contain p-8 bg-white border border-navy-200' : 'object-cover object-left-top'
                    }`}
                  />
                ) : (
                  <div aria-hidden="true" className="w-full h-full flex items-center justify-center p-8 text-center font-playfair italic text-3xl text-navy-400">
                    {e.title}
                  </div>
                )}
              </div>
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-[0.2em] text-vintage-600 mb-4">
                  {e.category}{e.status && <> &middot; {e.status}</>}
                </p>
                <h3 className="font-playfair text-3xl md:text-4xl mb-4">{e.title}</h3>
                <p className="text-navy-700 leading-relaxed mb-4">{e.text}</p>
                {e.impact && <p className="font-playfair italic text-navy-600 mb-4">{e.impact}</p>}
                <p className="text-sm text-navy-500 border-t border-navy-200 pt-4 mb-4">{e.tags.join(' / ')}</p>
                <div className="flex gap-6">
                  {e.links.filter((l) => l.url).map((l) => (
                    <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium underline underline-offset-8 decoration-navy-300 hover:decoration-vintage-600">
                      {l.label} <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
