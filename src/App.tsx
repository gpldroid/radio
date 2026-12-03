import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

const API = "https://de1.api.radio-browser.info";
const PAGE_SIZE = 50;

type DirectoryItem = { name: string; stationcount: string; iso_3166_1?: string };
type Station = {
  stationuuid: string;
  name: string;
  country: string;
  countrycode?: string;
  tags: string;
  favicon?: string;
  url?: string;
  url_resolved?: string;
  codec?: string;
  bitrate?: number;
  votes?: number;
  clickcount?: number;
  language?: string;
};

async function apiGet<T,>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(API + path, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Radio directory returned ${response.status}`);
  return response.json() as Promise<T>;
}

function countryFlag(code?: string) {
  if (!code || !/^[a-z]{2}$/i.test(code)) return "🌐";
  return String.fromCodePoint(...code.toUpperCase().split("").map(char => 127397 + char.charCodeAt(0)));
}

function categoryIcon(tag: string) {
  const value = tag.toLowerCase();
  if (/rock|metal|punk/.test(value)) return "🎸";
  if (/pop|dance|disco/.test(value)) return "🎤";
  if (/jazz|blues|soul/.test(value)) return "🎷";
  if (/news|talk|politic/.test(value)) return "🗞️";
  if (/classical|opera|orchestra/.test(value)) return "🎻";
  if (/electronic|techno|house|trance/.test(value)) return "🎛️";
  if (/sport/.test(value)) return "🏆";
  if (/country|folk/.test(value)) return "🪕";
  if (/relig|gospel|christ/.test(value)) return "✨";
  if (/reggae/.test(value)) return "🌴";
  return "♫";
}

function readSavedFavorites(): Station[] {
  try {
    const saved = window.localStorage.getItem("radio-wave-favorites");
    return saved ? JSON.parse(saved) as Station[] : [];
  } catch {
    return [];
  }
}

function PlaybackIcon({ playing = false }: { playing?: boolean }) {
  return playing
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="pauseMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#8bd5d8"/></linearGradient></defs><rect x="6" y="4" width="4.2" height="16" rx="1.5" fill="url(#pauseMetal)"/><rect x="13.8" y="4" width="4.2" height="16" rx="1.5" fill="url(#pauseMetal)"/></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="playMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#79dce0"/></linearGradient></defs><path d="M7 4.8c0-.9 1-1.5 1.8-1l11.1 6.7a1.7 1.7 0 0 1 0 2.9L8.8 20.1c-.8.5-1.8-.1-1.8-1z" fill="url(#playMetal)" stroke="#d8ffff" strokeWidth=".7" strokeLinejoin="round"/></svg>;
}

function Waveform() {
  const bars = [24,39,19,53,71,43,83,96,63,42,73,100,62,36,78,88,51,31,66,45,21];
  return <div className="waveform" aria-hidden="true">{bars.map((height, i) => <i key={i} style={{ height: height + "%" }} />)}</div>;
}

function App() {
  const [countries, setCountries] = useState<DirectoryItem[]>([]);
  const [categories, setCategories] = useState<DirectoryItem[]>([]);
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [stations, setStations] = useState<Station[]>([]);
  const [loadingDirectory, setLoadingDirectory] = useState(true);
  const [loadingStations, setLoadingStations] = useState(false);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [selected, setSelected] = useState<Station | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState("");
  const [dark, setDark] = useState(true);
  const [favorites, setFavorites] = useState<Station[]>(readSavedFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem("radio-wave-favorites", JSON.stringify(favorites));
    } catch {
      // Favorites remain available for this session if browser storage is disabled.
    }
  }, [favorites]);
  const [tab, setTab] = useState<"Browse" | "Favorite">("Browse");
  const audioRef = useRef<HTMLAudioElement>(null);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      apiGet<DirectoryItem[]>("/json/countries?order=stationcount&reverse=true&hidebroken=true&limit=300", controller.signal),
      apiGet<DirectoryItem[]>("/json/tags?order=stationcount&reverse=true&limit=150", controller.signal),
    ]).then(([countryList, tagList]) => {
      setCountries(countryList.filter(item => item.name));
      setCategories(tagList.filter(item => item.name && Number(item.stationcount) > 0));
    }).catch(err => {
      if (err instanceof Error && err.name !== "AbortError") setError("Could not load the radio directory. Please try again.");
    }).finally(() => setLoadingDirectory(false));
    return () => controller.abort();
  }, []);

  const loadStations = useCallback(async (nextOffset = 0, append = false) => {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setLoadingStations(true);
    setError("");
    const params = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String(nextOffset),
      order: "clickcount",
      reverse: "true",
      hidebroken: "true",
    });
    if (country) params.set("country", country);
    if (category) params.set("tag", category);
    if (query.trim()) params.set("name", query.trim());
    try {
      const result = await apiGet<Station[]>(`/json/stations/search?${params.toString()}`, controller.signal);
      setStations(old => append ? [...old, ...result] : result);
      setOffset(nextOffset + result.length);
      setHasMore(result.length === PAGE_SIZE);
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") setError("Unable to fetch stations. Check your connection and try again.");
    } finally {
      if (!controller.signal.aborted) setLoadingStations(false);
    }
  }, [country, category, query]);

  useEffect(() => {
    const timer = window.setTimeout(() => loadStations(0, false), 280);
    return () => window.clearTimeout(timer);
  }, [loadStations]);

  const visibleStations = useMemo(
    () => tab === "Favorite" ? favorites : stations,
    [stations, favorites, tab]
  );

  const playStation = async (station: Station) => {
    const stream = station.url_resolved || station.url;
    if (!stream || !audioRef.current) {
      setAudioError("This station does not currently provide a playable stream.");
      return;
    }
    setSelected(station);
    setAudioError("");
    try {
      // Count this listen through Radio Browser's official click-counter endpoint.
      void apiGet(`/json/url/${encodeURIComponent(station.stationuuid)}`).catch(() => undefined);
      audioRef.current.src = stream;
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setAudioError("The stream could not start. Try another station.");
    }
  };

  const togglePlayback = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else if (selected) {
      try { await audioRef.current.play(); setPlaying(true); }
      catch { setAudioError("Playback was blocked or the stream is unavailable."); }
    } else if (stations[0]) {
      await playStation(stations[0]);
    }
  };

  const toggleFavorite = (station: Station) => {
    setFavorites(old => old.some(item => item.stationuuid === station.stationuuid)
      ? old.filter(item => item.stationuuid !== station.stationuuid)
      : [station, ...old]);
  };

  return <main className={dark ? "radio-app dark-mode" : "radio-app"}>
    <audio ref={audioRef} onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
    <header className="topbar">
      <a className="brand-mark" href="#" aria-label="Radio Player home"><span className="brand-icon">♫</span><span>radio<span className="brand-light">.wave</span></span></a>
      <div className="topbar-actions">
        <span className="live-label"><i/> LIVE DIRECTORY</span>
        <button className="theme-toggle" onClick={() => setDark(value => !value)} aria-label="Toggle light and dark theme">{dark ? "☀ Light" : "☾ Dark"}</button>
      </div>
    </header>

    <section className="intro">
      <div><p className="eyebrow">YOUR WORLD. YOUR SOUND.</p><h1>Find your <span>frequency.</span></h1><p className="intro-copy">Explore thousands of live radio stations from around the world.</p></div>
      <div className="intro-art"><Waveform/><div className="intro-disc">♫</div></div>
    </section>

    <section className="directory-layout">
      <aside className="filter-panel">
        <div className="panel-heading"><span>Explore directory</span><span className="filter-glyph">⌘</span></div>
        <label className="field-label" htmlFor="country-filter">COUNTRY</label>
        <div className="select-wrap"><span>◎</span><select id="country-filter" value={country} onChange={e => setCountry(e.target.value)} disabled={loadingDirectory}><option value="">All countries</option>{countries.map(item => <option key={item.name} value={item.name}>{countryFlag(item.iso_3166_1)} {item.name} · {Number(item.stationcount).toLocaleString()}</option>)}</select></div>
        <label className="field-label" htmlFor="category-filter">GENRE / CATEGORY</label>
        <div className="select-wrap"><span>♫</span><select id="category-filter" value={category} onChange={e => setCategory(e.target.value)} disabled={loadingDirectory}><option value="">All categories</option>{categories.map(item => <option key={item.name} value={item.name}>{categoryIcon(item.name)} {item.name} · {Number(item.stationcount).toLocaleString()}</option>)}</select></div>
        <div className="filter-note"><span>✦</span><p>Mix a country and a genre to discover stations that match both filters.</p></div>
        <div className="quick-categories"><p className="field-label">POPULAR GENRES</p>{["pop","rock","jazz","news","classical","electronic"].map(tag => <button key={tag} className={category.toLowerCase() === tag ? "genre-chip active" : "genre-chip"} onClick={() => setCategory(old => old.toLowerCase() === tag ? "" : tag)}>{categoryIcon(tag)} <span>{tag}</span></button>)}</div>
        <div className="filter-footer"><span className="api-dot"/> Powered by Radio Browser API</div>
      </aside>

      <section className="station-content">
        <div className="station-heading"><div><p className="eyebrow">THE GLOBAL AIRWAVES</p><h2>Radio stations</h2><p className="result-subtitle">{country || "Everywhere"}{category ? " · " + category : ""}</p></div><div className="station-count">{stations.length.toLocaleString()} <small>loaded</small></div></div>
        <label className="station-search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search stations by name..." aria-label="Search stations by name"/></label>
        <div className="list-toolbar"><div className="tabs"><button className={tab === "Browse" ? "tab active" : "tab"} onClick={() => setTab("Browse")}>Discover</button><button className={tab === "Favorite" ? "tab active" : "tab"} onClick={() => setTab("Favorite")}>♡ Favorites ({favorites.length})</button></div><span className="sort-label">POPULAR FIRST ↘</span></div>
        {error && <div className="error-state"><span>!</span><p>{error}</p><button onClick={() => loadStations(0)}>Retry</button></div>}
        {loadingStations && stations.length === 0 && <div className="loading-state"><span className="loader"/><p>Finding stations around the world…</p></div>}
        {!loadingStations && !error && visibleStations.length === 0 && <div className="empty-state"><span>♫</span><strong>{tab === "Favorite" ? "No saved stations yet" : "No stations found"}</strong><p>{tab === "Favorite" ? "Tap the heart on any station to save it here." : "Try changing the country, genre or search."}</p></div>}
        <div className="station-list-scroll" role="region" aria-label="Radio station results" tabIndex={0}>\n        <div className="station-grid">
          {visibleStations.map(station => <article className={selected?.stationuuid === station.stationuuid ? "station-card selected" : "station-card"} key={station.stationuuid}>
            <button className="station-play" onClick={() => playStation(station)} aria-label={"Play " + station.name}>{<PlaybackIcon playing={selected?.stationuuid === station.stationuuid && playing} />}</button>
            <div className="station-info"><strong title={station.name}>{station.name || "Untitled station"}</strong><span><span className="station-flag" aria-label={station.country || "Unknown country"}>{countryFlag(station.countrycode)}</span>{station.country || "Unknown country"}{station.tags ? " · " + station.tags.split(",").slice(0,2).join(", ") : ""}</span><small>{station.codec || "Audio"}{station.bitrate ? " · " + station.bitrate + " kbps" : ""}</small></div>
            <button className={favorites.some(item => item.stationuuid === station.stationuuid) ? "heart-button saved" : "heart-button"} onClick={() => toggleFavorite(station)} aria-label="Toggle favorite">{favorites.some(item => item.stationuuid === station.stationuuid) ? "♥" : "♡"}</button>
          </article>)}
        </div>
        {loadingStations && stations.length > 0 && <p className="loading-inline">Updating station list…</p>}
        {tab === "Browse" && hasMore && stations.length > 0 && <button className="load-more" disabled={loadingStations} onClick={() => loadStations(offset, true)}>{loadingStations ? "Loading…" : "Load more stations ↓"}</button>}
      </section>
    </section>

    <footer className="player-bar">
      <div className="now-playing"><div className="mini-cover">♫</div><div><small>NOW PLAYING</small><strong>{selected?.name || "Choose a station"}</strong><span>{selected?.country || "Your next favorite is out there"}</span></div></div>
      <div className="playback-center"><button className="main-play" onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}><PlaybackIcon playing={playing} /></button><span>{playing ? "ON AIR" : "READY TO PLAY"}</span></div>
      <div className="player-meta">{audioError ? <span className="audio-error">{audioError}</span> : <><span className={playing ? "equalizer active" : "equalizer"}><i/><i/><i/><i/></span><span>LIVE RADIO</span></>}</div>
    </footer>
  </main>;
}

export default App;
