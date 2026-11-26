export const SHOW_INFO = {
  title: 'After Hours Studio',
  subtitle: 'Conversations on Craft, Culture & Curious Minds',
  season: 'Season 04 · Weekly Tuesdays',
  tagline:
    'Unrushed, long-form conversations with architects, composers, toolmakers, and writers on how enduring work gets made—recorded live in warm analog fidelity.',
  host: {
    name: 'Julian Mercer',
    role: 'Host, Producer & Sound Designer',
    location: 'Brooklyn, NY · Studio B',
    bio: [
      'Julian Mercer spent twelve years engineering acoustic spaces and documentary soundtracks before starting After Hours Studio in a quiet walnut-paneled room in Red Hook.',
      'Each week, he invites builders, artists, and thinkers to leave the talking points at the door and trace the real decisions, dead ends, and late-night breakthroughs behind their work.',
    ],
    gearNote: 'Recorded on matched RCA ribbon mics through Class-A tube preamps onto 24-bit tape.',
  },
  platforms: [
    {
      id: 'spotify',
      name: 'Spotify',
      href: 'https://open.spotify.com/',
      label: 'Listen on Spotify',
    },
    {
      id: 'apple',
      name: 'Apple Podcasts',
      href: 'https://podcasts.apple.com/',
      label: 'Listen on Apple Podcasts',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      href: 'https://www.youtube.com/',
      label: 'Watch on YouTube',
    },
    {
      id: 'rss',
      name: 'RSS Feed',
      href: '/rss.xml',
      label: 'Subscribe via RSS',
    },
  ],
};

export const TOPICS = [
  'All Episodes',
  'Craft & Design',
  'Technology',
  'Sound & Music',
  'Culture & Books',
];

export const EPISODES = [
  {
    id: 'ep-042',
    number: '042',
    title: 'Designing Rooms That Remember Sound',
    guest: 'Elena Vance',
    guestRole: 'Acoustic Architect, Studio Vance',
    topic: 'Craft & Design',
    date: 'Nov 24, 2026',
    duration: '58:14',
    durationMinutes: 58,
    audioUrl: '/audio/ep-042.wav',
    coverUrl: '/images/show-cover.jpg',
    featured: true,
    summary:
      'Why certain rooms make you lower your voice and exhale before anyone speaks—and what modern open-plan architecture forgot about intimacy, timber, and echo.',
    quote:
      'A room is never silent; it is an instrument waiting for footsteps, rain on the glass, or a human voice.',
    showNotes: [
      'Elena Vance has spent two decades tuning listening rooms, timber chapels, and neighborhood cafés across Kyoto, Zurich, and Portland.',
      'In this conversation, we walk through how reverberation time shapes emotional safety, why drywall and glass create subtle listening fatigue, and how small material swaps transform any workspace.',
    ],
    takeaways: [
      'Aim for asymmetric diffusion rather than deadening every wall with foam.',
      'Warm mid-frequency decay (300–500ms) makes conversation feel effortless.',
      'Good architecture designs for the ear before the camera.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Entering a quiet room in Kyoto' },
      { time: '00:09', seconds: 9, title: 'Why open offices exhaust the nervous system' },
      { time: '00:18', seconds: 18, title: 'Walnut, wool, and brass: tuning materials' },
      { time: '00:27', seconds: 27, title: 'Designing home studios for real conversation' },
    ],
  },
  {
    id: 'ep-041',
    number: '041',
    title: 'Slow Software in an Age of Endless Feeds',
    guest: 'Marcus Chen',
    guestRole: 'Toolmaker & Independent Researcher',
    topic: 'Technology',
    date: 'Nov 17, 2026',
    duration: '64:40',
    durationMinutes: 65,
    audioUrl: '/audio/ep-041.wav',
    coverUrl: '/images/studio-session.jpg',
    featured: false,
    summary:
      'What happens when software is built like a well-oiled fountain pen instead of a slot machine? Marcus Chen shares blueprints for calm, local-first creative tools.',
    quote:
      'The best tools disappear from your awareness within ten minutes and leave you alone with your thoughts.',
    showNotes: [
      'Marcus Chen left large-scale consumer product teams to build small, fast, offline-first writing and research utilities used by novelists and journalists.',
      'We discuss latency as an aesthetic choice, why notifications break narrative memory, and how tiny independent studios can sustain 10-year software.',
    ],
    takeaways: [
      'Sub-16ms interface response changes how freely people think.',
      'Local files outlive startups—and give users genuine ownership.',
      'Software without engagement metrics produces radically calmer design.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Leaving the growth-loop treadmill' },
      { time: '00:10', seconds: 10, title: 'Why speed feels like respect' },
      { time: '00:20', seconds: 20, title: 'Designing for deep reading & long memory' },
      { time: '00:29', seconds: 29, title: 'Sustainable indie software economics' },
    ],
  },
  {
    id: 'ep-040',
    number: '040',
    title: 'The Art of the Two-Microphone Tape Session',
    guest: 'Nadia Alverez',
    guestRole: 'Mastering Engineer, Sunbeam Mastering',
    topic: 'Sound & Music',
    date: 'Nov 10, 2026',
    duration: '52:08',
    durationMinutes: 52,
    audioUrl: '/audio/ep-040.wav',
    coverUrl: '/images/show-cover.jpg',
    featured: false,
    summary:
      'Before 128-track digital edits, musicians leaned toward or away from a single ribbon mic to mix themselves in real time. Nadia Alverez demonstrates why constraints breed magic.',
    quote:
      'Compression can make everything loud, but only dynamic range makes a whisper feel dangerous.',
    showNotes: [
      'Nadia Alverez has mastered over four hundred jazz, folk, and film-score records on analog tape consoles.',
      'She breaks down ear fatigue, why imperfect room tone connects listeners emotionally, and the simple rituals that calm nervous performers in the booth.',
    ],
    takeaways: [
      'Microphone placement solves 80% of problems EQ tries to fix later.',
      'Leave breathing space between phrases—silence carries tension.',
      'Listen at low volume to judge whether a mix truly holds together.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'First night at Sunbeam Mastering' },
      { time: '00:08', seconds: 8, title: 'Why ribbon mics flatter the human voice' },
      { time: '00:19', seconds: 19, title: 'The loudness war and listener fatigue' },
      { time: '00:28', seconds: 28, title: 'Favorite live one-take recordings' },
    ],
  },
  {
    id: 'ep-039',
    number: '039',
    title: 'Why Physical Magazines Are Quietly Returning',
    guest: 'Hannah Lindqvist',
    guestRole: 'Editor-in-Chief, Paper & Form Quarterly',
    topic: 'Culture & Books',
    date: 'Nov 03, 2026',
    duration: '49:35',
    durationMinutes: 50,
    audioUrl: '/audio/ep-039.wav',
    coverUrl: '/images/studio-session.jpg',
    featured: false,
    summary:
      'Print was declared dead every year for two decades—yet independent quarterlies are selling out print runs. Hannah Lindqvist explains the economics and ritual of paper.',
    quote:
      'A printed issue has edges. You finish the last page, close the cover, and feel complete instead of scrolled dry.',
    showNotes: [
      'Starting with 1,500 copies stacked in her hallway, Hannah grew Paper & Form into a beloved international journal of essays and photography.',
      'We talk paper weights, editorial pacing, why tactile objects earn higher trust, and how print and audio complement one another.',
    ],
    takeaways: [
      'Finishable media gives readers satisfaction algorithms cannot imitate.',
      'Typography and paper texture set emotional tone before a word is read.',
      'Small, fiercely loyal subscriber cohorts beat viral scale.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'The 1,500-copy kitchen table experiment' },
      { time: '00:11', seconds: 11, title: 'Paper stock, ink smell, and slow attention' },
      { time: '00:21', seconds: 21, title: 'Commissioning essays that age well' },
      { time: '00:30', seconds: 30, title: 'Lessons from European literary journals' },
    ],
  },
  {
    id: 'ep-038',
    number: '038',
    title: 'Field Recording the Vanishing Sounds of Cities',
    guest: 'Tariq Mensah',
    guestRole: 'Sound Artist & Urban Archivist',
    topic: 'Sound & Music',
    date: 'Oct 27, 2026',
    duration: '61:12',
    durationMinutes: 61,
    audioUrl: '/audio/ep-042.wav',
    coverUrl: '/images/show-cover.jpg',
    featured: false,
    summary:
      'From mechanical train departure boards to late-night rain on corrugated awnings, Tariq Mensah travels with binaural microphones to preserve civic soundscapes.',
    quote:
      'Every neighborhood has a sonic signature you only notice the week after it disappears.',
    showNotes: [
      'Tariq shares raw field recordings captured in Accra, Lisbon, Chicago, and Osaka, explaining how electric vehicles, glazing, and signage alter urban acoustics.',
      'A rich listen for anyone who works with headphones on or loves nocturnal city walks.',
    ],
    takeaways: [
      'Ten minutes of unguided listening reveals layers our eyes filter out.',
      'Binaural microphones capture spatial memory better than photos.',
      'Preserving everyday sound is civic history.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: '4:30 AM at the harbor fish market' },
      { time: '00:12', seconds: 12, title: 'How cities got quieter—and louder' },
      { time: '00:23', seconds: 23, title: 'Building an open-access sound atlas' },
    ],
  },
  {
    id: 'ep-037',
    number: '037',
    title: 'Hand-Built Typefaces & Optical Balance',
    guest: 'Clara Novak',
    guestRole: 'Type Designer, Foundry Novak',
    topic: 'Craft & Design',
    date: 'Oct 20, 2026',
    duration: '55:48',
    durationMinutes: 56,
    audioUrl: '/audio/ep-041.wav',
    coverUrl: '/images/studio-session.jpg',
    featured: false,
    summary:
      'Why mathematical symmetry looks crooked to the human eye, and how a single curved serif can make an entire essay feel welcoming or austere.',
    quote:
      'Good typography is hospitality: it clears a path between the writer’s voice and the reader’s eye.',
    showNotes: [
      'Clara Novak draws editorial serif families used in museum catalogs and literary presses.',
      'We geek out on ink traps, italic rhythm, optical overshoots, and why imperfect human warmth beats geometric sterility.',
    ],
    takeaways: [
      'What measures equal mathematically rarely looks equal optically.',
      'Italic forms originated in handwriting speed, not slanted uprights.',
      'Test every typeface at real reading size on paper.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Sketching letterforms with broad nibs' },
      { time: '00:11', seconds: 11, title: 'Optical illusions inside the letter O' },
      { time: '00:24', seconds: 24, title: 'Designing serifs for high-DPI screens' },
    ],
  },
  {
    id: 'ep-036',
    number: '036',
    title: 'Local AI, Creative Agency & Staying Weird',
    guest: 'Dr. Soren Patel',
    guestRole: 'Human-Computer Interaction Lab',
    topic: 'Technology',
    date: 'Oct 13, 2026',
    duration: '67:22',
    durationMinutes: 67,
    audioUrl: '/audio/ep-040.wav',
    coverUrl: '/images/show-cover.jpg',
    featured: false,
    summary:
      'As generative models flood every feed with glossy sameness, Dr. Soren Patel argues that idiosyncratic human taste, constraints, and rough edges become our sharpest advantage.',
    quote:
      'Average polish is suddenly free. What remains rare is a point of view someone actually lived to earn.',
    showNotes: [
      'Soren studies how artists, musicians, and researchers keep creative agency intact when working alongside automated tools.',
      'We explore personal workflows, why friction helps memory stick, and building small private models trained solely on your own studio notebooks.',
    ],
    takeaways: [
      'Friction during drafting is often where original ideas form.',
      'Taste is cultivated by deep study, not rapid prompting.',
      'Keep your creative archive messy, personal, and sovereign.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'The sameness trap in digital media' },
      { time: '00:13', seconds: 13, title: 'Productive friction in creative work' },
      { time: '00:25', seconds: 25, title: 'Notebook-scale personal tools' },
    ],
  },
  {
    id: 'ep-035',
    number: '035',
    title: 'Notes From Running a Midnight Bookshop',
    guest: 'Arthur Bellamy',
    guestRole: 'Founder, Lamp & Folio Books',
    topic: 'Culture & Books',
    date: 'Oct 06, 2026',
    duration: '46:50',
    durationMinutes: 47,
    audioUrl: '/audio/ep-039.wav',
    coverUrl: '/images/studio-session.jpg',
    featured: false,
    summary:
      'Staying open until midnight in an age of next-day shipping: Arthur Bellamy talks neighborhood third places, handwritten shelf notes, and conversations after 10 PM.',
    quote:
      'People walk into a bookshop at 11 PM looking for a book, and leave having remembered who they are.',
    showNotes: [
      'Lamp & Folio opens at noon and locks its timber doors at midnight—hosting quiet reading hours, vinyl listening nights, and unannounced author talks.',
      'Arthur shares his favorite overlooked essay collections and why physical curation matters more than endless inventory.',
    ],
    takeaways: [
      'Curation means saying no to 95% so the remaining 5% shines.',
      'Third places thrive on warmth, lighting, and unhurried hours.',
      'Handwritten recommendation cards convert better than star ratings.',
    ],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Opening the doors after dinner' },
      { time: '00:10', seconds: 10, title: 'The craft of the shelf-talker card' },
      { time: '00:22', seconds: 22, title: 'Ten books every curious studio needs' },
    ],
  },
];
