import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Heart } from 'lucide-react';
import { pages } from '../data/nav';
import { profile } from '../data/profile';
import { services } from '../data/content';

const Footer: React.FC = () => (
  <footer className="overflow-hidden bg-cocoa pt-16 text-cream">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-script text-6xl text-butter">{profile.name}</p>
          <p className="mt-4 max-w-md text-cream/70">
            Building elegant solutions at the intersection of technology, design, and meaningful impact. Every problem is
            an opportunity to create something beautiful.
          </p>
        </div>
        <div>
          <p className="mb-3 font-extrabold italic text-butter">Quick Links</p>
          <ul className="space-y-1.5 text-sm">
            {pages.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream/70 hover:text-flame">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-extrabold italic text-butter">Services</p>
          <ul className="space-y-1.5 text-sm text-cream/70">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-6 text-sm text-cream/60 md:flex-row">
        <p>© {new Date().getFullYear()} Dagmawit Moges. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Made with <Heart size={15} className="fill-flame text-flame" /> in Addis Ababa
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 hover:text-flame"
        >
          back to top <ArrowUp size={15} />
        </button>
      </div>
    </div>
    <p aria-hidden className="display -mb-[3vw] select-none text-center text-[16vw] text-flame/15">dagmawit</p>
  </footer>
);

export default Footer;
