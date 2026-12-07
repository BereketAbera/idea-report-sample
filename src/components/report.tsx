"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { inr, unitEconomics } from "@/lib/economics";
import { idea, kit, legal, playbook, reality, viewer } from "@/lib/report";
import { claimSession } from "@/lib/session";

const TABS = ["Reality check", "Market math", "Execution playbook", "Weapons kit"] as const;
type Blocked = { print: number; save: number; menu: number; copy: number };

export function Report() {
  const [tab, setTab] = useState(0);
  const [blocked, setBlocked] = useState<Blocked>({ print: 0, save: 0, menu: 0, copy: 0 });
  const [toast, setToast] = useState<string | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const release = useRef<() => void>(() => {});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback((text: string) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const signIn = useCallback(() => {
    release.current();
    const s = claimSession(() => setSignedOut(true));
    release.current = s.release;
    setSessionId(s.id);
    setSignedOut(false);
  }, []);

  // Take the session once the page is in the browser (it needs localStorage and a broadcast channel).
  useEffect(() => {
    const s = claimSession(() => setSignedOut(true));
    release.current = s.release;
    const t = setTimeout(() => setSessionId(s.id), 0);
    return () => { clearTimeout(t); s.release(); };
  }, []);

  // Keyboard shortcuts for print and save are stopped here; the print stylesheet covers the browser menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      const k = e.key.toLowerCase();
      if (k === "p") { e.preventDefault(); setBlocked((b) => ({ ...b, print: b.print + 1 })); say("Printing is turned off for this report."); }
      if (k === "s") { e.preventDefault(); setBlocked((b) => ({ ...b, save: b.save + 1 })); say("Saving the page is turned off for this report."); }
    };
    const onBeforePrint = () => setBlocked((b) => ({ ...b, print: b.print + 1 }));
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeprint", onBeforePrint);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("beforeprint", onBeforePrint); };
  }, [say]);

  const stopMenu = (e: React.MouseEvent) => { e.preventDefault(); setBlocked((b) => ({ ...b, menu: b.menu + 1 })); say("The right-click menu is turned off inside the report."); };
  const stopCopy = (e: React.ClipboardEvent) => { e.preventDefault(); setBlocked((b) => ({ ...b, copy: b.copy + 1 })); say("Copying is only allowed with the Copy buttons in the Weapons kit."); };
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); say("Copied."); } catch { say("Your browser blocked the clipboard."); } };

  const mark = `${viewer.name} · ${viewer.email} · ${viewer.ip}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Paid report · {idea.market} · budget {inr(idea.budget)}</p>
          <h1 className="text-3xl font-semibold tracking-tight">{idea.title}</h1>
        </div>
        <p className="who"><span className="who-dot" aria-hidden="true" />Signed in as {viewer.name} · session {sessionId || "…"}</p>
      </div>

      <div className="layout">
        <section className="report card" aria-label="Report" onContextMenu={stopMenu} onCopy={stopCopy}>
          <div className="watermark" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <span key={i}>{mark}</span>)}</div>
          <div role="tablist" aria-label="Report sections" className="tabs">
            {TABS.map((t, i) => (
              <button key={t} role="tab" id={`tab-${i}`} aria-selected={tab === i} aria-controls={`panel-${i}`} tabIndex={tab === i ? 0 : -1} className="tab" onClick={() => setTab(i)}
                onKeyDown={(e) => { if (e.key === "ArrowRight") setTab((tab + 1) % 4); if (e.key === "ArrowLeft") setTab((tab + 3) % 4); }}>
                <span className="tab-n">{i + 1}</span>{t}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="panel">
            {tab === 0 && <Reality />}
            {tab === 1 && <MarketMath />}
            {tab === 2 && <Playbook />}
            {tab === 3 && <Kit copy={copy} />}
          </div>
        </section>

        <aside className="card locks" aria-label="Content locks">
          <h2 className="font-semibold">Content locks, live</h2>
          <p className="mt-1 text-sm text-muted">Try each one. The counters show what this page stopped.</p>
          <ul className="lock-list">
            <li><span>Print (Ctrl or Cmd + P, or the browser menu)</span><b className="num">{blocked.print}</b></li>
            <li><span>Save page (Ctrl or Cmd + S)</span><b className="num">{blocked.save}</b></li>
            <li><span>Right-click inside the report</span><b className="num">{blocked.menu}</b></li>
            <li><span>Select and copy report text</span><b className="num">{blocked.copy}</b></li>
          </ul>
          <div className="lock-note"><b>Watermark</b><p>{mark} is repeated behind every tab, so a screenshot or a phone photo names its source.</p></div>
          <div className="lock-note"><b>One device per account</b><p>Open this page in a second tab. The new tab takes the session and this one is signed out at once.</p>
            <a className="btn mt-2" href="/" target="_blank" rel="noreferrer">Open a second tab</a></div>
        </aside>
      </div>

      <p role="status" className="toast" data-show={toast ? "1" : "0"}>{toast ?? ""}</p>

      {signedOut && (
        <div className="overlay" role="alertdialog" aria-modal="true" aria-labelledby="so-title">
          <div className="card overlay-card">
            <h2 id="so-title" className="text-xl font-semibold">You were signed out here</h2>
            <p className="mt-2 text-muted">This account was opened somewhere else. Only one device can view the report at a time.</p>
            <button className="btn btn-primary mt-4" onClick={signIn} autoFocus>Use this device instead</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Reality() {
  return (
    <div className="grid gap-5 md:grid-cols-[200px_1fr]">
      <div className="score">
        <div className="gauge" style={{ ["--v" as string]: reality.score }}><span className="num">{reality.score}</span></div>
        <p className="mt-2 font-semibold">{reality.verdict}</p>
        <p className="text-sm text-muted">Go or no-go score, out of 100</p>
      </div>
      <div className="space-y-3">
        <h2 className="h">Three market lies, and the bitter truth</h2>
        {reality.lies.map((l) => (
          <div key={l.lie} className="pair"><p className="lie">“{l.lie}”</p><p className="truth">{l.truth}</p></div>
        ))}
        <div className="killer"><p className="label">Number one killer risk</p><p>{reality.killer}</p></div>
      </div>
    </div>
  );
}

function MarketMath() {
  const [v, setV] = useState({ price: 450, unitsPerMonth: 260, variableCost: 140, fixedMonthly: 52000 });
  const r = useMemo(() => unitEconomics({ ...v, budget: idea.budget }), [v]);
  const slider = (key: keyof typeof v, label: string, min: number, max: number, step: number) => (
    <div>
      <div className="flex justify-between"><label className="label" htmlFor={key}>{label}</label><span className="num text-sm">{key === "unitsPerMonth" ? v[key] : inr(v[key])}</span></div>
      <input id={key} type="range" min={min} max={max} step={step} value={v[key]} onChange={(e) => setV({ ...v, [key]: Number(e.target.value) })} className="range" />
    </div>
  );
  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="h">Profit calculator</h2>
          {slider("price", "Price per service", 150, 1200, 10)}
          {slider("unitsPerMonth", "Services per month", 40, 600, 5)}
          {slider("variableCost", "Parts and fuel per service", 40, 600, 10)}
          {slider("fixedMonthly", "Fixed costs per month", 20000, 120000, 1000)}
        </div>
        <div className="grid grid-cols-2 gap-3 self-start">
          <Stat label="Revenue per month" value={inr(r.revenue)} />
          <Stat label="Gross margin" value={`${r.grossMarginPct}%`} />
          <Stat label="Profit per month" value={inr(r.profit)} tone={r.profit > 0 ? "ok" : "bad"} />
          <Stat label="Break-even" value={r.breakevenUnits === null ? "Never" : `${r.breakevenUnits} services`} tone={r.breakevenUnits === null ? "bad" : undefined} />
          <div className="col-span-2"><Stat label={`Months to earn back ${inr(idea.budget)}`} value={r.monthsToRecover === null ? "Not at these numbers" : `${r.monthsToRecover} months`} tone={r.monthsToRecover === null ? "bad" : undefined} /></div>
        </div>
      </div>
      <div>
        <h2 className="h">Licences and tax, {idea.market}</h2>
        <ul className="legal">{legal.map((l) => <li key={l.item}><b>{l.item}</b><span>{l.note}</span></li>)}</ul>
        <p className="mt-2 text-xs text-muted">Sample text for the demo, not legal advice.</p>
      </div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "ok" | "bad" }) {
  return <div className="stat"><p className="label">{label}</p><p className={`num text-xl font-semibold ${tone === "ok" ? "text-ok" : tone === "bad" ? "text-bad" : ""}`}>{value}</p></div>;
}

function Playbook() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h2 className="h">Where the {inr(idea.budget)} goes</h2>
        <ul className="space-y-3">{playbook.budget.map((b) => (
          <li key={b.label}><div className="flex justify-between text-sm"><span>{b.label}</span><span className="num">{inr((idea.budget * b.pct) / 100)} · {b.pct}%</span></div><div className="bar"><i style={{ width: `${b.pct}%` }} /></div></li>
        ))}</ul>
      </div>
      <div>
        <h2 className="h">30-day launch checklist</h2>
        <ol className="space-y-3">{playbook.weeks.map((w) => (
          <li key={w.week}><p className="label">{w.week}</p><ul className="checks">{w.tasks.map((t) => <li key={t}>{t}</li>)}</ul></li>
        ))}</ol>
      </div>
    </div>
  );
}

function Kit({ copy }: { copy: (t: string) => void }) {
  return (
    <div className="space-y-3">
      <h2 className="h">Ready-to-run ads and reel scripts</h2>
      <p className="text-sm text-muted">These are the only texts that can leave the dashboard, one Copy button each.</p>
      {[...kit.ads, ...kit.reels].map((k) => (
        <div key={k.id} className="kit"><div><p className="label">{k.title}</p><p>{k.text}</p></div><button className="btn" onClick={() => copy(k.text)}>Copy</button></div>
      ))}
    </div>
  );
}
