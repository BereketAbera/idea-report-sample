"use client";
import { useEffect, useState } from "react";

type InstallEvent = Event & { prompt: () => Promise<void> };

// Registers the service worker and offers the browser's own install prompt where it exists
// (Android and desktop Chrome). On iPhone the way in is Share, then "Add to Home Screen".
export function Install() {
  const [evt, setEvt] = useState<InstallEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as InstallEvent); };
    const onInstalled = () => { setInstalled(true); setEvt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);
  if (installed) return <span className="text-sm text-muted">Installed</span>;
  if (!evt) return <span className="install-hint">Installable: use your browser&apos;s Install or Add to Home Screen</span>;
  return <button className="btn" onClick={() => evt.prompt()}>Install app</button>;
}
