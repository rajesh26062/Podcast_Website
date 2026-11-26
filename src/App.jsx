import { useState } from 'react';
import { PlayerProvider } from './context/PlayerContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EpisodeArchive from './components/EpisodeArchive';
import HostSection from './components/HostSection';
import ConnectSection from './components/ConnectSection';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';
import EpisodeModal from './components/EpisodeModal';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('All Episodes');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalEpisode, setModalEpisode] = useState(null);

  const handleSelectGuestEpisode = (episode) => {
    setModalEpisode(episode);
  };

  return (
    <PlayerProvider>
      <Navbar />
      <main>
        <Hero onOpenEpisode={setModalEpisode} />
        <EpisodeArchive
          selectedTopic={selectedTopic}
          onSelectTopic={setSelectedTopic}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenEpisode={setModalEpisode}
        />
        <HostSection onSelectGuestEpisode={handleSelectGuestEpisode} />
        <ConnectSection />
      </main>
      <Footer />
      <AudioPlayer onOpenEpisode={setModalEpisode} />
      <EpisodeModal episode={modalEpisode} onClose={() => setModalEpisode(null)} />
    </PlayerProvider>
  );
}
