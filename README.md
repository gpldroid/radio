# Radio Player

A responsive radio discovery and streaming app powered by the public [Radio Browser API](https://docs.radio-browser.info/).

## Features

- Browse live radio stations by country and genre/tag.
- Search stations by name.
- Explore popular genres or combine country and genre filters.
- Play live streams in the built-in audio player.
- Save favorite stations.
- Load more results with server-side pagination.
- Light and dark themes.

## Run locally

```bash
npm install
npm run dev
```

## Data source

The app uses the Radio Browser JSON API:

- `/json/countries` — country directory and station counts.
- `/json/tags` — genres/categories and station counts.
- `/json/stations/search` — stations filtered by country, tag and name.
- `/json/url/{stationuuid}` — records a station click when playback starts.

API documentation: https://docs.radio-browser.info/

Radio Browser is a community-maintained directory. Stream availability and playback depend on each station's server.


## Interface design

Radio Wave uses a dark 3D neon-radio visual theme with responsive layouts, restrained CSS motion, reduced-motion support, and a persistent live audio player. The directory, search, country and genre filters, pagination, and saved stations remain powered by the Radio Browser API.
