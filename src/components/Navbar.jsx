import { Play, Pause } from 'lucide-react';
import { SHOW_INFO } from '../data/podcastData';
import { usePlayer } from '../context/PlayerContext';

export default function Navbar() {
  const { currentEpisode, isPlaying, togglePlayCurrent } = usePlayer();

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <div className="brand-mark">
            <img src="/images/show-cover.jpg" alt={`${SHOW_INFO.title} cover mark`} />
          </div>
          <div className="brand-text">
            <span className="brand-name">{SHOW_INFO.title}</span>
            <span className="brand-sub">{SHOW_INFO.season}</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#episodes">Episodes</a>
          <a href="#about">Host &amp; Studio</a>
          <a href="#guests">Guests</a>
          <a href="#connect">Newsletter &amp; Pitch</a>
        </nav>

        <div className="nav-actions">
          <div className="on-air-pill" aria-live="polite">
            <span className="on-air-dot" />
            <span>{isPlaying ? `PLAYING EP. ${currentEpisode.number}` : 'STUDIO READY'}</span>
          </div>
          <button
            type="button"
            className="play-pill-sm"
            onClick={togglePlayCurrent}
            aria-label={isPlaying ? 'Pause current episode' : 'Play latest episode'}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
            <span>{isPlaying ? 'Pause' : 'Listen'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
