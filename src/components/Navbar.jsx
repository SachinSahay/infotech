import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Rocket } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { label: 'Home', href: '#home' },
  {
    label: 'Company',
    href: '#company',
    children: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Team', href: '#team' },
      { label: 'Careers', href: '#careers' },
    ],
  },
  {
    label: 'Solutions',
    href: '#solutions',
    children: [
      { label: 'Web Development', href: '#web' },
      { label: 'App Development', href: '#app' },
      { label: 'UI/UX Design', href: '#design' },
      { label: 'Digital Marketing', href: '#marketing' },
      { label: 'SEO Services', href: '#seo' },
      { label: 'Cloud Solutions', href: '#cloud' },
    ],
  },
  { label: 'Connect', href: '#connect' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="home">
      <div className="container navbar-inner">
        {/* Logo */}
        <a href="#home" className="nav-logo">
          <div className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="url(#logoGrad)" />
              <text x="14" y="20" textAnchor="middle" fill="white" fontSize="16" fontWeight="900" fontFamily="Syne">T</text>
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28">
                  <stop offset="0%" stopColor="#E51A4B" />
                  <stop offset="100%" stopColor="#ff6b9d" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">
            <span className="logo-t">TCONGS</span>
            <span className="logo-sub">INFOTECH</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="nav-item"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a
                href={item.href}
                className={`nav-link ${activeDropdown === item.label ? 'active' : ''}`}
              >
                {item.label}
                {item.children && <ChevronDown size={14} className="nav-chevron" />}
              </a>

              {item.children && activeDropdown === item.label && (
                <div className="dropdown">
                  {item.children.map((child) => (
                    <a key={child.label} href={child.href} className="dropdown-item">
                      <span className="dropdown-dot" />
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA */}
        <div className="nav-cta">
          <a href="#connect" className="btn-primary nav-btn">
            <Rocket size={16} />
            Launch Your Idea
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <div key={item.label}>
              <a
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
              {item.children && (
                <div className="mobile-sub">
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      className="mobile-sub-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="#connect" className="btn-primary" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }} onClick={() => setMobileOpen(false)}>
            <Rocket size={16} />
            Launch Your Idea
          </a>
        </div>
      )}
    </header>
  );
}
