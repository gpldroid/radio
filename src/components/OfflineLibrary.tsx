import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Download, FileAudio, HardDrive, LoaderCircle, Play, Trash2, Upload, WifiOff } from "lucide-react";
import { deleteOfflineTrack, listOfflineTracks, saveOfflineTrack, type OfflineTrack } from "../lib/offline-storage";

type Props = { onPlay: (track: OfflineTrack) => void; activeId: string | null; playing: boolean };
const MAX_FILE_BYTES = 100 * 1024 * 1024;
const ACCEPTED_AUDIO = new Set(["audio/mpeg", "audio/mp3", "audio/mp4", "audio/aac", "audio/ogg", "audio/wav", "audio/x-wav", "audio/flac", "audio/webm", "audio/aiff"]);
const ACCEPTED_EXTENSIONS = /\.(mp3|m4a|aac|ogg|oga|wav|flac|webm|aiff?)$/i;
const formatBytes = (bytes: number) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
const makeId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export default function OfflineLibrary({ onPlay, activeId, playing }: Props) {
  const [tracks, setTracks] = useState<OfflineTrack[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    try { setTracks(await listOfflineTracks()); setError(""); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Offline storage is unavailable."); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  const persist = async (file: Blob, name: string) => {
    if (file.size === 0) throw new Error("The selected audio file is empty.");
    if (file.size > MAX_FILE_BYTES) throw new Error("Files must be 100 MB or smaller.");
    const track: OfflineTrack = { id: makeId(), name: name.trim() || "Untitled audio", size: file.size, createdAt: Date.now(), blob: file };
    await saveOfflineTrack(track);
    await refresh();
  };

  const importFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    setBusy(true); setError("");
    try {
      for (const file of files) {
        if (!ACCEPTED_AUDIO.has(file.type) && !ACCEPTED_EXTENSIONS.test(file.name)) throw new Error(`Unsupported audio format: ${file.name}`);
        await persist(file, file.name.replace(/\.[^.]+$/, ""));
      }
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not import this audio file."); }
    finally { setBusy(false); }
  };

  const downloadAudio = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let parsed: URL;
    try { parsed = new URL(url); } catch { setError("Enter a valid direct audio file URL."); return; }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") { setError("Only HTTP and HTTPS audio URLs are supported."); return; }
    setBusy(true); setProgress(0); setError("");
    try {
      const response = await fetch(parsed.toString());
      if (!response.ok) throw new Error(`Download failed (HTTP ${response.status}).`);
      const type = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      if (!type.startsWith("audio/") && !ACCEPTED_EXTENSIONS.test(parsed.pathname)) throw new Error("The URL did not return a recognized audio file.");
      const total = Number(response.headers.get("content-length") || 0);
      if (total > MAX_FILE_BYTES) throw new Error("Files must be 100 MB or smaller.");
      if (!response.body) {
        const blob = await response.blob();
        await persist(blob, decodeURIComponent(parsed.pathname.split("/").pop() || "Downloaded audio").replace(/\.[^.]+$/, ""));
        setProgress(100);
      } else {
        const reader = response.body.getReader();
        const chunks: Blob[] = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) { received += value.byteLength; if (received > MAX_FILE_BYTES) { await reader.cancel(); throw new Error("Files must be 100 MB or smaller."); } chunks.push(new Blob([value])); if (total > 0) setProgress(Math.min(99, Math.round(received / total * 100))); }
        }
        const blob = new Blob(chunks, { type: type || "application/octet-stream" });
        const fileName = decodeURIComponent(parsed.pathname.split("/").pop() || "Downloaded audio").replace(/\.[^.]+$/, "");
        await persist(blob, fileName);
        setProgress(100);
      }
      setUrl("");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not download this audio file. The host may block cross-origin requests."); }
    finally { setBusy(false); }
  };

  const remove = async (id: string) => {
    try { await deleteOfflineTrack(id); await refresh(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not remove this file."); }
  };

  const totalSize = tracks.reduce((sum, track) => sum + track.size, 0);
  return (
    <section className="offline-library" aria-labelledby="offline-title">
      <div className="offline-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> YOUR DEVICE, YOUR MUSIC</p><h2 id="offline-title">Offline library</h2><p>Keep audio files on this device and listen without a connection.</p></div>
        <div className="offline-storage"><HardDrive size={16} /><span>{tracks.length} files · {formatBytes(totalSize)}</span></div>
      </div>
      <div className="offline-actions">
        <button className="offline-import" type="button" onClick={() => fileRef.current?.click()} disabled={busy}><Upload size={16} /> Import audio files</button>
        <input ref={fileRef} type="file" accept="audio/*,.mp3,.m4a,.aac,.ogg,.wav,.flac,.webm" multiple hidden onChange={importFiles} />
        <form className="offline-download-form" onSubmit={downloadAudio}><input type="url" value={url} onChange={event => setUrl(event.target.value)} placeholder="Direct audio file URL (HTTPS)" aria-label="Direct audio file URL" /><button type="submit" disabled={busy || !url.trim()}><Download size={15} /> Download</button></form>
      </div>
      <p className="offline-hint">Only import or download audio you own or are authorized to store. Live radio streams cannot be saved by this tool.</p>
      {busy && <div className="offline-progress"><LoaderCircle size={15} className="spin-icon" /><span>{progress ? `Saving audio · ${progress}%` : "Preparing audio file..."}</span><div><i style={{ width: `${progress}%` }} /></div></div>}
      {error && <div className="offline-error" role="alert">{error}</div>}
      {tracks.length ? <div className="offline-track-list">{tracks.map(track => <article className="offline-track" key={track.id}><span className="offline-track-icon"><FileAudio size={19} /></span><div className="offline-track-info"><strong title={track.name}>{track.name}</strong><small>{formatBytes(track.size)} · Saved {new Date(track.createdAt).toLocaleDateString()}</small></div><button className="offline-play" type="button" onClick={() => onPlay(track)} aria-label={`Play ${track.name}`}>{activeId === track.id && playing ? <span className="offline-playing">PLAYING</span> : <Play size={16} fill="currentColor" />}</button><button className="offline-delete" type="button" onClick={() => void remove(track.id)} aria-label={`Delete ${track.name}`}><Trash2 size={16} /></button></article>)}</div> : <div className="offline-empty"><WifiOff size={30} /><strong>Your offline library is empty</strong><span>Import an audio file or save a direct audio download to start listening offline.</span></div>}
    </section>
  );
}
