import { useMemo, useState } from "react";
import { ChevronDown, Heart, Play, Radio, Search, WifiOff } from "lucide-react";
import type { Station } from "../App";

type Props = {
  stations: Station[];
  favorites: Station[];
  selectedId: string | null;
  playing: boolean;
  onPlay: (station: Station) => void;
  onFavorite: (station: Station) => void;
  onDiscover: () => void;
};

export default function OfflineLibrary({ stations, favorites, selectedId, playing, onPlay, onFavorite, onDiscover }: Props) {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [limit, setLimit] = useState(50);
  const [tab, setTab] = useState<"All" | "Favorites">("All");
  const library = useMemo(() => {
    const merged = new Map<string, Station>();
    [...favorites, ...stations].forEach(station => {
      if (station.stationuuid && !merged.has(station.stationuuid)) merged.set(station.stationuuid, station);
    });
    return Array.from(merged.values());
  }, [stations, favorites]);
  const favoriteIds = useMemo(() => new Set(favorites.map(station => station.stationuuid)), [favorites]);
  const countries = useMemo(() => Array.from(new Set(library.map(station => station.country).filter(Boolean))).sort(), [library]);
  const filtered = library.filter(station =>
    (tab === "All" || favoriteIds.has(station.stationuuid)) &&
    (!country || station.country === country) &&
    (!query.trim() || [station.name, station.country, station.tags].some(value => value?.toLowerCase().includes(query.trim().toLowerCase())))
  );

  return (
    <section className="offline-library" aria-labelledby="offline-title">
      <div className="offline-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> YOUR RADIO COLLECTION</p><h2 id="offline-title">Offline library</h2><p>Browse saved radio stations and tune in when connected.</p></div>
        <div className="offline-storage"><Radio size={16} /><span>{library.length} stations</span></div>
      </div>
      <label className="station-search"><Search size={18} /><input value={query} onChange={event => { setQuery(event.target.value); setLimit(50); }} placeholder="Search saved stations..." aria-label="Search library stations" /></label>
      <div className="list-toolbar">
        <div className="tabs">
          <button className={tab === "All" ? "tab active" : "tab"} onClick={() => { setTab("All"); setLimit(50); }}><Radio size={14} /> All stations</button>
          <button className={tab === "Favorites" ? "tab active" : "tab"} onClick={() => { setTab("Favorites"); setLimit(50); }}><Heart size={14} /> Favorites</button>
        </div>
        <div className="select-wrap"><select aria-label="Filter library by country" value={country} onChange={event => { setCountry(event.target.value); setLimit(50); }}><option value="">All countries</option>{countries.map(name => <option key={name} value={name}>{name}</option>)}</select><ChevronDown className="select-chevron" size={14} /></div>
      </div>
      <div className="station-grid">
        {filtered.slice(0, limit).map(station => {
          const active = selectedId === station.stationuuid;
          const favorite = favoriteIds.has(station.stationuuid);
          return <article className={active ? "station-card selected" : "station-card"} key={station.stationuuid}>
            <button className="station-play" onClick={() => onPlay(station)} aria-label={`Play ${station.name}`}><Play size={17} fill="currentColor" /></button>
            <div className="station-info"><strong title={station.name}>{station.name || "Untitled station"}</strong><span>{station.country || "Unknown country"}{station.tags ? ` · ${station.tags.split(",").slice(0, 2).join(", ")}` : ""}</span><small>{active && playing ? "ON AIR" : "SAVED STATION"}</small></div>
            <button className={favorite ? "heart-button saved" : "heart-button"} onClick={() => onFavorite(station)} aria-label={favorite ? "Remove from favorites" : "Add to favorites"} aria-pressed={favorite}><Heart size={17} fill={favorite ? "currentColor" : "none"} /></button>
          </article>;
        })}
      </div>
      {filtered.length > limit && <button className="load-more" onClick={() => setLimit(value => value + 50)}><ChevronDown size={15} /> Show more stations</button>}
      {!filtered.length && <div className="empty-state"><span><WifiOff size={30} /></span><strong>{library.length ? "No matching stations" : "Your radio library is empty"}</strong><p>{library.length ? "Try another search or filter." : "Browse stations while connected to build your library."}</p><button className="load-more" onClick={onDiscover}><Radio size={15} /> Discover stations</button></div>}
      <p className="offline-hint">Station details are stored on this device. An internet connection is required for live playback.</p>
    </section>
  );
}
