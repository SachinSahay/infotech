import { Rocket, ArrowRight, Zap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CTA.css';

export default function CTA() {
  const ref = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section cta-section" id="connect">
      <div className="container">
        <div className="cta-card reveal-scale" ref={ref}>
          {/* Background elements */}
          <div className="cta-orb cta-orb-1" />
          <div className="cta-orb cta-orb-2" />
          <div className="cta-grid" />

          <div className="cta-content">
            <div className="cta-badge float-anim">
              <Zap size={14} />
              Let's Build Something Great
            </div>
            <h2 className="cta-title">
              Ready to Launch Your<br />
              <span className="gradient-text-anim">Next Big Idea?</span>
            </h2>
            <p className="cta-desc">
              Join 50+ businesses that have transformed their digital presence with us.
              Let's discuss your project today — no strings attached.
            </p>
            <div className="cta-actions">
              <a href="mailto:hello@tcongsinfotech.com" className="btn-primary cta-btn-main pulse-btn">
                <Rocket size={18} />
                Start Your Project
                <ArrowRight size={16} />
              </a>
              <a href="tel:+91XXXXXXXXXX" className="cta-link">
                Or call us directly →
              </a>
            </div>
            <div className="cta-trust">
              <div className="cta-avatars">
                {['#E51A4B', '#00D4FF', '#A855F7', '#10B981'].map((c, i) => (
                  <div key={i} className="cta-avatar" style={{ background: c, '--delay': `${i * 0.12}s` }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="cta-trust-text">50+ happy clients trust us</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
