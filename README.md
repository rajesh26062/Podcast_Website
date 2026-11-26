# After Hours Studio — Podcast Website

A modern React + Vite podcast website built with a warm editorial studio aesthetic.

## Features

- **Persistent Sticky Audio Player** with play/pause, ±15s skip, scrubbable progress bar, playback speed control (`1×`–`2×`), volume/mute, and episode switching
- **Searchable Episode Archive** with real-time search, topic filter pills, sorting, and an interactive **Show Notes & Chapters** modal
- **Platform Links & RSS Feed** (`public/rss.xml` + one-click RSS link copy)
- **Host Bio & Guest Roster** linked directly to guest episodes
- **Newsletter & Guest Pitch Forms** with client-side validation

## Getting Started

```zsh
npm install
npm run dev
```

## Customizing Content

Edit `src/data/podcastData.js` to update the show title, host bio, platform links, episodes, and audio URLs, and update `public/rss.xml` and `index.html` with your show details.
