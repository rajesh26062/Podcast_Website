import { useEffect, useState } from 'react';
import { X, Play, Pause, Check, Share2 } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';

export default function EpisodeModal({ episode, onClose }) {
  const { currentEpisode, isPlaying, togglePlayEpisode, loadEpisode } = usePlayer();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!episode) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [episode, onClose]);

  if (!episode) return null;

  const isCurrent = currentEpisode.id === episode.id;
  const isThisPlaying = isCurrent && isPlaying;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/#${episode.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Ignore clipboard failure
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-ep-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close episode details"
        >
          <X size={18} />
        </button>

        <div className="eyebrow" style={{ color: 'var(--accent-terracotta)', marginBottom: '0.55rem' }}>
          EP. {episode.number} · {episode.topic} · {episode.date} · {episode.duration}
        </div>

        <h2
          id="modal-ep-title"
          className="serif"
          style={{ fontSize: '2rem', lineHeight: 1.15, margin: '0 0 0.45rem' }}
        >
          {episode.title}
        </h2>

        <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-dark-muted)', fontWeight: 500 }}>
          Featuring <strong style={{ color: 'var(--ink-dark)' }}>{episode.guest}</strong> —{' '}
          {episode.guestRole}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => togglePlayEpisode(episode)}
          >
            {isThisPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
            <span>{isThisPlaying ? 'Pause Episode' : 'Play Episode'}</span>
          </button>

          <button type="button" className="btn btn-outline-dark" onClick={handleShare}>
            {copied ? <Check size={15} /> : <Share2 size={15} />}
            <span>{copied ? 'Link Copied' : 'Share Episode'}</span>
          </button>
        </div>

        <blockquote className="modal-quote">“{episode.quote}”</blockquote>

        <h3 className="serif" style={{ fontSize: '1.25rem', margin: '1.5rem 0 0.65rem' }}>
          Episode Notes
        </h3>
        {episode.showNotes.map((paragraph, idx) => (
          <p key={idx} style={{ color: 'var(--ink-dark-muted)', margin: '0 0 0.85rem' }}>
            {paragraph}
          </p>
        ))}

        <h3 className="serif" style={{ fontSize: '1.25rem', margin: '1.5rem 0 0.65rem' }}>
          Key Takeaways
        </h3>
        <ul style={{ margin: '0 0 1.5rem', paddingLeft: '1.2rem', color: 'var(--ink-dark-muted)' }}>
          {episode.takeaways.map((item, idx) => (
            <li key={idx} style={{ marginBottom: '0.4rem' }}>
              {item}
            </li>
          ))}
        </ul>

        <h3 className="serif" style={{ fontSize: '1.25rem', margin: '1.5rem 0 0.4rem' }}>
          Interactive Chapters
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--ink-dark-subtle)', margin: '0 0 0.65rem' }}>
          Select any chapter marker to jump directly to that section in the audio player.
        </p>

        <div className="chapter-list">
          {episode.chapters.map((chapter) => (
            <button
              key={chapter.time}
              type="button"
              className="chapter-item"
              onClick={() => loadEpisode(episode, chapter.seconds, true)}
            >
              <span style={{ fontWeight: 500 }}>{chapter.title}</span>
              <span className="chapter-time">{chapter.time}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
