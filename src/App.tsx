import React, { useMemo, useState } from "react";

type Station = { name: string; category: string; country: string; listeners: string; symbol: string };
const stations: Station[] = [
  { name: "Good News", category: "Podcast", country: "Canada", listeners: "5k", symbol: "♩" },
  { name: "Rock Music", category: "Rock", country: "Russia", listeners: "128k", symbol: "✌" },
  { name: "Top Radio", category: "Pop", country: "USA", listeners: "103k", symbol: "◉" },
  { name: "Jazz Lounge", category: "Jazz", country: "France", listeners: "42k", symbol: "♫" },
];

function Waveform({ dark }: { dark: boolean }) {
  const bars = [24, 39, 19, 53, 71, 43, 83, 96, 63, 42, 73, 100, 62, 36, 78, 88, 51, 31, 66, 45, 21];
  return <div className={dark ? "waveform waveform-dark" : "waveform"} aria-hidden="true">{bars.map((height, i) => <i key={i} style={{ height: height + "%" }} />)}</div>;
}

function StationRow({ station, favorite, onFavorite, onSelect }: { station: Station; favorite: boolean; onFavorite: () => void; onSelect: () => void }) {
  return <article className="station-row">
    <button className="station-main" onClick={onSelect} aria-label={"Play " + station.name}>
      <span className="station-symbol" aria-hidden="true">{station.symbol}</span>
      <span className="station-copy"><strong>{station.name}</strong><small>{station.category}</small><small>{station.country}</small></span>
    </button>
    <button className={"favorite-button " + (favorite ? "active" : "")} onClick={onFavorite} aria-label={(favorite ? "Remove " : "Add ") + station.name + " from favorites"}>{favorite ? "★" : "☆"}</button>
    <span className="listeners">{station.listeners}</span>
    <button className="more-button" aria-label={"More options for " + station.name}>⋮</button>
  </article>;
}

function RadioPhone({ dark, playing, onPlaying }: { dark: boolean; playing: boolean; onPlaying: () => void }) {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>(["Good News"]);
  const [tab, setTab] = useState("Browse");
  const [current, setCurrent] = useState("FM 700 Culture");
  const [stopped, setStopped] = useState(false);
  const filtered = useMemo(() => stations.filter(s => (s.name + " " + s.category + " " + s.country).toLowerCase().includes(query.toLowerCase())), [query]);
  const shown = tab === "Favorite" ? filtered.filter(s => favorites.includes(s.name)) : filtered;
  const toggleFavorite = (name: string) => setFavorites(old => old.includes(name) ? old.filter(item => item !== name) : [...old, name]);
  const selectStation = (name: string) => { setCurrent(name); setStopped(false); if (!playing) onPlaying(); };
  return <section className={"phone " + (dark ? "dark-phone" : "light-phone")} aria-label={dark ? "Dark radio player preview" : "Light radio player preview"}>
    <div className="phone-hero">
      <div className="status-bar"><span>09:00</span><span>▮▮▮ ▰</span></div>
      <div className="phone-tools"><span aria-hidden="true">☰</span><button aria-label="Settings">⚙</button></div>
      <Waveform dark={dark} />
      <div className="headphones" aria-hidden="true"><span>♬</span></div>
      <h2>{current}</h2><p>All&nbsp;&nbsp; Canada</p>
    </div>
    <div className="player-controls">
      <button aria-label="Favorite current station" onClick={() => toggleFavorite(current)}>{favorites.includes(current) ? "★" : "☆"}</button>
      <button className="play-button" aria-label={playing && !stopped ? "Pause radio" : "Play radio"} onClick={() => { setStopped(false); onPlaying(); }}>{playing && !stopped ? "Ⅱ" : "▶"}</button>
      <button aria-label="Stop radio" onClick={() => { setStopped(true); if (playing) onPlaying(); }}>⊗</button>
    </div>
    <div className="library-panel">
      <label className="search-field"><span aria-hidden="true">⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" aria-label="Search radio stations" /></label>
      <div className="station-list">
        {shown.map(station => <StationRow key={station.name} station={station} favorite={favorites.includes(station.name)} onFavorite={() => toggleFavorite(station.name)} onSelect={() => selectStation(station.name)} />)}
        {shown.length === 0 && <p className="empty-state">{tab === "Favorite" ? "No favorites yet. Add a station with the star." : "No stations found. Try another search."}</p>}
      </div>
    </div>
    <nav className="bottom-nav" aria-label="Radio player navigation">
      {[["Share","↗"],["Browse","♫"],["Favorite","☆"],["Recent","◷"]].map(([label, glyph]) => <button key={label} className={tab === label ? "selected" : ""} onClick={() => setTab(label)}><b>{glyph}</b><span>{label}</span></button>)}
    </nav>
  </section>;
}

export default function App() {
  const [playing, setPlaying] = useState(false);
  return <main className="radio-page">
    <section className="brand-column">
      <p className="eyebrow">THE SOUND OF EVERYWHERE</p>
      <h1>Radio Player</h1>
      <div className="palette-group">
        <h3>Light Theme <span aria-hidden="true">☼</span></h3>
        <div className="swatches light-swatches"><i/><i/><i/><i/></div>
      </div>
      <div className="palette-group dark-palette">
        <h3>Dark Theme <span aria-hidden="true">☾</span></h3>
        <div className="swatches dark-swatches"><i/><i/><i/><i/></div>
      </div>
      <p className="tagline">Tune in. Find your frequency.</p>
    </section>
    <section className="phone-previews" aria-label="Light and dark theme previews">
      <RadioPhone dark={false} playing={playing} onPlaying={() => setPlaying(value => !value)} />
      <RadioPhone dark playing={playing} onPlaying={() => setPlaying(value => !value)} />
    </section>
  </main>;
}
