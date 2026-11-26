import { useState } from 'react';
import { Play, Pause, ArrowRight, Check, Rss, ExternalLink, Headphones } from 'lucide-react';
import { SHOW_INFO, EPISODES } from '../data/podcastData';
import { usePlayer } from '../context/PlayerContext';

export default function Hero({ onOpenEpisode }) {
  const latest = EPISODES[0];
  const { currentEpisode, isPlaying, togglePlayEpisode } = usePlayer();
  const [rssCopied, setRssCopied] = useState(false);

  const isLatestActive = currentEpisode.id === latest.id;
  const isLatestPlaying = isLatestActive && isPlaying;

  const handleCopyRss = async () => {
    const rssUrl = `${window.location.origin}/rss.xml`;
    try {
      await navigator.clipboard.writeText(rssUrl);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
    setRssCopied(true);
    setTimeout(() => setRssCopied(false), 2600);
  };

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow hero-eyebrow">
            <Headphones size={14} />
            <span>{SHOW_INFO.season} · Hosted by {SHOW_INFO.host.name}</span>
          </div>

          <h1 className="hero-title">
            Quiet conversations on <em>craft</em>, culture &amp; curious minds.
          </h1>

          <p className="hero-desc">{SHOW_INFO.tagline}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => togglePlayEpisode(latest)}
            >
              {isLatestPlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}
              <span>{isLatestPlaying ? 'Pause Latest Episode' : `Play Ep. ${latest.number}`}</span>
            </button>

            <a href="#episodes" className="btn btn-outline-light">
              <span>Explore Archive ({EPISODES.length})</span>
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="platform-strip">
            <div className="platform-label">Subscribe &amp; Listen Everywhere</div>
            <div className="platform-buttons">
              {SHOW_INFO.platforms
                .filter((p) => p.id !== 'rss')
                .map((platform) => (
                  <a
                    key={platform.id}
                    href={platform.href}
                    target="_blank"
                    rel="noreferrer"
                    className="platform-chip"
                    aria-label={platform.label}
                  >
                    <span>{platform.name}</span>
                    <ExternalLink size={12} opacity={0.7} />
                  </a>
                ))}

              <a href="/rss.xml" className="platform-chip" target="_blank" rel="noreferrer">
                <Rss size={13} />
                <span>RSS XML</span>
              </a>

              <button type="button" className="platform-chip" onClick={handleCopyRss}>
                {rssCopied ? <Check size={13} color="#5c7a67" /> : <Rss size={13} />}
                <span>{rssCopied ? 'RSS Link Copied' : 'Copy RSS Feed'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="hero-artwork-wrap">
          <div className="cover-frame">
            <img src="/images/show-cover.jpg" alt="After Hours Studio microphone and acoustic wood panels" />
            <div className="cover-overlay-badge">
              <span className="studio-badge">STUDIO B · ANALOG TAPE</span>
              <span className="studio-badge">EP. 042 LIVE</span>
            </div>
          </div>

          <div className="latest-float-card">
            <div className="latest-meta">
              <span>LATEST · EP. {latest.number}</span>
              <span>
                {latest.date} · {latest.duration}
              </span>
            </div>
            <h2 className="latest-title">{latest.title}</h2>
            <p className="latest-guest">
              with <strong>{latest.guest}</strong> — {latest.guestRole}
            </p>
            <div className="latest-actions">
              <button
                type="button"
                className="play-pill-sm"
                onClick={() => togglePlayEpisode(latest)}
              >
                {isLatestPlaying ? (
                  <>
                    <div className="eq-bars" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span>Playing Now</span>
                  </>
                ) : (
                  <>
                    <Play size={14} fill="currentColor" />
                    <span>Listen Now</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="text-link-btn"
                onClick={() => onOpenEpisode(latest)}
              >
                <span>Show Notes &amp; Chapters</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
