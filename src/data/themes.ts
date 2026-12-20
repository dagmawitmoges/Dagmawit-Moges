// Color themes for the site. Each theme has three color families:
//   brand  = main color (buttons, highlights)
//   accent = second color (gradients, links, small details)
//   pop    = a third color used lightly in glows and gradients
// To change the site's default colors, set DEFAULT_THEME to one of the ids below.

type Shades = Record<200 | 300 | 400 | 500 | 600 | 700, string>;

export type Theme = {
  id: string;
  name: string;
  brand: Shades;
  accent: Shades;
  pop: Shades;
};

const violet: Shades = { 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9' };
const cyan: Shades = { 200: '#a5f3fc', 300: '#67e8f9', 400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2', 700: '#0e7490' };
const fuchsia: Shades = { 200: '#f5d0fe', 300: '#f0abfc', 400: '#e879f9', 500: '#d946ef', 600: '#c026d3', 700: '#a21caf' };
const rose: Shades = { 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c' };
const orange: Shades = { 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c' };
const amber: Shades = { 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309' };
const emerald: Shades = { 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857' };
const teal: Shades = { 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e' };
const blue: Shades = { 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' };
const indigo: Shades = { 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca' };
const sky: Shades = { 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1' };
const pink: Shades = { 200: '#fbcfe8', 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899', 600: '#db2777', 700: '#be185d' };
const lime: Shades = { 200: '#d9f99d', 300: '#bef264', 400: '#a3e635', 500: '#84cc16', 600: '#65a30d', 700: '#4d7c0f' };
const yellow: Shades = { 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207' };

export const themes: Theme[] = [
  { id: 'violet-cyan', name: 'Violet → Cyan', brand: violet, accent: cyan, pop: fuchsia },
  { id: 'sunset', name: 'Sunset (Rose → Orange)', brand: rose, accent: orange, pop: amber },
  { id: 'emerald-gold', name: 'Emerald & Gold', brand: emerald, accent: amber, pop: teal },
  { id: 'ocean', name: 'Ocean (Blue → Teal)', brand: blue, accent: teal, pop: indigo },
  { id: 'cotton-candy', name: 'Pink → Sky', brand: pink, accent: sky, pop: violet },
  { id: 'electric', name: 'Electric (Lime → Yellow)', brand: lime, accent: yellow, pop: emerald },
];

export const DEFAULT_THEME = 'violet-cyan';

const STORAGE_KEY = 'portfolio-theme';

const toChannels = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

export function applyTheme(id: string) {
  const theme = themes.find((t) => t.id === id) ?? themes.find((t) => t.id === DEFAULT_THEME)!;
  const root = document.documentElement;
  (['brand', 'accent', 'pop'] as const).forEach((family) => {
    Object.entries(theme[family]).forEach(([shade, hex]) => {
      root.style.setProperty(`--${family}-${shade}`, toChannels(hex));
    });
  });
  root.style.setProperty('--theme-color', theme.brand[500]);
  return theme.id;
}

export const themePickerEnabled = import.meta.env.DEV || import.meta.env.VITE_THEME_PICKER === 'true';

/** The theme to start with: a saved choice (only when the picker is on), otherwise the default. */
export function initialTheme() {
  if (themePickerEnabled) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && themes.some((t) => t.id === saved)) return saved;
    } catch {
      /* storage unavailable */
    }
  }
  return DEFAULT_THEME;
}

export function saveTheme(id: string) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* storage unavailable */
  }
}
