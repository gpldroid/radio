import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Headphones, LoaderCircle, Pause, Play, Radio, RadioTower, Volume2 } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { GENRES, type Genre } from "../data/genres";
import "../styles/genres.css";

const RADIO_API = "https://de1.api.radio-browser.info";
const SITE_URL = "https://gpldroid.github.io/radio";

type Station = {
  stationuuid: string;
  name: string;
  country: string;
  countrycode?: string;
  url?: string;
  url_resolved?: string;
  favicon?: string;
  codec?: string;
  bitrate?: number;
  tags?: string;
};

function GenreStructuredData({ genre }: { genre: Genre }) {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: genre.title,
    description: genre.metaDescription,
    mainEntityOfPage: SITE_URL + "/genres/" + genre.slug + "/",
    author: { "@type": "Organization", name: "Radio Wave" },
    publisher: { "@type": "Organization", name: "Radio Wave", url: SITE_URL + "/" },
    about: { "@type": "Thing", name: genre.name + " music" },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Music Genres", item: SITE_URL + "/genres/" },
      { "@type": "ListItem", position: 3, name: genre.name, item: SITE_URL + "/genres/" + genre.slug + "/" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
    </>
  );
}

function GenreCard({ genre }: { genre: Genre }) {
  return (
    <a className="genre-card" href={"/radio/genres/" + genre.slug + "/"} aria-label={"Explore " + genre.name + " music and radio stations"}>
      <span className="genre-card-kicker">GENRE GUIDE</span>
      <span className="genre-card-title">{genre.name}</span>
      <span className="genre-card-copy">{genre.description}</span>
      <span className="genre-card-link">Explore genre <ArrowRight size={15} /></span>
    </a>
  );
}

export function GenresIndexPage({ base = "../" }: { base?: string }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Music Genres and Online Radio Stations",
    description: "Explore music genres, learn about their history and sound, and find live radio stations.",
    url: SITE_URL + "/genres/",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: GENRES.map((genre, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: genre.name,
        url: SITE_URL + "/genres/" + genre.slug + "/",
      })),
    },
  };
  return (
    <main className="genre-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header base={base}>
        <a className="genre-header-link" href={base + "genres/"} aria-current="page">Music genres</a>
        <a className="genre-header-cta" href={base}>Explore live radio <ArrowRight size={15} /></a>
      </Header>
      <section className="genre-hero genre-index-hero">
        <p className="genre-eyebrow"><span /> THE RADIO WAVE MUSIC GUIDE</p>
        <h1>Find your sound.<br /><em>Then tune in.</em></h1>
        <p className="genre-lead">Get to know the music you love, discover styles you have not heard yet, and find radio stations playing them live. Start with a genre guide below.</p>
        <div className="genre-hero-actions">
          <a className="genre-primary-link" href={base}>Listen to live radio <Radio size={16} /></a>
          <span><Headphones size={15} /> Music guides written for curious listeners</span>
        </div>
      </section>
      <section className="genre-index-content" aria-labelledby="genre-list-heading">
        <div className="genre-section-heading">
          <div><p className="genre-eyebrow">EXPLORE BY SOUND</p><h2 id="genre-list-heading">Music genres, explained</h2></div>
          <p>From guitar-driven classics to electronic soundscapes, every guide gives you a place to begin.</p>
        </div>
        <div className="genre-card-grid">{GENRES.map(genre => <GenreCard key={genre.slug} genre={genre} />)}</div>
      </section>
      <section className="genre-bottom-cta">
        <div><p className="genre-eyebrow">KEEP DISCOVERING</p><h2>One world of radio.<br /><em>Thousands of ways to listen.</em></h2></div>
        <a className="genre-primary-link" href={base}>Browse live stations <ArrowRight size={16} /></a>
      </section>
      <Footer base={base} />
    </main>
  );
}

function StationPlayer({ genre, base }: { genre: Genre; base: string }) {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Station | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [audioError, setAudioError] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      tag: genre.radioTag,
      limit: "30",
      order: "clickcount",
      reverse: "true",
      hidebroken: "true",
    });
    fetch(RADIO_API + "/json/stations/search?" + params.toString(), {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    }).then(response => {
      if (!response.ok) throw new Error("Station directory returned " + response.status);
      return response.json() as Promise<Station[]>;
    }).then(items => {
      if (!controller.signal.aborted) setStations(items.filter(item => item.stationuuid && (item.url_resolved || item.url)));
    }).catch(cause => {
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Unable to load stations.");
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => {
      controller.abort();
      audioRef.current?.pause();
    };
  }, [genre.radioTag]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const playStation = async (station: Station) => {
    const audio = audioRef.current;
    const stream = station.url_resolved || station.url;
    if (!audio || !stream) return;
    setSelected(station);
    setAudioError("");
    try {
      if (audio.src !== stream) audio.src = stream;
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setAudioError("This station could not start. Please try another stream.");
    }
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else if (selected) {
      try {
        await audio.play();
        setPlaying(true);
        setAudioError("");
      } catch {
        setAudioError("Playback is unavailable for this station.");
      }
    } else if (stations[0]) {
      await playStation(stations[0]);
    }
  };

  return (
    <section className="genre-stations" id="listen-live" aria-labelledby="genre-stations-title">
      <div className="genre-section-heading">
        <div><p className="genre-eyebrow">LISTEN NOW</p><h2 id="genre-stations-title">{genre.name} radio stations</h2></div>
        <p>Live streams from the Radio Browser directory. Choose a station to start listening.</p>
      </div>
      <audio ref={audioRef} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { if (selected) { setPlaying(false); setAudioError("The selected stream is currently unavailable."); } }} />
      <div className="genre-player-shell">
        <div className="genre-player-now">
          <span className={playing ? "genre-player-disc is-playing" : "genre-player-disc"}><RadioTower size={25} /></span>
          <div><small>{playing ? "NOW ON AIR" : "READY TO PLAY"}</small><strong>{selected?.name || "Choose a " + genre.name + " station"}</strong><span>{selected?.country || "Live radio from around the world"}</span></div>
        </div>
        <div className="genre-player-controls">
          <button type="button" className="genre-play-button" onClick={togglePlayback} aria-label={playing ? "Pause station" : "Play selected station"} disabled={!stations.length && !selected}>
            {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
          </button>
          <label className="genre-volume" aria-label="Player volume"><Volume2 size={16} /><input type="range" min="0" max="1" step="0.01" value={volume} onChange={event => setVolume(Number(event.target.value))} /></label>
        </div>
      </div>
      {audioError && <p className="genre-player-error" role="status">{audioError}</p>}
      {error && <p className="genre-player-error" role="alert">Radio directory: {error}</p>}
      {loading ? <p className="genre-loading"><LoaderCircle size={17} /> Finding live stations...</p> : stations.length ? (
        <div className="genre-station-grid">
          {stations.map((station, index) => (
            <article className={selected?.stationuuid === station.stationuuid ? "genre-station-card selected" : "genre-station-card"} key={station.stationuuid}>
              <button type="button" className="genre-station-play" onClick={() => void playStation(station)} aria-label={"Play " + station.name}>
                {selected?.stationuuid === station.stationuuid && playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
              </button>
              <div className="genre-station-copy"><strong>{station.name || "Untitled station"}</strong><span>{station.country || "International"}{station.codec ? " · " + station.codec : ""}{station.bitrate ? " · " + station.bitrate + " kbps" : ""}</span></div>
              <span className="genre-station-index">{String(index + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
      ) : !error ? <p className="genre-no-stations">No stations are available for this tag right now. Try again later or browse all live stations.</p> : null}
      <a className="genre-all-stations" href={base}>Browse the full radio directory <ArrowRight size={15} /></a>
    </section>
  );
}

export function GenrePage({ genre, base = "../../" }: { genre: Genre; base?: string }) {
  const related = genre.related.map(slug => GENRES.find(item => item.slug === slug)).filter((item): item is Genre => Boolean(item));
  return (
    <main className="genre-site">
      <GenreStructuredData genre={genre} />
      <Header base={base}>
        <a className="genre-header-link" href={base + "genres/"}>All genres</a>
        <a className="genre-header-cta" href={base}>Explore live radio <ArrowRight size={15} /></a>
      </Header>
      <nav className="genre-breadcrumb" aria-label="Breadcrumb"><a href={base}>Home</a><span>/</span><a href={base + "genres/"}>Music genres</a><span>/</span><span aria-current="page">{genre.name}</span></nav>
      <article className="genre-article">
        <header className="genre-hero genre-article-hero">
          <p className="genre-eyebrow"><span /> {genre.eyebrow}</p>
          <h1>{genre.title}</h1>
          <p className="genre-lead">{genre.description} Read the guide, explore related styles and choose a live station below.</p>
          <div className="genre-hero-actions"><a className="genre-primary-link" href="#listen-live">Listen to {genre.name} radio <Radio size={16} /></a><span><Headphones size={15} /> A guide for listeners, not a music theory exam</span></div>
        </header>
        <div className="genre-article-layout">
          <div className="genre-article-main">
            <section className="genre-copy-section"><p className="genre-eyebrow">THE SOUND</p><h2>What is {genre.name.toLowerCase()} music?</h2>{genre.intro.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>
            <section className="genre-copy-section"><p className="genre-eyebrow">WHERE IT BEGAN</p><h2>A short history of {genre.name.toLowerCase()}</h2>{genre.history.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>
            <section className="genre-copy-section"><p className="genre-eyebrow">LISTEN CLOSER</p><h2>The sound and instruments</h2>{genre.sound.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>
            <section className="genre-copy-section"><p className="genre-eyebrow">EXPLORE THE FAMILY</p><h2>Popular {genre.name.toLowerCase()} styles</h2><p>There is more than one way to hear {genre.name.toLowerCase()}. These related styles offer different moods, arrangements and musical traditions:</p><ul className="genre-style-list">{genre.subgenres.map(style => <li key={style}>{style}</li>)}</ul></section>
            <section className="genre-copy-section"><p className="genre-eyebrow">A GOOD PLACE TO START</p><h2>How to explore {genre.name.toLowerCase()} music</h2>{genre.listeningGuide.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>
          </div>
          <aside className="genre-article-aside">
            <div className="genre-aside-card"><p className="genre-eyebrow">IN THIS GUIDE</p><a href="#listen-live">Live {genre.name} radio</a><a href="#genre-faq">Common questions</a><a href="#related-genres">Related genres</a></div>
            <div className="genre-aside-note"><Radio size={20} /><strong>Listen as you explore</strong><p>Find a station that matches your mood and let the music lead you to something new.</p><a href="#listen-live">Find a station <ArrowRight size={14} /></a></div>
          </aside>
        </div>
        <section className="genre-faq-section" id="genre-faq"><p className="genre-eyebrow">QUICK ANSWERS</p><h2>Frequently asked questions about {genre.name.toLowerCase()} music</h2>{genre.faq.map(item => <details className="genre-faq-item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
        <section className="genre-related-section" id="related-genres"><div className="genre-section-heading"><div><p className="genre-eyebrow">FOLLOW YOUR CURIOSITY</p><h2>Explore related genres</h2></div><a href={base + "genres/"}>All music guides <ArrowRight size={15} /></a></div><div className="genre-related-grid">{related.map(item => <a key={item.slug} href={base + "genres/" + item.slug + "/"}><span>{item.name}</span><ArrowRight size={15} /></a>)}</div></section>
      </article>
      <StationPlayer genre={genre} base={base} />
      <Footer base={base} />
    </main>
  );
}
