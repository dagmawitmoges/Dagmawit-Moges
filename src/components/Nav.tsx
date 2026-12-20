import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ModeToggle from './ModeToggle';

const links = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'experience', href: '#experience' },
  { label: 'work', href: '#work' },
  { label: 'vision', href: '#vision' },
  { label: 'contact', href: '#contact' },
];

const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-cocoa/95 shadow-lg shadow-black/20 backdrop-blur' : ''
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-2xl font-black lowercase tracking-tighter text-flame">
          dm<span className="text-butter">.</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-semibold text-cream/80 transition-colors hover:text-flame">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <a href="#contact" className="btn-flame hidden !px-5 !py-2 md:inline-flex">
            let's collaborate
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-cream md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-cream/10 px-5 pb-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg font-bold text-cream hover:text-flame"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Nav;
