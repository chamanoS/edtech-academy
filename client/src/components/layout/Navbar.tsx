
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Crest from '../branding/Crest';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        A new kind of learning experience
        <span className="announcement-line" />
        Enquiries now open
        <ArrowUpRight size={12} />
      </div>

      <header className="navbar">

        <a
          className="brand"
          href="#home"
          aria-label="Cham​​ano EdTech Academy home"
        >
          <Crest small />

          <span className="brand-type">
            <strong>Cham​​ano</strong>
            <small>EDTECH ACADEMY</small>
          </span>
        </a>

        <nav
          className={
            menuOpen
              ? 'nav-links nav-open'
              : 'nav-links'
          }
        >
          <a href="#about" onClick={closeMenu}>
            Founder
          </a>

          <a href="#programmes" onClick={closeMenu}>
            Learning paths
          </a>

          <a href="#approach" onClick={closeMenu}>
            Our approach
          </a>

          <a href="#experience" onClick={closeMenu}>
            The experience
          </a>

          <a href="#testimonials" onClick={closeMenu}>
            Testimonials
          </a>

          <a
            className="nav-mobile-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Start learning <ArrowUpRight size={15} />
          </a>
        </nav>

        <a className="nav-cta" href="#contact">
          Start learning <ArrowUpRight size={15} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>
    </>
  );
}

export default Navbar;
