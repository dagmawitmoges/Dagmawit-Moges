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
  // Exact values for the shades that are normally worked out automatically.
  overrides?: Partial<Record<'cocoa-light' | 'cocoa-dark' | 'flame-dark' | 'butter-light', string>>;
};

export const palettes: Palette[] = [
  { id: 'cocoa', name: 'Cocoa & Flame', base: '#3a1c13', accent: '#ff5b14', light: '#f7eba6', cream: '#fff7dc', ink: '#d9480f', onAccent: '#fff7dc' },
  // The same colours flipped: cream where it was brown, brown where it was cream.
  {
    id: 'cocoa-light',
    name: 'Cocoa & Flame (light)',
    base: '#fff4e0',
    accent: '#f2550f',
    light: '#3a1c13',
    cream: '#3a1c13',
    ink: '#ff7a3d',
    onAccent: '#2a120b',
    overrides: { 'cocoa-light': '#fffaf0', 'cocoa-dark': '#f3e3c4', 'flame-dark': '#d94a0c', 'butter-light': '#4a2519' },
  },

  // Your favourites so far
  { id: 'navy', name: 'Navy & Sun', base: '#0f1e3d', accent: '#ffc21a', light: '#f3efe2', cream: '#fffbf0', ink: '#a86b00', onAccent: '#0f1e3d' },
  { id: 'plum', name: 'Plum & Lime', base: '#2b1438', accent: '#c6f432', light: '#efe7f7', cream: '#fbf8ff', ink: '#6a2c91', onAccent: '#2b1438' },

  // New, in the same spirit (deep cool base + one bright pop)
  { id: 'violet-sun', name: 'Violet & Sun', base: '#2b1438', accent: '#ffc21a', light: '#f3ecf8', cream: '#fdfaff', ink: '#9a5b00', onAccent: '#2b1438' },
  { id: 'navy-lime', name: 'Navy & Lime', base: '#0f1e3d', accent: '#c6f432', light: '#eef1f6', cream: '#fafbfd', ink: '#3f6212', onAccent: '#0f1e3d' },
  { id: 'royal', name: 'Royal Blue & Butter', base: '#1a2378', accent: '#ffd84d', light: '#f4f0e0', cream: '#fffcf2', ink: '#946200', onAccent: '#1a2378' },
  { id: 'indigo-peach', name: 'Indigo & Peach', base: '#1e1b4b', accent: '#ff9f6e', light: '#fde8dc', cream: '#fff8f3', ink: '#c2410c', onAccent: '#1e1b4b' },
  { id: 'grape', name: 'Grape & Tangerine', base: '#2d1846', accent: '#ff8c42', light: '#f1e6fb', cream: '#fcf8ff', ink: '#c2410c', onAccent: '#2d1846' },
  { id: 'ocean-mint', name: 'Ocean & Mint', base: '#0a2540', accent: '#3ef0b0', light: '#e3f1f6', cream: '#f6fbfd', ink: '#047857', onAccent: '#0a2540' },
  { id: 'teal-coral', name: 'Deep Teal & Coral', base: '#0e3b43', accent: '#ff6b5b', light: '#fde6df', cream: '#fff8f5', ink: '#c0392b', onAccent: '#0e3b43' },

  // Earlier options
  { id: 'ethiopia', name: 'Addis Green, Gold & Red', base: '#0b3b2c', accent: '#e0301e', light: '#fcdd6f', cream: '#fff8e1', ink: '#b3200f', onAccent: '#fff8e1' },
  { id: 'burgundy', name: 'Burgundy & Blush', base: '#3d0a14', accent: '#ff4f8b', light: '#fde2e4', cream: '#fff5f6', ink: '#c2185b', onAccent: '#3d0a14' },
  { id: 'forest', name: 'Forest & Tangerine', base: '#12372a', accent: '#ff8a3d', light: '#f4ecd6', cream: '#fffaf0', ink: '#c2540a', onAccent: '#12372a' },
  { id: 'cobalt', name: 'Ink & Cobalt', base: '#111111', accent: '#2f5bff', light: '#e9e6df', cream: '#fafaf7', ink: '#1f45d6', onAccent: '#ffffff' },
  { id: 'teal', name: 'Espresso & Teal', base: '#2a1a14', accent: '#2ec4b6', light: '#fbe9d0', cream: '#fff8ee', ink: '#0f766e', onAccent: '#2a1a14' },
];

export const DEFAULT_PALETTE = 'cocoa';
// The light/dark button in the nav switches between DEFAULT_PALETTE and this one.
export const LIGHT_PALETTE = 'cocoa-light';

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
  Object.entries(p.overrides ?? {}).forEach(([k, hex]) => (vars[k] = rgb(hex)));
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, val]) => root.style.setProperty(`--${k}`, triple(val)));
  root.style.colorScheme = p.id === LIGHT_PALETTE ? 'light' : 'dark';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', p.base);
  window.dispatchEvent(new CustomEvent('palettechange', { detail: p.id }));
  return p;
};

export const initialPalette = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    // Visitors can only choose dark or light; the full list is for the picker.
    const allowed = SHOW_PALETTE_PICKER ? palettes.map((p) => p.id) : [DEFAULT_PALETTE, LIGHT_PALETTE];
    if (saved && allowed.includes(saved)) return saved;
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
