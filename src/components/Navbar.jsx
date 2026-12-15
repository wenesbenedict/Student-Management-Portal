import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setExpanded(false);

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 0);

      let currentSection = 'home';
      navLinks.forEach(({ href }) => {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= 120) {
          currentSection = href.slice(1);
        }
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        currentSection = navLinks[navLinks.length - 1].href.slice(1);
      }
      setActiveSection(currentSection);
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });

    return () => window.removeEventListener('scroll', updateNavigation);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark bg-primary fixed-top${isScrolled ? ' shadow-sm' : ''}`}
      aria-label="Main navigation"
    >
      <div className="container">
        <a className="navbar-brand" href="#home" onClick={closeMenu}>
          Student Management System
        </a>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNavbar"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="mainNavbar">
          <ul className="navbar-nav ms-auto">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className={`nav-link${activeSection === link.href.slice(1) ? ' active' : ''}`}
                  href={link.href}
                  aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
