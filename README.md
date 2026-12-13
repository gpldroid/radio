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


## Offline listening

- Switch to **Offline** to open the on-device audio library.
- Import audio files from your device or download a direct audio-file URL (the host must permit browser CORS access).
- Audio files are stored in IndexedDB on this browser and remain available offline until deleted or browser storage is cleared.
- The service worker caches the application shell so the interface can reopen offline after its first successful visit.
- Live radio streams require an internet connection and are not recorded or downloaded. Only save audio you own or are authorized to store.
- Individual audio imports/downloads are limited to 100 MB. Actual browser storage quotas vary by device and browser.
