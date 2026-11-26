import { Mic, ArrowUpRight } from 'lucide-react';
import { SHOW_INFO, EPISODES } from '../data/podcastData';

export default function HostSection({ onSelectGuestEpisode }) {
  const featuredGuests = EPISODES.slice(0, 5);

  return (
    <section id="about" className="host-section">
      <div className="container">
        <div className="host-grid">
          <div className="host-portrait-card">
            <img
              src="/images/host-portrait.jpg"
              alt={`${SHOW_INFO.host.name} in the recording studio`}
            />
            <div className="host-caption">
              {SHOW_INFO.host.name.toUpperCase()} · {SHOW_INFO.host.location.toUpperCase()}
            </div>
          </div>

          <div className="host-content">
            <div className="eyebrow" style={{ color: 'var(--accent-brass)' }}>
              <span>Behind the Console · Meet the Host</span>
            </div>

            <h2>
              Built for unhurried listening, recorded like an intimate late-night radio hour.
            </h2>

            {SHOW_INFO.host.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="studio-gear-box">
              <Mic size={20} />
              <div>
                <strong>Studio B Signal Chain</strong>
                <span>{SHOW_INFO.host.gearNote}</span>
              </div>
            </div>
          </div>
        </div>

        <div id="guests" className="studio-spread">
          <div className="studio-photo-panel">
            <img
              src="/images/studio-session.jpg"
              alt="Two speakers recording a conversation across a walnut studio desk"
            />
          </div>

          <div className="guest-roster-panel">
            <div>
              <div className="eyebrow" style={{ color: 'var(--accent-brass)' }}>
                Voices Around the Table
              </div>
              <h3>Recent Studio Guests</h3>
              <p className="guest-roster-lead">
                Architects, toolmakers, editors, and composers who stepped into the room. Click any guest to jump straight to their episode.
              </p>

              <div className="guest-list">
                {featuredGuests.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    className="guest-row"
                    onClick={() => onSelectGuestEpisode(ep)}
                  >
                    <div>
                      <div className="guest-row-name">{ep.guest}</div>
                      <div className="guest-row-role">{ep.guestRole}</div>
                    </div>
                    <span className="guest-row-ep">
                      EP. {ep.number} <ArrowUpRight size={13} style={{ verticalAlign: 'middle' }} />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.4rem', fontSize: '0.84rem', color: 'var(--ink-light-subtle)' }}>
              Know someone doing quiet, remarkable work?{' '}
              <a href="#connect" style={{ color: 'var(--accent-brass)', textDecoration: 'underline' }}>
                Nominate a future guest below.
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
