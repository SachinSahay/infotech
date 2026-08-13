import { MessageSquare, FileText, Rocket, BarChart3 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Process.css';

const steps = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Discovery & Strategy',
    desc: 'We begin by deeply understanding your business goals, target audience, and competitive landscape to craft a winning strategy.',
    color: '#E51A4B',
  },
  {
    num: '02',
    icon: FileText,
    title: 'Design & Prototype',
    desc: 'Our designers create stunning wireframes and interactive prototypes that bring your vision to life before development begins.',
    color: '#00D4FF',
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Build & Launch',
    desc: 'Our expert developers build scalable, high-performance solutions using the latest technologies and best practices.',
    color: '#A855F7',
  },
  {
    num: '04',
    icon: BarChart3,
    title: 'Grow & Optimize',
    desc: 'Post-launch, we monitor performance, gather insights, and continuously optimize for maximum business impact.',
    color: '#10B981',
  },
];

export default function Process() {
  const headerRef = useScrollReveal({ threshold: 0.1 });
  const stepsRef  = useScrollReveal({ threshold: 0.05, childSelector: '.process-step', staggerMs: 130 });

  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="process-header reveal-up" ref={headerRef}>
          <div className="section-label">How We Work</div>
          <h2 className="section-title">
            Our Proven <span>4-Step Process</span>
          </h2>
          <p className="section-desc">
            A streamlined approach that takes your idea from concept to reality, on time and within budget.
          </p>
        </div>

        <div className="process-steps" ref={stepsRef}>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="process-step reveal-up" style={{ '--step-color': step.color }}>
                {i < steps.length - 1 && (
                  <div className="process-connector" />
                )}
                <div className="step-num">{step.num}</div>
                <div className="step-icon-wrap icon-hover-spin" style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}>
                  <Icon size={24} color={step.color} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
