import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CEO, TechStartup India',
    stars: 5,
    text: "Tcongs Infotech transformed our entire digital presence. The web app they built increased our conversion rate by 180%. Their team is incredibly professional and delivers beyond expectations. Highly recommended!",
    initials: 'RS',
    color: '#E51A4B',
  },
  {
    name: 'Sarah Johnson',
    role: 'Product Director, FinanceSync',
    stars: 5,
    text: "The mobile app they built for us has garnered over 50,000 downloads in just 3 months. The UI/UX is intuitive, the performance is flawless, and the team was responsive throughout. A true technology partner.",
    initials: 'SJ',
    color: '#00D4FF',
  },
  {
    name: 'Mohammed Al-Rashid',
    role: 'Founder, RetailNext Dubai',
    stars: 5,
    text: "Our e-commerce revenue tripled after Tcongs redesigned and optimized our platform. They understood our market deeply and delivered a solution that truly resonated with our customers.",
    initials: 'MR',
    color: '#A855F7',
  },
  {
    name: 'Priya Nair',
    role: 'Marketing Head, EduPlatform',
    stars: 5,
    text: "The SEO and digital marketing strategy from Tcongs brought a 4x increase in organic traffic within 6 months. Their data-driven approach and transparent reporting made all the difference.",
    initials: 'PN',
    color: '#10B981',
  },
  {
    name: 'James Williams',
    role: 'CTO, CloudBase Solutions',
    stars: 5,
    text: "Tcongs built a robust cloud infrastructure that scaled seamlessly from 100 to 100,000 users. Their DevOps expertise and proactive monitoring saved us from potential outages multiple times.",
    initials: 'JW',
    color: '#F97316',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState('next');
  const [animating, setAnimating] = useState(false);

  const sectionRef = useScrollReveal({ threshold: 0.1 });

  const go = (newIndex, dir) => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(newIndex);
      setAnimating(false);
    }, 320);
  };

  const prev = () => go(current === 0 ? testimonials.length - 1 : current - 1, 'prev');
  const next = () => go(current === testimonials.length - 1 ? 0 : current + 1, 'next');

  // Auto-advance
  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [current]);

  const t = testimonials[current];

  return (
    <section className="section testimonials-section reveal-up" id="testimonials" ref={sectionRef}>
      <div className="testi-bg" />
      <div className="container">
        <div className="testi-header">
          <div className="section-label">Client Love</div>
          <h2 className="section-title">
            What Our Clients <span>Say About Us</span>
          </h2>
        </div>

        <div className="testi-layout">
          {/* Main card */}
          <div className={`testi-main-card glass-card testi-slide testi-slide-${direction} ${animating ? 'testi-exit' : 'testi-enter'}`}>
            <Quote size={40} className="testi-quote-icon" />
            <div className="testi-stars">
              {[...Array(t.stars)].map((_, i) => (
                <Star key={i} size={16} fill="#F5C518" color="#F5C518" className="float-anim" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
            <p className="testi-text">"{t.text}"</p>
            <div className="testi-author">
              <div
                className="testi-avatar"
                style={{ background: `${t.color}25`, border: `2px solid ${t.color}50`, color: t.color }}
              >
                {t.initials}
              </div>
              <div>
                <p className="testi-name">{t.name}</p>
                <p className="testi-role">{t.role}</p>
              </div>
            </div>
            <div className="testi-controls">
              <button className="testi-btn" onClick={prev} aria-label="Previous">
                <ChevronLeft size={18} />
              </button>
              <div className="testi-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`testi-dot ${i === current ? 'active' : ''}`}
                    onClick={() => go(i, i > current ? 'next' : 'prev')}
                    aria-label={`Go to ${i + 1}`}
                  />
                ))}
              </div>
              <button className="testi-btn" onClick={next} aria-label="Next">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Side list */}
          <div className="testi-sidebar">
            {testimonials.map((item, i) => (
              <button
                key={i}
                className={`testi-mini ${i === current ? 'active' : ''}`}
                onClick={() => go(i, i > current ? 'next' : 'prev')}
              >
                <div
                  className="testi-mini-avatar"
                  style={{ background: `${item.color}20`, color: item.color }}
                >
                  {item.initials}
                </div>
                <div className="testi-mini-info">
                  <p className="testi-mini-name">{item.name}</p>
                  <p className="testi-mini-role">{item.role}</p>
                </div>
                <div className="testi-mini-stars">
                  {[...Array(item.stars)].map((_, j) => (
                    <Star key={j} size={10} fill="#F5C518" color="#F5C518" />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
