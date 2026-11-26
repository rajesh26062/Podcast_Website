import { SHOW_INFO } from '../data/podcastData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ maxWidth: '34ch' }}>
            <div className="brand" style={{ marginBottom: '0.85rem' }}>
              <div className="brand-mark">
                <img src="/images/show-cover.jpg" alt={SHOW_INFO.title} />
              </div>
              <div className="brand-text">
                <span className="brand-name" style={{ color: 'var(--ink-light)' }}>
                  {SHOW_INFO.title}
                </span>
                <span className="brand-sub">{SHOW_INFO.host.location}</span>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', margin: 0 }}>
              Independent weekly long-form conversations produced in warm analog fidelity.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li>
                  <a href="#episodes">All Episodes</a>
                </li>
                <li>
                  <a href="#about">About the Host</a>
                </li>
                <li>
                  <a href="#guests">Featured Guests</a>
                </li>
                <li>
                  <a href="#connect">Newsletter &amp; Pitch</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Listen On</h4>
              <ul>
                {SHOW_INFO.platforms.map((p) => (
                  <li key={p.id}>
                    <a href={p.href} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {SHOW_INFO.title}. All rights reserved.</span>
          <span className="mono">STUDIO B · MASTERED AT 24-BIT / 96KHZ</span>
        </div>
      </div>
    </footer>
  );
}
