import React from "react";
import ReactDOM from "react-dom/client";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import { getGenre } from "./data/genres";
import { GenrePage, GenresIndexPage } from "./pages/Genres";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./index.css";

class AppErrorBoundary extends React.Component<React.PropsWithChildren, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Radio app failed to render:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, fontFamily: "sans-serif", background: "#f4f6fc", color: "#20204b" }}>
          <section style={{ maxWidth: 480, textAlign: "center", background: "#fff", padding: 32, borderRadius: 20 }}>
            <h1 style={{ marginTop: 0 }}>Radio Player</h1>
            <p>The app encountered an error while starting.</p>
            <button onClick={() => window.location.reload()} style={{ padding: "10px 18px", border: 0, borderRadius: 10, background: "#5430cb", color: "#fff", cursor: "pointer" }}>Reload page</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register(new URL("service-worker.js", document.baseURI)).catch(error => {
      console.warn("Radio Wave offline app shell could not be registered:", error);
    });
  });
}

const pathname = decodeURIComponent(window.location.pathname).replace(/\\/+$/, "");
const genreSlug = pathname.match(/\\/genres\\/([^/]+)$/)?.[1];
const genre = genreSlug ? getGenre(genreSlug) : undefined;
const isGenresIndex = /\\/genres$/.test(pathname);
const isGenreRoute = Boolean(genre || isGenresIndex);
const routeBase = isGenresIndex ? "../" : genre ? "../../" : "./";
const routeContent = isGenresIndex
  ? <GenresIndexPage base={routeBase} />
  : genre
    ? <GenrePage genre={genre} base={routeBase} />
    : <App />;

const root = document.getElementById("root");
if (!root) throw new Error("The application root element is missing.");

const appTree = <React.StrictMode><AppErrorBoundary>{routeContent}</AppErrorBoundary></React.StrictMode>;
if (isGenreRoute && root.hasChildNodes()) {
  hydrateRoot(root, appTree);
} else {
  ReactDOM.createRoot(root).render(appTree);
}