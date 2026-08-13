import './TrustBar.css';

const clients = [
  'TechCorp', 'StartupXYZ', 'InnovateCo', 'DigitalHub', 'CloudBase',
  'MediaPro', 'FinanceSync', 'HealthTech', 'EduPlatform', 'RetailNext',
];

export default function TrustBar() {
  return (
    <div className="trustbar">
      <div className="container">
        <p className="trustbar-label">Trusted by leading companies worldwide</p>
      </div>
      <div className="trustbar-marquee">
        <div className="trustbar-track">
          {[...clients, ...clients].map((name, i) => (
            <div key={i} className="trustbar-item">
              <span className="trustbar-dot" />
              <span className="trustbar-name">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
