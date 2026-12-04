import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import SearchBox from './SearchBox';
import Footer from './Footer';
import BackToTop from './BackToTop';

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="app-shell">
      <Navbar onToggleSearch={() => setSearchOpen((prev) => !prev)} />
      <SearchBox isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
