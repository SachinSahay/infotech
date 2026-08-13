import { useEffect, useRef, useState } from 'react';
import './Stats.css';

const stats = [
  { num: 200, suffix: '+', label: 'Projects Delivered', desc: 'Across 20+ countries' },
  { num: 50, suffix: '+', label: 'Happy Clients', desc: 'With 5★ satisfaction' },
  { num: 8, suffix: '+', label: 'Years Experience', desc: 'In digital innovation' },
  { num: 15, suffix: '+', label: 'Expert Team', desc: 'Passionate professionals' },
  { num: 98, suffix: '%', label: 'Client Retention', desc: 'Long-term partnerships' },
  { num: 40, suffix: '+', label: 'Awards Won', desc: 'Industry recognition' },
];

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCard({ num, suffix, label, desc, index, animate }) {
  const count = useCounter(num, 2000, animate);

  return (
    <div className="stat-card glass-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="stat-number">
        {count}{suffix}
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-desc">{desc}</div>
    </div>
  );
}

export default function Stats() {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section stats-section" ref={ref} id="stats">
      <div className="stats-bg" />
      <div className="container">
        <div className="stats-top">
          <div className="section-label">Our Impact</div>
          <h2 className="section-title">
            Numbers That <span>Speak Volumes</span>
          </h2>
          <p className="section-desc">
            Every metric reflects our commitment to delivering exceptional results.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} index={i} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  );
}
