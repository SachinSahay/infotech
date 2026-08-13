import { Mail, Phone, MapPin, Link2, GitFork, ArrowUpRight, Camera, MessageCircle, Play } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Our Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Press Kit', href: '#' },
  ],
  Solutions: [
    { label: 'Web Development', href: '#' },
    { label: 'App Development', href: '#' },
    { label: 'UI/UX Design', href: '#' },
    { label: 'Digital Marketing', href: '#' },
    { label: 'SEO Services', href: '#' },
    { label: 'Cloud Solutions', href: '#' },
  ],
  Resources: [
    { label: 'Case Studies', href: '#' },
    { label: 'Portfolio', href: '#' },
    { label: 'Testimonials', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socials = [
  { Icon: Link2, href: '#', label: 'LinkedIn' },
  { Icon: MessageCircle, href: '#', label: 'Twitter' },
  { Icon: Camera, href: '#', label: 'Instagram' },
  { Icon: Play, href: '#', label: 'YouTube' },
  { Icon: GitFork, href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-top-divider" />
      <div className="container">
        <div className="footer-main">
          {/* Brand col */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <div className="footer-logo-icon">
                <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="8" fill="url(#footerLogoGrad)" />
                  <text x="14" y="20" textAnchor="middle" fill="white" fontSize="16" fontWeight="900" fontFamily="Syne">T</text>
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="28" y2="28">
                      <stop offset="0%" stopColor="#E51A4B" />
                      <stop offset="100%" stopColor="#ff6b9d" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="footer-logo-text">
                <span className="footer-logo-t">TCONGS</span>
                <span className="footer-logo-sub">INFOTECH</span>
              </div>
            </a>
            <p className="footer-tagline">
              We Help Brands Grow With Web, Apps & Marketing Solutions Across The Globe.
              Building the digital future, one project at a time.
            </p>

            <div className="footer-contact">
              <a href="mailto:hello@tcongsinfotech.com" className="footer-contact-item">
                <Mail size={15} />
                hello@tcongsinfotech.com
              </a>
              <a href="tel:+91XXXXXXXXXX" className="footer-contact-item">
                <Phone size={15} />
                +91 XXX XXX XXXX
              </a>
              <div className="footer-contact-item">
                <MapPin size={15} />
                India · UAE · USA
              </div>
            </div>

            <div className="footer-socials">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} className="social-btn" aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="footer-col">
              <h4 className="footer-col-title">{group}</h4>
              <ul className="footer-links">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="footer-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="footer-col footer-newsletter">
            <h4 className="footer-col-title">Stay Updated</h4>
            <p className="footer-newsletter-desc">
              Get the latest insights on tech, design and digital growth.
            </p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
                className="newsletter-input"
              />
              <button className="newsletter-btn" aria-label="Subscribe">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2024 Tcongs Infotech. All rights reserved. Crafted with ❤️ in India.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
