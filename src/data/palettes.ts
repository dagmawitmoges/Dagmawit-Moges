// Colour combinations for the site. Each one keeps the same recipe as the
// original design: a dark base, one bold accent, and a soft light colour.
//
//   base    – the dark background (hero, skills, projects…)
//   accent  – the bold colour (big "portfolio", buttons, vision section)
//   light   – the soft background (about, experience, contact, cards)
//   cream   – near-white for text on the dark base
//   ink     – accent shade that is still readable on the light colour
//   onAccent – text colour placed on top of the accent
//
// To change the colours visitors see, set DEFAULT_PALETTE below.

export type Palette = {
  id: string;
  name: string;
  base: string;
  accent: string;
  light: string;
  cream: string;
  ink: string;
  onAccent: string;
};

export const palettes: Palette[] = [
  { id: 'cocoa', name: 'Cocoa & Flame', base: '#3a1c13', accent: '#ff5b14', light: '#f7eba6', cream: '#fff7dc', ink: '#d9480f', onAccent: '#fff7dc' },
  { id: 'ethiopia', name: 'Addis Green, Gold & Red', base: '#0b3b2c', accent: '#e0301e', light: '#fcdd6f', cream: '#fff8e1', ink: '#b3200f', onAccent: '#fff8e1' },
  { id: 'burgundy', name: 'Burgundy & Blush', base: '#3d0a14', accent: '#ff4f8b', light: '#fde2e4', cream: '#fff5f6', ink: '#c2185b', onAccent: '#3d0a14' },
  { id: 'navy', name: 'Navy & Sun', base: '#0f1e3d', accent: '#ffc21a', light: '#f3efe2', cream: '#fffbf0', ink: '#a86b00', onAccent: '#0f1e3d' },
  { id: 'forest', name: 'Forest & Tangerine', base: '#12372a', accent: '#ff8a3d', light: '#f4ecd6', cream: '#fffaf0', ink: '#c2540a', onAccent: '#12372a' },
  { id: 'plum', name: 'Plum & Lime', base: '#2b1438', accent: '#c6f432', light: '#efe7f7', cream: '#fbf8ff', ink: '#6a2c91', onAccent: '#2b1438' },
  { id: 'cobalt', name: 'Ink & Cobalt', base: '#111111', accent: '#2f5bff', light: '#e9e6df', cream: '#fafaf7', ink: '#1f45d6', onAccent: '#ffffff' },
  { id: 'teal', name: 'Espresso & Teal', base: '#2a1a14', accent: '#2ec4b6', light: '#fbe9d0', cream: '#fff8ee', ink: '#0f766e', onAccent: '#2a1a14' },
];

export const DEFAULT_PALETTE = 'cocoa';

// Show the colour picker in `npm run dev`, or in a build made with VITE_THEME_PICKER=true.
export const SHOW_PALETTE_PICKER = import.meta.env.DEV || import.meta.env.VITE_THEME_PICKER === 'true';

const STORAGE_KEY = 'portfolio-palette';

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
// Mix a colour toward black (amount < 0) or white (amount > 0).
const shade = (hex: string, amount: number) =>
  rgb(hex).map((c) => Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount));
const triple = (c: number[]) => c.join(' ');

export const applyPalette = (id: string) => {
  const p = palettes.find((x) => x.id === id) ?? palettes[0];
  const vars: Record<string, number[]> = {
    cocoa: rgb(p.base),
    'cocoa-light': shade(p.base, 0.08),
    'cocoa-dark': shade(p.base, -0.28),
    flame: rgb(p.accent),
    'flame-dark': shade(p.accent, -0.12),
    butter: rgb(p.light),
    'butter-light': shade(p.light, 0.45),
    cream: rgb(p.cream),
    ink: rgb(p.ink),
    onflame: rgb(p.onAccent),
  };
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, val]) => root.style.setProperty(`--${k}`, triple(val)));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', p.base);
  return p;
};

export const initialPalette = () => {
  if (!SHOW_PALETTE_PICKER) return DEFAULT_PALETTE;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && palettes.some((p) => p.id === saved)) return saved;
  } catch {
    /* storage blocked */
  }
  return DEFAULT_PALETTE;
};

export const savePalette = (id: string) => {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* storage blocked */
  }
};
