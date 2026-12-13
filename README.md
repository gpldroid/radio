# Radio Wave

A responsive live-radio discovery and streaming app powered by the public [Radio Browser API](https://docs.radio-browser.info/).

## Features

- Browse live radio stations by country and genre/tag.
- Search stations by name.
- Explore popular genres or combine country and genre filters.
- Play live streams in the built-in persistent audio player.
- Save favorite stations in local storage.
- Load more results with server-side pagination.
- Adjust playback volume.
- Switch between dark cyberpunk and light themes.
- Lucide icon system with consistent sizing and accessible labels.
- CSS 2D/3D effects, animated waveform, equalizer, layered surfaces, and responsive motion.
- Reduced-motion support for accessibility.

## Tech stack

- React 18 and TypeScript
- Vite 6
- Lucide React
- CSS custom properties, keyframes, transforms, and perspective

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Data source

The app uses the Radio Browser JSON API:

- `/json/countries` — country directory and station counts.
- `/json/tags` — genres/categories and station counts.
- `/json/stations/search` — stations filtered by country, tag and name.
- `/json/url/{stationuuid}` — records a station click when playback starts.

API documentation: https://docs.radio-browser.info/

Radio Browser is a community-maintained directory. Stream availability and playback depend on each station's server.
