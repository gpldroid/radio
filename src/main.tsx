import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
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

if ("serviceWorker" in navigator) {\n  window.addEventListener("load", () => {\n    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}service-worker.js`).catch(error => {\n      console.warn("Radio Wave offline app shell could not be registered:", error);\n    });\n  });\n}\n\nReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
