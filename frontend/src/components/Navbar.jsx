import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../data/siteData';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ onToggleSearch }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="dot" />
        AI World
      </Link>

      <nav id="menu" className={menuOpen ? 'open' : ''} aria-label="Main">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? 'act' : undefined)}
            onClick={closeMenu}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="actions">
        <button
          id="searchBtn"
          type="button"
          className="icon"
          aria-label="Search"
          onClick={onToggleSearch}
        >
          🔍
        </button>
        <button
          id="themeBtn"
          type="button"
          className="icon"
          aria-label="Toggle dark and light mode"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button
          id="burger"
          type="button"
          className="icon burger"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
