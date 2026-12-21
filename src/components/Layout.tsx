import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import PalettePicker from './PalettePicker';
import { SHOW_PALETTE_PICKER } from '../data/palettes';
import { pages } from '../data/nav';

// Shared frame for every page: menu, page content, footer.
const Layout: React.FC = () => {
  const { pathname } = useLocation();

  // Each new page opens at the top, with its own tab title.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = pages.find((p) => p.to === pathname)?.title ?? 'Dagmawit Moges';
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Nav />
      <main className={`flex-1 ${pathname === '/' ? '' : 'pt-16'}`}>
        <Outlet />
      </main>
      <Footer />
      {SHOW_PALETTE_PICKER && <PalettePicker />}
    </div>
  );
};

export default Layout;
