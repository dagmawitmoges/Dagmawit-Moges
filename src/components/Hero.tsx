import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const Hero: React.FC = () => {
  const socials = [
    { icon: Github, label: 'GitHub', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: Mail, label: 'Email', href: `mailto:${profile.email}` },
  ].filter((s) => s.href);

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cocoa">
      <div className="mx-auto flex w-full max-w-6xl flex-1 animate-fade-in flex-col justify-center px-5 pb-20 pt-24 sm:px-8">
        <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-xs font-bold text-butter md:text-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-flame" />
          </span>
          open to new roles, creative work & problems worth solving
        </span>

        <h1 className="relative w-fit max-w-full select-none">
          <span className="sr-only">Dagmawit Moges — portfolio</span>
          <span aria-hidden className="display block text-[15vw] text-butter md:text-[min(10rem,18vh)]">
            dagmawit's
          </span>
          <span aria-hidden className="display -mt-[2vw] block text-[20vw] text-flame md:-mt-4 md:text-[min(14.5rem,26vh)]">
            portfolio
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-[4%] right-[2%] -rotate-6 font-script text-[10vw] font-normal leading-none text-cream drop-shadow-[0_2px_6px_rgba(0,0,0,.35)] md:text-[min(6.5rem,11.5vh)]"
          >
            creative engineer
          </span>
        </h1>

        <div className="mt-8 flex flex-col items-start md:mt-10 justify-between gap-6 sm:flex-row sm:items-end">
          <p className="max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
            Here's what I've built so far. I'm open to roles that fit my background in{' '}
            <strong className="font-bold text-butter">software engineering</strong>, to{' '}
            <strong className="font-bold text-butter">creative collaborations</strong>, and to any{' '}
            <strong className="font-bold text-butter">problem worth solving</strong>.
          </p>
          <div className="flex shrink-0 gap-3">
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

      <button
        onClick={() => document.getElementById('more')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-cream/50 hover:text-flame"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
};

export default Hero;
