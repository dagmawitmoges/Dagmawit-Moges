// The pages of the site, in menu order. `title` is the browser-tab title.
export const pages = [
  { label: 'home', to: '/', title: 'Dagmawit Moges | Software Engineer' },
  { label: 'about', to: '/about', title: 'About | Dagmawit Moges' },
  { label: 'work', to: '/work', title: 'Work | Dagmawit Moges' },
  { label: 'experience', to: '/experience', title: 'Experience | Dagmawit Moges' },
  { label: 'contact', to: '/contact', title: 'Contact | Dagmawit Moges' },
];

// Shown in the top menu (the "dm." logo already goes home).
export const menu = pages.filter((p) => p.to !== '/');
