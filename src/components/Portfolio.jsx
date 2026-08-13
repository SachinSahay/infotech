import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Portfolio.css';

const categories = ['All', 'Web Dev', 'Mobile App', 'UI/UX', 'E-Commerce'];

const projects = [
  {
    title: 'FinanceSync Dashboard',
    category: 'Web Dev',
    tags: ['React', 'Node.js', 'MongoDB'],
    desc: 'Real-time financial analytics platform with AI insights',
    gradient: 'linear-gradient(135deg, #E51A4B 0%, #7C3AED 100%)',
    size: 'large',
  },
  {
    title: 'HealthTrack Mobile',
    category: 'Mobile App',
    tags: ['Flutter', 'Firebase'],
    desc: 'AI-powered personal health monitoring app',
    gradient: 'linear-gradient(135deg, #0891B2 0%, #10B981 100%)',
    size: 'small',
  },
  {
    title: 'RetailNext E-Store',
    category: 'E-Commerce',
    tags: ['Shopify', 'React'],
    desc: 'High-converting fashion e-commerce platform',
    gradient: 'linear-gradient(135deg, #F97316 0%, #EC4899 100%)',
    size: 'small',
  },
  {
    title: 'EduPlatform LMS',
    category: 'Web Dev',
    tags: ['Next.js', 'PostgreSQL'],
    desc: 'Complete learning management system',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)',
    size: 'small',
  },
  {
    title: 'TravelApp UI Redesign',
    category: 'UI/UX',
    tags: ['Figma', 'Prototyping'],
    desc: 'Complete UX overhaul with 40% conversion lift',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
    size: 'large',
  },
  {
    title: 'CryptoWallet App',
    category: 'Mobile App',
    tags: ['React Native', 'Web3'],
    desc: 'Secure multi-chain crypto portfolio manager',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
    size: 'small',
  },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const [animKey, setAnimKey] = useState(0);
  const headerRef = useScrollReveal({ threshold: 0.1 });
  const gridRef   = useScrollReveal({ threshold: 0.05, childSelector: '.portfolio-card', staggerMs: 100 });

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  const handleFilter = (cat) => {
    setActive(cat);
    setAnimKey((k) => k + 1); // re-trigger grid animation on filter change
  };

  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <div className="portfolio-header">
          <div className="reveal-up" ref={headerRef}>
            <div className="section-label">Our Work</div>
            <h2 className="section-title">
              Featured <span>Projects</span>
            </h2>
          </div>
          <div className="portfolio-filters reveal-fade" style={{ opacity: 0, animation: 'fadeIn 0.6s 0.3s forwards' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${active === cat ? 'active' : ''}`}
                onClick={() => handleFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid" key={animKey} ref={gridRef}>
          {filtered.map((project) => (
            <div
              key={project.title}
              className={`portfolio-card ${project.size} reveal-up`}
              style={{ '--proj-gradient': project.gradient }}
            >
              <div className="portfolio-img" style={{ background: project.gradient }}>
                <div className="portfolio-overlay">
                  <div className="portfolio-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="portfolio-tag">{tag}</span>
                    ))}
                  </div>
                  <a href="#" className="portfolio-link">View Project →</a>
                </div>
                <div className="portfolio-mockup">
                  <div className="mockup-screen">
                    <div className="mockup-bar" />
                    <div className="mockup-content">
                      {[...Array(4)].map((_, j) => (
                        <div key={j} className="mockup-line shimmer-bg" style={{ width: `${60 + j * 10}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-info">
                <span className="portfolio-cat">{project.category}</span>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-cta reveal-up" style={{ opacity: 0, animation: 'fadeUp 0.7s 0.5s forwards' }}>
          <a href="#connect" className="btn-secondary">
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  );
}
