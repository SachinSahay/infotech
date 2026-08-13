import { useEffect, useRef } from 'react';
import { ArrowRight, CalendarCheck, Play, Star } from 'lucide-react';
import './Hero.css';

const techIcons = ['React', 'Node', 'Flutter', 'AWS', 'Figma', 'Next.js', 'MongoDB', 'Python'];

export default function Hero() {
  const orbRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!orbRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      orbRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Background Elements */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" ref={orbRef} />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        {/* Badge */}
        <div className="hero-badge-wrap" data-aos="fade-up">
          <div className="hero-badge">
            <span className="badge-pulse" />
            <Star size={12} fill="currentColor" />
            Trusted by businesses worldwide to build scalable digital solutions
          </div>
        </div>

        {/* Heading */}
        <h1 className="hero-title">
          <span className="hero-title-line">Smart Digital</span>
          <span className="hero-title-line gradient-text">Solutions</span>
          <span className="hero-title-line">For Modern Businesses</span>
        </h1>

        {/* Subheading */}
        <p className="hero-sub">
          We Help Brands Grow With{' '}
          <span className="highlight">Web, Apps & Marketing</span>{' '}
          Solutions Across The Globe.
        </p>

        {/* Actions */}
        <div className="hero-actions">
          <a href="#connect" className="btn-primary hero-cta-btn">
            <CalendarCheck size={18} />
            Schedule Meeting
            <ArrowRight size={16} />
          </a>
          <a href="#services" className="btn-secondary">
            Our Services
          </a>
          <a href="#portfolio" className="hero-play-btn">
            <div className="play-icon">
              <Play size={16} fill="white" />
            </div>
            <span>View Our Work</span>
          </a>
        </div>

        {/* Stats Row */}
        <div className="hero-stats">
          {[
            { num: '200+', label: 'Projects Delivered' },
            { num: '50+', label: 'Happy Clients' },
            { num: '8+', label: 'Years Experience' },
            { num: '15+', label: 'Team Experts' },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <span className="hero-stat-num">{s.num}</span>
              <span className="hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Tech Marquee */}
        <div className="hero-marquee-wrap">
          <span className="marquee-label">WE ARE GREAT AT</span>
          <div className="hero-marquee">
            <div className="marquee-track">
              {[...techIcons, ...techIcons].map((t, i) => (
                <span key={i} className="marquee-item">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="hero-floating">
        <div className="float-card float-card-1">
          <div className="float-avatar-group">
            {[1,2,3].map(i => (
              <div key={i} className="float-avatar" style={{ background: `hsl(${i * 40 + 340}, 80%, 55%)` }}>
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <div>
            <p className="float-title">Project Launched 🚀</p>
            <p className="float-sub">Just now · 3 team members</p>
          </div>
        </div>

        <div className="float-card float-card-2">
          <div className="float-icon-wrap">
            <Star size={18} fill="#F5C518" color="#F5C518" />
          </div>
          <div>
            <p className="float-title">5.0 Client Rating</p>
            <p className="float-sub">Based on 50+ reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
