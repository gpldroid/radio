import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import OfflineLibrary from "./components/OfflineLibrary";
import { LOCAL_CATEGORIES, LOCAL_COUNTRIES } from "./data/directory";
import type { DirectoryItem } from "./data/types";

import {
  Activity, AudioLines, ChevronDown, Disc3, Globe2, Heart, Headphones,
  LoaderCircle, Music2, Pause, Play, Radio, RadioTower, Search,
  SlidersHorizontal, Volume2, Waves, X, Zap, WifiOff,
} from "lucide-react";

const API = "https://de1.api.radio-browser.info";
const PAGE_SIZE = 50;
type CSSWithVars = CSSProperties & Record<string, string | number>;

export type Station = {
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
  if (!code || !/^[a-z]{2}$/i.test(code)) return "";
  return String.fromCodePoint(...code.toUpperCase().split("").map(char => 127397 + char.charCodeAt(0)));
}

function GenreIcon({ tag, size = 15 }: { tag: string; size?: number }) {
  const value = tag.toLowerCase();
  if (/rock|metal|punk/.test(value)) return <Zap size={size} />;
  if (/pop|dance|disco/.test(value)) return <Music2 size={size} />;
  if (/jazz|blues|soul/.test(value)) return <AudioLines size={size} />;
  if (/news|talk|politic/.test(value)) return <RadioTower size={size} />;
  if (/classical|opera|orchestra/.test(value)) return <Waves size={size} />;
  if (/electronic|techno|house|trance/.test(value)) return <Activity size={size} />;
  if (/sport/.test(value)) return <Zap size={size} />;
  return <Headphones size={size} />;
}

function readDirectoryCache(key: string, fallback: DirectoryItem[]): DirectoryItem[] {
  try {
    const cached: unknown = JSON.parse(window.localStorage.getItem(key) || "null");
    if (!Array.isArray(cached)) return fallback;
    return cached.filter((item): item is DirectoryItem =>
      Boolean(item) && typeof item.name === "string" && typeof item.stationcount === "string"
    );
  } catch {
    return fallback;
  }
}

function readSavedFavorites(): Station[] {
  try {
    const saved = window.localStorage.getItem("radio-wave-favorites");
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed as Station[] : [];
  } catch {
    return [];
  }
}

function Waveform({ compact = false }: { compact?: boolean }) {
  const bars = [22, 38, 17, 54, 72, 43, 82, 96, 63, 42, 73, 100, 62, 36, 78, 88, 51, 31, 66, 45, 21];
  return (
    <div className={compact ? "waveform waveform-compact" : "waveform"} aria-hidden="true">
      {bars.map((height, index) => <i key={index} style={{ "--bar-height": `${height}%`, "--bar-delay": `${index * 34}ms` } as CSSWithVars} />)}
    </div>
  );
}

function App() {
  const [countries, setCountries] = useState<DirectoryItem[]>(() => readDirectoryCache("radio-wave-countries", LOCAL_COUNTRIES));
  const [categories, setCategories] = useState<DirectoryItem[]>(() => readDirectoryCache("radio-wave-categories", LOCAL_CATEGORIES));
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [stations, setStations] = useState<Station[]>([]);
  const [cachedStations, setCachedStations] = useState<Station[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem("radio-wave-directory") || "[]");
      return Array.isArray(value) ? value as Station[] : [];
    } catch { return []; }
  });
  const [loadingDirectory, setLoadingDirectory] = useState(false);
  const [loadingStations, setLoadingStations] = useState(false);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [selected, setSelected] = useState<Station | null>(null);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<"Live" | "Offline">("Live");

  const [audioError, setAudioError] = useState("");
  const [volume, setVolume] = useState(0.8);
  const [favorites, setFavorites] = useState<Station[]>(readSavedFavorites);
  const [tab, setTab] = useState<"Browse" | "Favorite">("Browse");
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);
  const exploreButtonRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (window.location.hash === "#explore") {
      setExploreOpen(true);
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    if (!exploreOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !exploreRef.current?.contains(event.target)) setExploreOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExploreOpen(false);
        exploreButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [exploreOpen]);

  useEffect(() => {
    try {
      window.localStorage.setItem("radio-wave-favorites", JSON.stringify(favorites));
    } catch {
      // Keep favorites in memory when browser storage is unavailable.
    }
  }, [favorites]);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      apiGet<DirectoryItem[]>("/json/countries?order=stationcount&reverse=true&hidebroken=true&limit=300", controller.signal),
      apiGet<DirectoryItem[]>("/json/tags?order=stationcount&reverse=true&limit=150", controller.signal),
    ]).then(([countryList, tagList]) => {
      const nextCountries = countryList.filter(item => item.name);
      const nextCategories = tagList.filter(item => item.name && Number(item.stationcount) > 0);
      setCountries(nextCountries);
      setCategories(nextCategories);
      try {
        localStorage.setItem("radio-wave-countries", JSON.stringify(nextCountries));
        localStorage.setItem("radio-wave-categories", JSON.stringify(nextCategories));
      } catch {
        // Bundled directory data remains available when browser storage is unavailable.
      }
    }).catch(err => {
      if (err instanceof Error && err.name !== "AbortError") {
        console.info("Using bundled radio directory data; live directory refresh is unavailable.");
      }
    });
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
      if (controller.signal.aborted) return;
      setStations(old => append ? [...old, ...result] : result);
      setCachedStations(old => {
        const merged = new Map(old.map(item => [item.stationuuid, item]));
        result.forEach(item => merged.set(item.stationuuid, item));
        const next = Array.from(merged.values()).slice(-1000);
        try { localStorage.setItem("radio-wave-directory", JSON.stringify(next)); } catch { /* Storage may be full. */ }
        return next;
      });
      setOffset(nextOffset + result.length);
      setHasMore(result.length === PAGE_SIZE);
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        setError("Unable to fetch stations. Check your connection and try again.");
      }
    } finally {
      if (!controller.signal.aborted) setLoadingStations(false);
    }
  }, [country, category, query]);

  useEffect(() => {
    const timer = window.setTimeout(() => loadStations(0, false), 280);
    return () => window.clearTimeout(timer);
  }, [loadStations]);

  useEffect(() => () => { requestRef.current?.abort(); }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const visibleStations = useMemo(
    () => tab === "Favorite" ? favorites : stations,
    [stations, favorites, tab],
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
      void apiGet(`/json/url/${encodeURIComponent(station.stationuuid)}`).catch(() => undefined);
      if (audioRef.current.src !== stream) audioRef.current.src = stream;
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
      try {
        await audioRef.current.play();
        setPlaying(true);
        setAudioError("");
      } catch {
        setAudioError("Playback was blocked or the stream is unavailable.");
      }
    } else if (mode === "Live" && stations[0]) {
      await playStation(stations[0]);
    }
  };

  const toggleFavorite = (station: Station) => {
    setFavorites(old => old.some(item => item.stationuuid === station.stationuuid)
      ? old.filter(item => item.stationuuid !== station.stationuuid)
      : [station, ...old]);
  };

  const chooseGenre = (tag: string) => {
    setCategory(current => current.toLowerCase() === tag ? "" : tag);
    setTab("Browse");
  };

  return (
    <main className="radio-app cyber-theme dark-mode">
      <audio
        ref={audioRef}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onError={() => {
          if (selected) {
            setPlaying(false);
            setAudioError("This station stream is currently unavailable.");
          }
        }}
      />

      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <Header>
        <div id="explore" className="explore-menu" ref={exploreRef}>
          <button type="button" ref={exploreButtonRef} className="explore-trigger" aria-expanded={exploreOpen} aria-controls="explore-dropdown" onClick={() => setExploreOpen(open => !open)}>
            <SlidersHorizontal size={17} /><span>Explore stations</span><ChevronDown size={15} className={exploreOpen ? "explore-chevron open" : "explore-chevron"} />
          </button>
          <div id="explore-dropdown" hidden={!exploreOpen} className="explore-dropdown">
        <div className="explore-dropdown-panel">
          <div className="panel-heading">
            <div><span className="panel-kicker">Station filters</span><h2>Explore stations</h2></div>
            <span className="panel-icon"><SlidersHorizontal size={17} /></span>
          </div>

          <label className="field-label" htmlFor="country-filter">Country</label>
          <div className="select-wrap">
            <Globe2 size={16} />
            <select id="country-filter" value={country} onChange={event => setCountry(event.target.value)} disabled={loadingDirectory}>
              <option value="">All countries</option>
              {countries.map(item => <option key={item.name} value={item.name}>{countryFlag(item.iso_3166_1)} {item.name}{Number(item.stationcount) > 0 ? ` · ${Number(item.stationcount).toLocaleString()}` : ""}</option>)}
            </select>
            <ChevronDown className="select-chevron" size={14} />
          </div>

          <label className="field-label" htmlFor="category-filter">Genre</label>
          <div className="select-wrap">
            <AudioLines size={16} />
            <select id="category-filter" value={category} onChange={event => setCategory(event.target.value)} disabled={loadingDirectory}>
              <option value="">All categories</option>
              {categories.map(item => <option key={item.name} value={item.name}>{item.name}{Number(item.stationcount) > 0 ? ` · ${Number(item.stationcount).toLocaleString()}` : ""}</option>)}
            </select>
            <ChevronDown className="select-chevron" size={14} />
          </div>

          <div className="quick-categories">
            <p className="field-label">Popular genres</p>
            {["pop", "rock", "jazz", "news", "classical", "electronic"].map(tag => (
              <button key={tag} className={category.toLowerCase() === tag ? "genre-chip active" : "genre-chip"} onClick={() => chooseGenre(tag)}>
                <GenreIcon tag={tag} size={14} /><span>{tag}</span>
              </button>
            ))}
          </div>
          <div className="filter-footer"><RadioTower size={14} /><span>Stations from Radio Browser</span></div>
        </div>
          </div>
        </div>
      </Header>

      <section className="intro">
        <div className="intro-copy-block">
          <p className="eyebrow"><span className="eyebrow-line" /> RADIO WAVES</p>
          <h1>Find a station <span>you love.</span></h1>
          <p className="intro-copy">Explore radio stations from around the world, discover new sounds, and save your favorites.</p>
        </div>
        <div className="hero-console" aria-label="Decorative radio frequency visual">
          <div className="console-orbit orbit-one" />
          <div className="console-orbit orbit-two" />
          <div className="console-disc"><Disc3 size={86} strokeWidth={1} /><span className="disc-core"><Radio size={20} /></span></div>
          <Waveform />
          <span className="console-status"><i /> Radio Waves</span>
        </div>
      </section>

      {mode === "Offline" ? (
        <OfflineLibrary stations={cachedStations} favorites={favorites} selectedId={selected?.stationuuid ?? null} playing={playing} onPlay={playStation} onFavorite={toggleFavorite} onDiscover={() => setMode("Live")} />
      ) : (
      <section className="directory-layout">


        <section className="station-content">
          <div className="station-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Discover</p>
              <h2>Radio stations</h2>
              <p className="result-subtitle">{country || "Everywhere"}{category ? ` / ${category}` : ""}</p>
            </div>
            <div className="station-count"><span>{tab === "Favorite" ? favorites.length.toLocaleString() : stations.length.toLocaleString()}</span><small>{tab === "Favorite" ? "SAVED" : "STATIONS"}</small></div>
          </div>

          <label className="station-search">
            <Search size={18} />
            <input value={query} onChange={event => { setQuery(event.target.value); setTab("Browse"); }} placeholder="Search for a station..." aria-label="Search stations by name" />
            {query && <button type="button" className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}
            
          </label>

          <div className="list-toolbar">
            <div className="tabs">
              <button className={tab === "Browse" ? "tab active" : "tab"} onClick={() => setTab("Browse")}><Radio size={14} /> Discover</button>
              <button className={tab === "Favorite" ? "tab active" : "tab"} onClick={() => setTab("Favorite")}><Heart size={14} /> Saved <span className="favorite-count">{favorites.length}</span></button>
            </div>
            <span className="sort-label"><Activity size={13} /> Most popular</span>
          </div>

          {error && (
            <div className="error-state">
              <span className="error-icon"><Zap size={17} /></span>
              <p>{error}</p>
              <button onClick={() => loadStations(0)}><Activity size={14} /> Retry</button>
            </div>
          )}

          {loadingStations && stations.length === 0 && tab === "Browse" && (
            <div className="loading-state"><LoaderCircle size={27} className="spin-icon" /><p>Loading radio stations...</p></div>
          )}

          {!loadingStations && !error && visibleStations.length === 0 && (
            <div className="empty-state">
              <span><RadioTower size={30} /></span>
              <strong>{tab === "Favorite" ? "No favorites yet" : "No stations found"}</strong>
              <p>{tab === "Favorite" ? "Save a station with the heart button to find it here." : "Try another country, genre or search term."}</p>
            </div>
          )}

          <div className="station-list-scroll" role="region" aria-label="Radio station results" tabIndex={0}>
            <div className="station-grid">
              {visibleStations.map((station, index) => {
                const isSelected = selected?.stationuuid === station.stationuuid;
                const isFavorite = favorites.some(item => item.stationuuid === station.stationuuid);
                return (
                  <article className={isSelected ? "station-card selected" : "station-card"} key={station.stationuuid} style={{ "--card-index": index % PAGE_SIZE } as CSSProperties}>
                    <button className="station-play" onClick={() => playStation(station)} aria-label={`Play ${station.name}`}>
                      {isSelected && playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
                    </button>
                    <div className="station-info">
                      <strong title={station.name}>{station.name || "Untitled station"}</strong>
                      <span><span className="station-flag" aria-label={station.country || "Unknown country"}>{countryFlag(station.countrycode)}</span>{station.country || "Unknown country"}{station.tags ? ` · ${station.tags.split(",").slice(0, 2).join(", ")}` : ""}</span>
                      <small>{station.codec || "AUDIO"}{station.bitrate ? ` · ${station.bitrate} KBPS` : ""}</small>
                    </div>
                    <button className={isFavorite ? "heart-button saved" : "heart-button"} onClick={() => toggleFavorite(station)} aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"} aria-pressed={isFavorite}>
                      <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                  </article>
                );
              })}
            </div>
            {loadingStations && stations.length > 0 && tab === "Browse" && <p className="loading-inline"><LoaderCircle size={14} className="spin-icon" /> Updating stations...</p>}
            {tab === "Browse" && hasMore && stations.length > 0 && (
              <button className="load-more" disabled={loadingStations} onClick={() => loadStations(offset, true)}>
                {loadingStations ? <LoaderCircle size={15} className="spin-icon" /> : <ChevronDown size={15} />}
                {loadingStations ? "Loading stations" : "Load more stations"}
              </button>
            )}
          </div>
        </section>
      </section>
      )}

      <nav className="bottom-tab-bar" aria-label="Radio navigation">
        <button type="button" className={mode === "Live" ? "bottom-tab active" : "bottom-tab"} aria-current={mode === "Live" ? "page" : undefined} onClick={() => setMode("Live")}><Radio size={20} /><span>Live radio</span></button>
        <button type="button" className={mode === "Offline" ? "bottom-tab active" : "bottom-tab"} aria-current={mode === "Offline" ? "page" : undefined} onClick={() => { setMode("Offline"); setExploreOpen(false); }}><WifiOff size={20} /><span>Offline library</span></button>
      </nav>
      <Footer />
      <footer className="player-bar">
        <div className="now-playing">
          <div className={playing ? "mini-cover is-playing" : "mini-cover"}><Disc3 size={29} strokeWidth={1.4} /></div>
          <div className="now-playing-copy">
            <small>{"Now playing"}</small>
            <strong>{selected?.name || "Choose a station"}</strong>
            <span>{selected?.country || "Select a station to listen"}</span>
          </div>
        </div>

        <div className="playback-center">
          <button className="main-play" onClick={togglePlayback} aria-label={playing ? "Pause playback" : "Start playback"}>
            {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </button>
          <div className="playback-state"><span className={playing ? "on-air-dot active" : "on-air-dot"} />{playing ? "ON AIR" : "Ready to play"}</div>
        </div>

        <div className="player-meta">
          {audioError ? <span className="audio-error" title={audioError}>{audioError}</span> : (
            <><span className={playing ? "equalizer active" : "equalizer"}><i /><i /><i /><i /></span><span>{"Live radio"}</span></>
          )}
          <label className="volume-control" aria-label="Volume">
            <Volume2 size={16} />
            <input type="range" min="0" max="1" step="0.01" value={volume} onChange={event => setVolume(Number(event.target.value))} />
          </label>
        </div>
      </footer>
    </main>
  );
}

export default App;
