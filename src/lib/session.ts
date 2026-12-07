"use client";
// One active session per account, shown with what a browser alone can do: a new tab that signs in
// takes the session, and every other tab is signed out at once. In the product the same rule lives in
// the database (one session id per user, checked on every request) and reaches other devices over a
// realtime channel; see the "How the locks work" page.
const KEY = "idea-report.session";
const CHANNEL = "idea-report.session";

export function claimSession(onLost: () => void): { id: string; release: () => void } {
  const id = Math.random().toString(36).slice(2, 10);
  const ch = new BroadcastChannel(CHANNEL);
  localStorage.setItem(KEY, id);
  ch.postMessage({ claim: id });
  ch.onmessage = (e) => { if (e.data?.claim && e.data.claim !== id) onLost(); };
  return { id, release: () => ch.close() };
}
