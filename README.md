# After Hours Studio — Podcast Website

A modern React + Vite podcast website built with a warm editorial studio aesthetic.

**Live demo:** https://podcast-website-tan.vercel.app

![After Hours Studio screenshot](docs/screenshot.jpg)

## Features

- **Persistent Sticky Audio Player** with play/pause, ±15s skip, scrubbable progress bar, playback speed control (`1×`–`2×`), volume/mute, and episode switching
- **Searchable Episode Archive** with real-time search, topic filter pills, sorting, and an interactive **Show Notes & Chapters** modal
- **Platform Links & RSS Feed** (`public/rss.xml` + one-click RSS link copy)
- **Host Bio & Guest Roster** linked directly to guest episodes
- **Newsletter & Guest Pitch Forms** with client-side validation
- **SEO / Social Meta Tags** (Open Graph, Twitter Cards) in `index.html`
- **Fully Responsive** editorial design with warm cream/ink/terracotta palette

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Styling | Hand-written CSS (custom properties, no Tailwind) |
| Fonts | Fraunces, Plus Jakarta Sans, JetBrains Mono (Google Fonts) |
| Linting | Oxlint |

## Project Structure

```
src/
  App.jsx          # Root component — layout, search/filter state, modal state
  components/
    Header.jsx     # Sticky nav with logo, links, Subscribe button
    Hero.jsx       # Headline, CTAs, "Now Playing" featured episode card
    EpisodeList.jsx# Search + category filter + episode grid
    EpisodeCard.jsx# Individual episode card with play button
    Player.jsx     # Fixed bottom audio player bar
    Platforms.jsx  # Spotify / Apple Podcasts / RSS links
    Host.jsx       # Host bio section
    Guests.jsx     # Guest roster cards
    Newsletter.jsx # Subscribe + guest pitch forms
    Footer.jsx     # Site footer
    Modal.jsx      # Episode show notes & chapters dialog
  data/
    episodes.js    # Episode catalogue data
  index.css        # Global styles & design tokens
public/
  rss.xml          # Podcast RSS feed
  favicon.svg
```

## Getting Started

```bash
npm install
npm run dev
```

Open the URL Vite prints (typically http://localhost:5173).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run Oxlint

## Deployment

Build with `npm run build` and deploy the static `dist/` output to any static host (Vercel, Netlify, GitHub Pages, etc.).
