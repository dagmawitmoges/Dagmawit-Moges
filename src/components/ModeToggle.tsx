import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { applyPalette, DEFAULT_PALETTE, initialPalette, LIGHT_PALETTE, savePalette } from '../data/palettes';

// Switches the site between the dark and the light version of the colours.
const ModeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [active, setActive] = useState(initialPalette);

  useEffect(() => {
    const onChange = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener('palettechange', onChange);
    return () => window.removeEventListener('palettechange', onChange);
  }, []);

  const isLight = active === LIGHT_PALETTE;
  const toggle = () => {
    const next = isLight ? DEFAULT_PALETTE : LIGHT_PALETTE;
    applyPalette(next);
    savePalette(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={isLight ? 'Switch to dark version' : 'Switch to light version'}
      title={isLight ? 'Dark version' : 'Light version'}
      className={`grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-flame hover:text-onflame focus:outline-none focus-visible:ring-4 focus-visible:ring-flame/50 ${className}`}
    >
      {isLight ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
};

export default ModeToggle;
