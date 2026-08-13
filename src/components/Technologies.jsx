import { useScrollReveal } from '../hooks/useScrollReveal';
import './Technologies.css';

const techGroups = [
  {
    label: 'Frontend',
    color: '#61DAFB',
    items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind'],
  },
  {
    label: 'Backend',
    color: '#68A063',
    items: ['Node.js', 'Python', 'PHP', 'Laravel', 'Django', 'GraphQL'],
  },
  {
    label: 'Mobile',
    color: '#54C5F8',
    items: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Ionic'],
  },
  {
    label: 'Cloud & DevOps',
    color: '#FF9900',
    items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    label: 'Database',
    color: '#336791',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase'],
  },
  {
    label: 'Design',
    color: '#A259FF',
    items: ['Figma', 'Adobe XD', 'Sketch', 'Webflow', 'Framer'],
  },
];

export default function Technologies() {
  const headerRef = useScrollReveal({ threshold: 0.1 });
  const gridRef   = useScrollReveal({ threshold: 0.05, childSelector: '.tech-group', staggerMs: 100 });

  return (
    <section className="section tech-section" id="technologies">
      <div className="container">
        <div className="tech-header reveal-up" ref={headerRef}>
          <div className="section-label">Tech Stack</div>
          <h2 className="section-title">
            Technologies We <span>Master</span>
          </h2>
          <p className="section-desc">
            We stay ahead of the curve by working with the latest and most powerful technologies in the industry.
          </p>
        </div>

        <div className="tech-groups" ref={gridRef}>
          {techGroups.map((group, i) => (
            <div key={i} className="tech-group glass-card card-hover-lift reveal-scale" style={{ '--group-color': group.color }}>
              <div className="tech-group-label" style={{ color: group.color }}>
                <span className="tech-group-dot" style={{ background: group.color }} />
                {group.label}
              </div>
              <div className="tech-items">
                {group.items.map((tech, j) => (
                  <span key={j} className="tech-item">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
