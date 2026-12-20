import React, { useEffect, useState } from 'react';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import cv from '../assets/Dagmawit-Moges-CV-2025-11-10.pdf';
import { profile } from '../data/profile';

const roles = ['Software Engineer', 'UI/UX Designer', 'Project Lead', 'Problem Solver'];

const Hero: React.FC = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center pb-16 pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8">
        <div className="animate-[fadeIn_1s_ease-out] text-center lg:text-left">
          <span className="section-eyebrow">
            <Sparkles size={14} /> Available for freelance work
          </span>

          <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-gradient">Dagmawit</span>
            <br />
            Moges
          </h1>

          <div className="mt-6 flex h-9 items-center justify-center gap-3 text-xl text-slate-300 md:text-2xl lg:justify-start">
            <span className="text-slate-500">I'm a</span>
            <span key={i} className="animate-word inline-block font-display font-semibold text-cyan-300">
              {roles[i]}
            </span>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400 lg:mx-0">
            Creative Thinker. Problem Solver. Project Builder. Building bold ideas with logic, creativity, and style
            — where technology meets elegance and innovation drives impact.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a href="#contact" className="btn-glow group">
              <Mail size={18} />
              Get in Touch
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            <a href={cv} download="Dagmawit_Moges_CV.pdf" className="btn-ghost">
              <Download size={18} />
              Download CV
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 lg:justify-start">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass grid h-11 w-11 place-items-center !rounded-xl text-slate-300 transition hover:-translate-y-0.5 hover:text-white">
                <Github size={18} />
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass grid h-11 w-11 place-items-center !rounded-xl text-slate-300 transition hover:-translate-y-0.5 hover:text-white">
                <Linkedin size={18} />
              </a>
            )}
            <span className="ml-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin size={14} /> {profile.location}
            </span>
          </div>
        </div>

        {/* Avatar with spinning gradient ring */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-sm sm:block">
          <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#d946ef,#8b5cf6)] opacity-80 blur-sm" />
          <div className="absolute inset-[6px] overflow-hidden rounded-full bg-ink-900">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,.35),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(34,211,238,.25),transparent_60%)]">
                <span className="font-display text-8xl font-bold text-gradient">DM</span>
              </div>
            )}
          </div>

          <div className="glass absolute -left-6 top-10 animate-float px-4 py-3 text-sm">
            <p className="font-semibold text-white">BSc Software Eng.</p>
            <p className="text-xs text-slate-400">BITS College · 2026</p>
          </div>
          <div className="glass absolute -right-4 bottom-12 animate-float px-4 py-3 text-sm [animation-delay:1.5s]">
            <p className="font-semibold text-white">GDG on Campus</p>
            <p className="text-xs text-slate-400">Team Lead · 2025</p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 hover:text-white"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
};

export default Hero;
