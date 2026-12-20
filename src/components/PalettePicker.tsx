import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette as PaletteIcon, X } from 'lucide-react';
import { applyPalette, initialPalette, palettes, savePalette } from '../data/palettes';

// Floating colour switcher. Only rendered in dev or in builds with VITE_THEME_PICKER=true.
const PalettePicker: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(initialPalette);
  const panel = useRef<HTMLDivElement>(null);

  // Stay in sync when the light/dark button changes the palette.
  useEffect(() => {
    const onChange = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener('palettechange', onChange);
    return () => window.removeEventListener('palettechange', onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (panel.current && !panel.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const choose = (id: string) => {
    applyPalette(id);
    savePalette(id);
    setActive(id);
  };

  return (
    <div ref={panel} className="fixed bottom-5 left-5 z-[60]">
      {open && (
        <div
          role="dialog"
          aria-label="Choose a colour combination"
          className="mb-3 w-72 rounded-3xl border border-cocoa/10 bg-cream p-4 text-cocoa shadow-2xl shadow-black/30"
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-extrabold">colour combinations</p>
            <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1 hover:bg-cocoa/10">
              <X size={16} />
            </button>
          </div>
          <ul className="-mr-2 max-h-[min(60vh,32rem)] space-y-1.5 overflow-y-auto pr-2">
            {palettes.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => choose(p.id)}
                  aria-pressed={active === p.id}
                  className={`flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left text-sm font-semibold transition ${
                    active === p.id ? 'bg-cocoa/10' : 'hover:bg-cocoa/5'
                  }`}
                >
                  <span className="flex overflow-hidden rounded-full ring-1 ring-black/10">
                    {[p.base, p.accent, p.light].map((c) => (
                      <span key={c} className="h-6 w-5" style={{ background: c }} />
                    ))}
                  </span>
                  <span className="flex-1">{p.name}</span>
                  {active === p.id && <Check size={16} />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Change colours"
        className="grid h-12 w-12 place-items-center rounded-full bg-flame text-onflame shadow-lg shadow-black/30 transition hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-cream/60"
      >
        <PaletteIcon size={20} />
      </button>
    </div>
  );
};

export default PalettePicker;
