import { Globe, Smartphone, Palette, TrendingUp, Search, Cloud, ShoppingCart, Bot } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'Custom websites & web apps built with cutting-edge technologies. From landing pages to full-scale enterprise platforms.',
    tags: ['React', 'Next.js', 'Node.js'],
    color: '#E51A4B',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    desc: 'Native and cross-platform mobile apps for iOS & Android that deliver seamless user experiences.',
    tags: ['Flutter', 'React Native', 'Swift'],
    color: '#00D4FF',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'User-centered design that converts visitors into customers. Beautiful interfaces backed by UX research.',
    tags: ['Figma', 'Prototyping', 'Research'],
    color: '#A855F7',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'Data-driven marketing strategies that grow your brand, attract leads, and deliver measurable ROI.',
    tags: ['PPC', 'Social Media', 'Analytics'],
    color: '#F5C518',
  },
  {
    icon: Search,
    title: 'SEO Services',
    desc: 'Dominate search rankings with technical SEO, content strategy, and link building that drives organic traffic.',
    tags: ['On-page SEO', 'Technical', 'Local SEO'],
    color: '#10B981',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    desc: 'Scalable cloud infrastructure, DevOps automation, and managed services for modern digital businesses.',
    tags: ['AWS', 'Azure', 'DevOps'],
    color: '#F97316',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    desc: 'End-to-end e-commerce solutions with seamless checkout, inventory management, and payment integration.',
    tags: ['Shopify', 'WooCommerce', 'Custom'],
    color: '#EC4899',
  },
  {
    icon: Bot,
    title: 'AI Integration',
    desc: 'Harness the power of AI with custom chatbots, automation workflows, and intelligent data processing.',
    tags: ['GPT', 'ML', 'Automation'],
    color: '#8B5CF6',
  },
];

export default function Services() {
  const headerRef = useScrollReveal({ threshold: 0.1 });
  const gridRef = useScrollReveal({ threshold: 0.05, childSelector: '.service-card', staggerMs: 90 });

  return (
    <section className="section services-section" id="services">
      <div className="services-orb orb" />
      <div className="container">
        <div className="services-header reveal-up" ref={headerRef}>
          <div>
            <div className="section-label">What We Offer</div>
            <h2 className="section-title">
              Services That <span>Drive Growth</span>
            </h2>
          </div>
          <p className="section-desc">
            From ideation to launch, we deliver end-to-end digital solutions
            tailored for your business goals.
          </p>
        </div>

        <div className="services-grid" ref={gridRef}>
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div key={i} className="service-card glass-card card-hover-lift reveal-up" style={{ '--card-color': service.color }}>
                <div className="service-icon-wrap icon-hover-spin" style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}>
                  <Icon size={22} color={service.color} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="service-tag">{tag}</span>
                  ))}
                </div>
                <div className="service-arrow">
                  <span>Learn more →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
