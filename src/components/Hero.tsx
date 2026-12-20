import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const Hero: React.FC = () => {
  const socials = [
    { icon: Github, label: 'GitHub', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: Mail, label: 'Email', href: `mailto:${profile.email}` },
  ].filter((s) => s.href);

  return (
    <section id="top" className="relative overflow-hidden bg-cocoa pb-14 pt-28 md:pb-20 md:pt-32">
      <div className="mx-auto max-w-6xl animate-fade-in px-5 sm:px-8">
        <h1 className="relative select-none">
          <span className="display block text-[15vw] text-butter md:text-[10.5rem]">creative</span>
          <span className="display -mt-[2vw] block text-[20vw] text-flame md:-mt-4 md:text-[14.5rem]">portfolio</span>
          <span className="pointer-events-none absolute bottom-[4%] right-[2%] -rotate-6 font-script text-[10vw] font-normal leading-none text-cream drop-shadow-[0_2px_6px_rgba(0,0,0,.35)] md:text-[6.5rem]">
            {profile.name}
          </span>
        </h1>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm font-medium uppercase tracking-[0.2em] text-cream/70">
            software engineer · designer · project builder
          </p>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-12 w-12 place-items-center rounded-full bg-flame text-cocoa transition hover:-translate-y-1 hover:bg-butter"
              >
                <Icon size={22} strokeWidth={2.4} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
