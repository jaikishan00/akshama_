import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../data/siteData';

export default function Footer() {
  return (
    <footer>
      <div>
        <Link to="/" className="logo">
          <span className="dot" />
          AI World
        </Link>
        <p>Explore the future, one idea at a time.</p>
      </div>
      <nav aria-label="Footer">
        {NAV_LINKS.filter((link) => link.to !== '/').map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="copy">© 2026 AI World. Made for curious learners.</p>
    </footer>
  );
}
