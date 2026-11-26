import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  BookOpen,
} from 'lucide-react';
import { usePlayer, formatTime } from '../context/PlayerContext';

export default function AudioPlayer({ onOpenEpisode }) {
  const {
    currentEpisode,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    volume,
    isMuted,
    playerMinimized,
    setPlayerMinimized,
    setVolume,
    setIsMuted,
    togglePlayCurrent,
    seekTo,
    skipBy,
    cyclePlaybackRate,
    stepEpisode,
  } = usePlayer();

  if (playerMinimized) {
    return (
      <button
        type="button"
        className="player-minimized-pill"
        onClick={() => setPlayerMinimized(false)}
        aria-label="Expand audio player"
      >
        {isPlaying ? (
          <div className="eq-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        ) : (
          <Play size={14} fill="currentColor" color="#d46a38" />
        )}
        <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
          Ep. {currentEpisode.number} · {currentEpisode.guest}
        </span>
        <ChevronUp size={15} color="#b6ada0" />
      </button>
    );
  }

  const effectiveDuration = duration || 36;

  return (
    <aside className="sticky-player" aria-label="Persistent Podcast Player">
      <div className="sticky-player-inner">
        {/* Track Info */}
        <div className="player-track-info">
          <img
            src={currentEpisode.coverUrl}
            alt={currentEpisode.title}
            className="player-thumb"
          />
          <div className="player-meta">
            <div className="player-ep-label">
              <span>EP. {currentEpisode.number}</span>
              <span>· {currentEpisode.topic}</span>
              {isPlaying && (
                <span className="eq-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              )}
            </div>
            <div className="player-ep-title">{currentEpisode.title}</div>
            <div className="player-ep-guest">{currentEpisode.guest}</div>
          </div>
        </div>

        {/* Playback Controls + Scrub Bar */}
        <div className="player-center">
          <div className="player-controls-row">
            <button
              type="button"
              className="icon-ctrl-btn"
              onClick={() => stepEpisode(-1)}
              title="Previous episode"
              aria-label="Previous episode"
            >
              <SkipBack size={16} />
            </button>

            <button
              type="button"
              className="icon-ctrl-btn"
              onClick={() => skipBy(-15)}
              title="Rewind 15 seconds"
              aria-label="Rewind 15 seconds"
            >
              <RotateCcw size={15} />
              <span>15</span>
            </button>

            <button
              type="button"
              className="player-main-play"
              onClick={togglePlayCurrent}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
            </button>

            <button
              type="button"
              className="icon-ctrl-btn"
              onClick={() => skipBy(15)}
              title="Forward 15 seconds"
              aria-label="Forward 15 seconds"
            >
              <span>15</span>
              <RotateCw size={15} />
            </button>

            <button
              type="button"
              className="icon-ctrl-btn"
              onClick={() => stepEpisode(1)}
              title="Next episode"
              aria-label="Next episode"
            >
              <SkipForward size={16} />
            </button>
          </div>

          <div className="player-progress-row">
            <span className="time-code">{formatTime(currentTime)}</span>
            <input
              type="range"
              className="scrub-slider"
              min={0}
              max={effectiveDuration}
              step={0.1}
              value={Math.min(currentTime, effectiveDuration)}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Seek audio position"
            />
            <span className="time-code" style={{ textAlign: 'right' }}>
              {formatTime(effectiveDuration)}
            </span>
          </div>
        </div>

        {/* Speed, Volume & Notes */}
        <div className="player-right">
          <button
            type="button"
            className="speed-pill"
            onClick={cyclePlaybackRate}
            title="Change playback speed"
          >
            {playbackRate}×
          </button>

          <button
            type="button"
            className="icon-ctrl-btn"
            onClick={() => setIsMuted(!isMuted)}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <input
            type="range"
            className="volume-slider"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const nextVol = Number(e.target.value);
              setVolume(nextVol);
              if (nextVol > 0 && isMuted) setIsMuted(false);
            }}
            aria-label="Volume"
          />

          <button
            type="button"
            className="icon-ctrl-btn"
            onClick={() => onOpenEpisode(currentEpisode)}
            title="Open show notes"
            aria-label="Open show notes"
          >
            <BookOpen size={16} />
          </button>

          <button
            type="button"
            className="icon-ctrl-btn"
            onClick={() => setPlayerMinimized(true)}
            title="Minimize player"
            aria-label="Minimize player"
          >
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
