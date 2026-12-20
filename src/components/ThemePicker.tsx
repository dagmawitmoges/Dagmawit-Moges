import React, { useState } from 'react';
import { Check, Palette, X } from 'lucide-react';
import { applyTheme, initialTheme, saveTheme, themePickerEnabled, themes } from '../data/themes';

/** Floating button to try the color themes. Shown in development, or when VITE_THEME_PICKER=true. */
const ThemePicker: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(initialTheme);

  if (!themePickerEnabled) return null;

  const choose = (id: string) => {
    setCurrent(applyTheme(id));
    saveTheme(id);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div className="glass w-72 p-4 shadow-2xl shadow-black/50" role="dialog" aria-label="Choose a color theme">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display font-semibold text-white">Color theme</p>
            <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-1 text-slate-400 hover:text-white">
              <X size={18} />
            </button>
          </div>
          <ul className="space-y-1.5">
            {themes.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => choose(t.id)}
                  aria-pressed={current === t.id}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                    current === t.id
                      ? 'border-white/30 bg-white/10 text-white'
                      : 'border-transparent text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span
                    className="flex h-7 w-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10"
                    style={{ background: `linear-gradient(90deg, ${t.brand[500]}, ${t.pop[400]}, ${t.accent[400]})` }}
                  >
                    {t.surface && <span className="ml-auto h-full w-3" style={{ background: t.surface.card }} />}
                  </span>
                  <span className="flex-1">{t.name}</span>
                  {current === t.id && <Check size={16} />}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            Preview only. To keep one, set <code className="text-slate-300">DEFAULT_THEME</code> in src/data/themes.ts.
          </p>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Change color theme"
        aria-expanded={open}
        className="btn-glow !h-14 !w-14 !rounded-full !p-0 shadow-lg"
      >
        <Palette size={22} />
      </button>
    </div>
  );
};

export default ThemePicker;
