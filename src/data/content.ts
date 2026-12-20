// All the text on the site lives here, so you can edit it in one place.
import myConsultingLogo from '../assets/ny.jpg';
import myConsultingSite from '../assets/image1.png';
import duoLogo from '../assets/image2.jpg';
import communityUi from '../assets/image4.jpg';
import communityCard from '../assets/image3.jpg';
import bitsCommunity from '../assets/image.png';
import grabbitApp from '../assets/image5.jpg';
import grabbitLogo from '../assets/logos/grabbit.png';
import myConsultingMark from '../assets/logos/my-consulting.png';
import duoMark from '../assets/logos/duo-creations.jpg';
import addisGuideLogo from '../assets/logos/addis-guide.png';
import type { ComponentType } from 'react';
import { Bus, Clapperboard, GraduationCap, LayoutDashboard, Shirt, Sparkles, Zap } from 'lucide-react';
import { MichuHouse } from '../components/BrandIcons';

export const about = {
  tagline: 'Creative Thinker. Problem Solver. Project Builder.',
  intro:
    'Building bold ideas with logic, creativity, and style. Where technology meets elegance and innovation drives impact.',
  paragraphs: [
    "I'm a **software engineer** who believes that every problem is a business opportunity waiting to be solved beautifully. My passion lies at the intersection of **logic and creativity**, where clean code meets elegant design.",
    "With a background in software engineering and an eye for timeless style, I specialize in building digital solutions that don't just work — they inspire. From **healthcare systems** to **fashion-tech innovations**, I bring both technical expertise and creative vision to every project.",
    "When I'm not coding, you'll find me exploring the future of **AI in Ethiopia**, advocating for **women in tech**, or crafting the next breakthrough in fashion technology. I believe in building not just for today, but for the elegant tomorrow we all deserve.",
  ],
};

export const collage = [
  { src: myConsultingSite, label: 'MY Consulting Website', href: 'https://my-consulting-portfolio.vercel.app/' },
  { src: grabbitApp, label: 'GRABBIT app', href: 'https://github.com/dagmawitmoges/GRABBIT' },
  { src: duoLogo, label: 'Duo Creations identity', href: 'https://duo-creations-portfolio.vercel.app/' },
  { src: bitsCommunity, label: 'BITS Community UI', href: 'https://community-frontend-git-integration-bete77.vercel.app/' },
  { src: myConsultingLogo, label: 'MY Consulting logo', href: 'https://my-consulting-portfolio.vercel.app/' },
  { src: communityUi, label: 'Community Platform UI', href: 'https://community-frontend-git-integration-bete77.vercel.app/' },
  { src: communityCard, label: 'Community project', href: 'https://community-frontend-git-integration-bete77.vercel.app/' },
];

export const toolStrip = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Figma', 'Supabase'];

export const skills = [
  {
    title: 'Frontend Development',
    items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
  },
  {
    title: 'Backend & Database',
    items: ['Node.js', 'Express', 'Supabase', 'PostgreSQL', 'MySQL', 'REST APIs'],
  },
  {
    title: 'Design & UX',
    items: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Responsive Design', 'Design Systems'],
  },
  {
    title: 'Business & Leadership',
    items: ['Project Management', 'Agile & Scrum', 'Technical Writing', 'Team Leadership', 'Strategic Planning'],
  },
];

export const highlights = [
  {
    quote: '"Every problem is a business idea. Let\'s solve them beautifully."',
    by: 'My philosophy',
  },
  {
    quote: 'Leading the Hult Prize at BITS College — helping students turn ideas into ventures with social impact.',
    by: 'Campus Director, Hult Prize · 2025',
  },
  {
    quote: 'Leading the Google Developer Group on Campus at BITS College, building a community of student developers.',
    by: 'Team Lead, GDG on Campus · 2025',
  },
];

export const jobs = [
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

export const education = {
  degree: 'BSc in Software Engineering',
  school: 'BITS Business and Technology College',
  date: '01/2026',
  courses: ['Software Architecture', 'MIS', 'Product Management', 'HCI', 'AI for Creativity', 'Data Analytics', 'Networking'],
};

export type Category = 'Full-Stack' | 'UI/UX' | 'Branding';

// What sits at the top of a project card.
//  image – the project's real logo file, shown on `bg`
//  mark  – an icon + name, drawn in the project's own colours
export type Logo =
  | { kind: 'image'; src: string; bg: string; alt: string }
  | {
      kind: 'mark';
      icon?: ComponentType<{ size?: number; className?: string }>; // leave out for a name-only wordmark
      name: string;
      bg: string; // card top background
      color: string; // name colour
      iconColor: string;
      iconBg?: string; // optional rounded tile behind the icon
    };

export type Project = {
  id: string;
  title: string;
  category: Category;
  status?: string;
  description: string;
  tags: string[];
  logo: Logo;
  codeUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
};

// Leave codeUrl / liveUrl out to hide that button.
export const projects: Project[] = [
  {
    id: 'michu',
    title: 'Michu — Places to Stay in Ethiopia',
    category: 'Full-Stack',
    status: 'New',
    description:
      'A stay finder for Ethiopia built on real OpenStreetMap data: 2,592 hotels, apartments and guest houses across 118 towns, with Amharic names and owner listings.',
    tags: ['Node.js', 'JavaScript', 'OpenStreetMap', 'Amharic'],
    logo: { kind: 'mark', icon: MichuHouse, name: 'michu', bg: '#ffffff', color: '#d62828', iconColor: '#d62828' },
    codeUrl: 'https://github.com/dagmawitmoges/michu-api',
  },
  {
    id: 'transport',
    title: 'Transport Management System',
    category: 'Full-Stack',
    status: 'Web App',
    description:
      'Vehicle request and dispatch platform with separate dashboards for staff, dispatchers, drivers, supervisors and admins, plus trip reports and Excel export.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Google OAuth', 'Recharts'],
    logo: { kind: 'mark', icon: Bus, name: 'Transport Unit', bg: '#eef3f8', color: '#0f2a44', iconColor: '#ffffff', iconBg: '#0f2a44' },
    codeUrl: 'https://github.com/dagmawitmoges/transport-unit-',
  },
  {
    id: 'grabbit',
    title: 'GRABBIT — Surplus Food App',
    category: 'Full-Stack',
    status: 'Mobile App',
    description:
      'A food-rescue marketplace where nearby cafés and bakeries sell surplus food as discounted "Magic Bags": Flutter customer and vendor apps, and a React + Supabase admin dashboard.',
    tags: ['Flutter', 'Riverpod', 'React', 'Supabase'],
    logo: { kind: 'image', src: grabbitLogo, bg: '#1b4332', alt: 'GRABBIT logo' },
    codeUrl: 'https://github.com/dagmawitmoges/GRABBIT',
  },
  {
    id: 'my-consulting',
    title: 'MY Consulting Website',
    category: 'Full-Stack',
    status: 'Live',
    description:
      'Professional portfolio website for MY Consulting, an engineering and architectural firm showcasing projects, services, and core expertise.',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    logo: { kind: 'image', src: myConsultingMark, bg: '#ffffff', alt: 'MY Consultant logo' },
    liveUrl: 'https://my-consulting-portfolio.vercel.app/',
  },
  {
    id: 'addis-tours',
    title: 'Addis Tours — City Guide Website',
    category: 'Full-Stack',
    status: 'Website',
    description:
      'Responsive tour-guide site for a local Addis Ababa guide: city tours, food and coffee, culture and day trips, with scroll animations and video reels.',
    tags: ['React', 'Vite', 'CSS', 'Responsive'],
    logo: { kind: 'image', src: addisGuideLogo, bg: '#fdf1db', alt: 'The Addis Guide logo' },
    codeUrl: 'https://github.com/dagmawitmoges/Addis-Tour-Guide',
  },
  {
    id: 'fashion-house',
    title: 'All-in-One Fashion House',
    category: 'Full-Stack',
    status: 'Web App',
    description:
      'Fashion house platform: a shop with cart, custom-design requests, fitting appointments, and an admin dashboard for products, orders, customers and bookings.',
    tags: ['React', 'TypeScript', 'Zustand', 'Stripe', 'Framer Motion'],
    logo: { kind: 'mark', icon: Sparkles, name: 'All-in-One Fashion House', bg: '#ffffff', color: '#1e293b', iconColor: '#f59e0b' },
    codeUrl: 'https://github.com/dagmawitmoges/All-In-One',
  },
  {
    id: 'gopay',
    title: 'GoPay — Payments Landing Page',
    category: 'UI/UX',
    status: 'Landing Page',
    description:
      'Marketing site for a digital payments app: features, how it works, API showcase and customer carousel, with smooth motion between sections.',
    tags: ['React', 'TypeScript', 'Framer Motion'],
    logo: { kind: 'mark', icon: Zap, name: 'GoPay', bg: '#ffffff', color: '#111827', iconColor: '#ffffff', iconBg: '#2563eb' },
    codeUrl: 'https://github.com/dagmawitmoges/gopay',
  },
  {
    id: 'cinema',
    title: 'Cinema Seat Reservation',
    category: 'Full-Stack',
    status: 'Practice Build',
    description: 'Movie picker and interactive seat map: choose a film, select seats and see the total update live.',
    tags: ['React', 'TypeScript'],
    logo: { kind: 'mark', icon: Clapperboard, name: 'Cinema', bg: '#18181b', color: '#fafafa', iconColor: '#18181b', iconBg: '#facc15' },
    codeUrl: 'https://github.com/dagmawitmoges/cinema-reservation-react-app',
  },
  {
    id: 'erp',
    title: 'College ERP System',
    category: 'Full-Stack',
    status: 'BITS College',
    description: 'Built and optimized internal management modules — including the pricelist module — for college operations.',
    tags: ['React', 'TypeScript', 'Node.js'],
    logo: { kind: 'mark', icon: GraduationCap, name: 'College ERP', bg: '#eef2ff', color: '#1e1b4b', iconColor: '#ffffff', iconBg: '#4338ca' },
  },
  {
    id: 'modish',
    title: 'Modish Co. — Fashion Tech Platform',
    category: 'Full-Stack',
    status: 'In Development',
    description:
      'Fashion-tech platform combining AI-driven style recommendations with a sustainable marketplace and virtual try-on experiences.',
    tags: ['Next.js', 'Supabase', 'AI/ML', 'Framer Motion'],
    logo: { kind: 'mark', icon: Shirt, name: 'Modish Co.', bg: '#fdf2f8', color: '#500724', iconColor: '#ffffff', iconBg: '#be185d' },
  },
  {
    id: 'fashion-dashboard',
    title: 'Fashion Dashboard Concept',
    category: 'UI/UX',
    status: 'In Progress',
    description: 'Dashboard for stylists to manage looks, inventory, and client appointments.',
    tags: ['Figma'],
    logo: { kind: 'mark', icon: LayoutDashboard, name: 'Stylist Dashboard', bg: '#f5f3ff', color: '#2e1065', iconColor: '#ffffff', iconBg: '#7c3aed' },
  },
  {
    id: 'duo-creations',
    title: 'Duo Creations — Logo & Identity',
    category: 'Branding',
    status: 'Live',
    description: 'A playful, minimal identity designed to communicate collaborative creativity.',
    tags: ['Figma', 'Illustrator', 'React', 'Next.js'],
    logo: { kind: 'image', src: duoMark, bg: '#ffffff', alt: 'Duo Creations logo' },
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
    logo: { kind: 'mark', name: 'gishmar', bg: '#111111', color: '#ffffff', iconColor: '#ffffff' },
  },
];

export const posts = [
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

export const projectTypes = [
  'Web Development',
  'Mobile App Development',
  'Fashion-Tech Solutions',
  'Healthcare Systems',
  'UI/UX Design',
  'Technical Consulting',
  'Other',
];

export const services = ['Web Development', 'Mobile Apps', 'Fashion Tech', 'Healthcare Systems', 'UI/UX Design', 'Technical Consulting'];
