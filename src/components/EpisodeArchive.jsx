import { useMemo, useState } from 'react';
import { Search, Play, Pause, BookOpen, Clock } from 'lucide-react';
import { EPISODES, TOPICS } from '../data/podcastData';
import { usePlayer } from '../context/PlayerContext';

export default function EpisodeArchive({
  selectedTopic,
  onSelectTopic,
  searchQuery,
  onSearchChange,
  onOpenEpisode,
}) {
  const [sortOrder, setSortOrder] = useState('newest');
  const { currentEpisode, isPlaying, togglePlayEpisode } = usePlayer();

  const filteredEpisodes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = EPISODES.filter((ep) => {
      const matchesTopic = selectedTopic === 'All Episodes' || ep.topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!query) return true;
      return (
        ep.title.toLowerCase().includes(query) ||
        ep.guest.toLowerCase().includes(query) ||
        ep.guestRole.toLowerCase().includes(query) ||
        ep.summary.toLowerCase().includes(query) ||
        ep.topic.toLowerCase().includes(query) ||
        ep.number.includes(query)
      );
    });

    if (sortOrder === 'oldest') {
      return [...list].reverse();
    }
    if (sortOrder === 'shortest') {
      return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    return list;
  }, [selectedTopic, searchQuery, sortOrder]);

  return (
    <section id="episodes" className="archive-section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <div className="eyebrow section-eyebrow-dark">The Tape Vault · Complete Catalog</div>
            <h2 className="section-title-dark">Episode Archive</h2>
          </div>
          <p className="section-sub-dark">
            Search conversations by guest, craft, or theme. Click any episode to stream immediately in the studio player or inspect full chapter notes.
          </p>
        </div>

        <div className="archive-controls">
          <div className="search-sort-row">
            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                className="search-input"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search episodes, guests, topics, or episode number..."
                aria-label="Search podcast episodes"
              />
            </div>

            <select
              className="sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sort episodes"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="shortest">Shortest Runtime</option>
            </select>
          </div>

          <div className="topic-pills" role="tablist" aria-label="Filter episodes by topic">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={selectedTopic === topic}
                className={`topic-pill ${selectedTopic === topic ? 'active' : ''}`}
                onClick={() => onSelectTopic(topic)}
              >
                {topic}
              </button>
            ))}

            <span className="archive-count">
              Showing {filteredEpisodes.length} of {EPISODES.length} episodes
            </span>
          </div>
        </div>

        <div className="episodes-grid">
          {filteredEpisodes.length === 0 ? (
            <div className="empty-archive">
              <p className="serif" style={{ fontSize: '1.35rem', margin: '0 0 0.6rem' }}>
                No episodes match “{searchQuery}”
              </p>
              <p style={{ color: 'var(--ink-dark-muted)', margin: '0 0 1.2rem' }}>
                Try clearing the search term or switching back to All Episodes.
              </p>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => {
                  onSearchChange('');
                  onSelectTopic('All Episodes');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredEpisodes.map((ep) => {
              const isCurrent = currentEpisode.id === ep.id;
              const isThisPlaying = isCurrent && isPlaying;

              return (
                <article
                  key={ep.id}
                  className={`episode-card ${isCurrent ? 'is-active' : ''}`}
                >
                  <div>
                    <div className="ep-card-top">
                      <span className="ep-number-tag">
                        EP. {ep.number} · {ep.date}
                        {isThisPlaying && (
                          <span className="eq-bars" aria-label="Playing">
                            <span />
                            <span />
                            <span />
                          </span>
                        )}
                      </span>
                      <span className="ep-topic-badge">{ep.topic}</span>
                    </div>

                    <h3 className="ep-card-title">{ep.title}</h3>
                    <p className="ep-card-guest">
                      {ep.guest} <span>— {ep.guestRole}</span>
                    </p>
                    <p className="ep-card-summary">{ep.summary}</p>
                  </div>

                  <div className="ep-card-footer">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <button
                        type="button"
                        className={`ep-play-btn ${isThisPlaying ? 'playing' : ''}`}
                        onClick={() => togglePlayEpisode(ep)}
                      >
                        {isThisPlaying ? (
                          <Pause size={14} />
                        ) : (
                          <Play size={14} fill="currentColor" />
                        )}
                        <span>{isThisPlaying ? 'Pause' : isCurrent ? 'Resume' : 'Play'}</span>
                      </button>

                      <span
                        className="mono"
                        style={{
                          fontSize: '0.76rem',
                          color: 'var(--ink-dark-subtle)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        <Clock size={12} />
                        {ep.duration}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="ep-notes-btn"
                      onClick={() => onOpenEpisode(ep)}
                    >
                      <BookOpen size={14} />
                      <span>Show Notes</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
