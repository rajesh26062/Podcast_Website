import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { EPISODES } from '../data/podcastData';

const PlayerContext = createContext(null);

export const PLAYBACK_RATES = [1, 1.25, 1.5, 2];

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [currentEpisode, setCurrentEpisode] = useState(EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [playerMinimized, setPlayerMinimized] = useState(false);

  useEffect(() => {
    const audio = new Audio(EPISODES[0].audioUrl);
    audio.preload = 'metadata';
    audio.volume = 0.85;
    audioRef.current = audio;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleEnded = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const loadEpisode = async (episode, startSeconds = 0, autoPlay = true) => {
    const audio = audioRef.current;
    if (!audio) return;

    setPlayerMinimized(false);

    if (currentEpisode.id === episode.id) {
      if (startSeconds > 0) {
        audio.currentTime = Math.min(startSeconds, audio.duration || startSeconds);
      }
      if (autoPlay) {
        try {
          await audio.play();
        } catch {
          setIsPlaying(false);
        }
      } else {
        audio.pause();
      }
      return;
    }

    setCurrentEpisode(episode);
    setCurrentTime(startSeconds);
    audio.src = episode.audioUrl;
    audio.playbackRate = playbackRate;
    audio.volume = isMuted ? 0 : volume;

    const onReady = async () => {
      audio.removeEventListener('loadedmetadata', onReady);
      setDuration(audio.duration || 0);
      if (startSeconds > 0) {
        audio.currentTime = Math.min(startSeconds, audio.duration || startSeconds);
      }
      if (autoPlay) {
        try {
          await audio.play();
        } catch {
          setIsPlaying(false);
        }
      }
    };

    audio.addEventListener('loadedmetadata', onReady);
    audio.load();
  };

  const togglePlayEpisode = async (episode) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentEpisode.id === episode.id) {
      if (isPlaying) {
        audio.pause();
      } else {
        setPlayerMinimized(false);
        try {
          await audio.play();
        } catch {
          setIsPlaying(false);
        }
      }
    } else {
      await loadEpisode(episode, 0, true);
    }
  };

  const togglePlayCurrent = async () => {
    await togglePlayEpisode(currentEpisode);
  };

  const seekTo = (seconds) => {
    const audio = audioRef.current;
    if (!audio) return;
    const maxTime = audio.duration || duration || 36;
    const clamped = Math.max(0, Math.min(seconds, maxTime));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const skipBy = (deltaSeconds) => {
    const audio = audioRef.current;
    if (!audio) return;
    seekTo((audio.currentTime || 0) + deltaSeconds);
  };

  const cyclePlaybackRate = () => {
    const nextIdx = (PLAYBACK_RATES.indexOf(playbackRate) + 1) % PLAYBACK_RATES.length;
    setPlaybackRate(PLAYBACK_RATES[nextIdx]);
  };

  const stepEpisode = (direction) => {
    const idx = EPISODES.findIndex((ep) => ep.id === currentEpisode.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + EPISODES.length) % EPISODES.length;
    loadEpisode(EPISODES[nextIdx], 0, true);
  };

  return (
    <PlayerContext.Provider
      value={{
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
        loadEpisode,
        togglePlayEpisode,
        togglePlayCurrent,
        seekTo,
        skipBy,
        cyclePlaybackRate,
        stepEpisode,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
