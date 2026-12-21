import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ModeToggle from './ModeToggle';
import { menu } from '../data/nav';

const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu after moving to another page.
  useEffect(() => setOpen(false), [pathname]);

  // Transparent only over the home hero; solid everywhere else so it stays readable.
  const solid = scrolled || open || !onHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-cocoa/95 shadow-lg shadow-black/20 backdrop-blur' : ''
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="text-2xl font-black lowercase tracking-tighter text-flame" aria-label="Home">
          dm<span className="text-butter">.</span>
        </Link>
        <ul className="hidden items-center gap-7 md:flex">
          {menu.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `relative text-sm font-semibold transition-colors hover:text-flame ${
                    isActive
                      ? 'text-flame after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-flame'
                      : 'text-cream/80'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Link to="/contact" className="btn-flame hidden !px-5 !py-2 md:inline-flex">
            let's collaborate
          </Link>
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
          {[{ label: 'home', to: '/' }, ...menu].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `block py-3 text-lg font-bold hover:text-flame ${isActive ? 'text-flame' : 'text-cream'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Nav;
