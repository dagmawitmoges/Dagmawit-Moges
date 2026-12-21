import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Github, Linkedin, MapPin } from 'lucide-react';
import cv from '../assets/Dagmawit-Moges-CV-2025-11-10.pdf';
import { profile } from '../data/profile';
import { about } from '../data/content';
import Rich from './Rich';
import Reveal from './Reveal';

const Intro: React.FC = () => (
  <section id="about" className="bg-butter py-16 text-cocoa md:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
      <Reveal className="min-w-0">
        <h2 className="display text-[15.5vw] sm:text-8xl lg:text-[6.75rem]">
          hi
          <br />
          i'm dagmawit!
        </h2>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div className="flex gap-5">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group text-center">
                <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-cocoa text-butter transition group-hover:bg-flame">
                  <Github size={18} />
                </span>
                <span className="mt-1 block text-[11px] font-bold">github</span>
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group text-center">
                <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-cocoa text-butter transition group-hover:bg-flame">
                  <Linkedin size={18} />
                </span>
                <span className="mt-1 block text-[11px] font-bold">linkedin</span>
              </a>
            )}
          </div>
          <div className="sm:text-right">
            <p className="text-sm font-extrabold uppercase tracking-wide">
              software engineer & <em className="font-extrabold">creative project builder</em>
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-cocoa/70">
              <MapPin size={12} /> {profile.location}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-cocoa/85">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>
              <Rich text={p} strongClass="font-extrabold text-cocoa" />
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="btn-cocoa">
            get in touch →
          </Link>
          <a href={cv} download="Dagmawit_Moges_CV.pdf" className="btn-outline text-cocoa hover:bg-cocoa hover:text-butter">
            <Download size={16} /> download cv
          </a>
        </div>
      </Reveal>

      {/* Photo card with speech-bubble dots */}
      <Reveal delay={150} className="relative mx-auto w-full max-w-sm">
        <div className="absolute -left-4 top-6 z-10 flex gap-1.5 rounded-full bg-cocoa px-4 py-3 shadow-lg">
          <span className="h-2 w-2 rounded-full bg-butter" />
          <span className="h-2 w-2 rounded-full bg-butter" />
          <span className="h-2 w-2 rounded-full bg-butter" />
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-cocoa shadow-2xl shadow-cocoa/30">
          {profile.photo ? (
            <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
          ) : (
            <div className="relative grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(var(--flame))_0%,transparent_55%),radial-gradient(circle_at_80%_90%,rgb(var(--butter))_0%,transparent_45%)]">
              <span className="display text-[9rem] text-cream">dm</span>
              <span className="absolute bottom-6 text-xs font-bold uppercase tracking-[0.25em] text-cream/80">
                your photo here
              </span>
            </div>
          )}
        </div>
        <p className="mt-5 text-center font-script text-5xl text-cocoa">{about.tagline.split('.')[0]}.</p>
      </Reveal>
    </div>
  </section>
);

export default Intro;
