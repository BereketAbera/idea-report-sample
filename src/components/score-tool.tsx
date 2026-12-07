"use client";
import { useState } from "react";
import { realityScore, shareText, type Score, type ScoreInput } from "@/lib/score";

export function ScoreTool() {
  const [v, setV] = useState<ScoreInput>({ idea: "", budget: 400000, market: "India", customer: "B2C" });
  const [r, setR] = useState<Score | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (v.idea.trim().length < 3) { setErr("Describe the idea in a few words."); setR(null); return; }
    setErr(null); setCopied(false); setR(realityScore(v));
  }
  async function share() {
    if (!r) return;
    try { await navigator.clipboard.writeText(shareText(v, r)); setCopied(true); } catch { setCopied(false); }
  }

  return (
    <section className="hero card" aria-labelledby="score-h">
      <div>
        <p className="eyebrow">Free · 10 seconds</p>
        <h2 id="score-h" className="text-2xl font-semibold tracking-tight">Reality Score</h2>
        <p className="mt-1 text-muted">Type a business idea and get a score out of 100 with one honest line. The full report below is the paid part.</p>
        <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-[10rem_8rem_auto] sm:items-end sm:justify-start">
          <div className="sm:col-span-3">
            <label className="label" htmlFor="idea">Business idea</label>
            <input id="idea" className="field" value={v.idea} onChange={(e) => setV({ ...v, idea: e.target.value })} placeholder="e.g. Mobile cycle repair van for housing societies in Pune" aria-invalid={!!err} aria-describedby={err ? "idea-err" : undefined} />
          </div>
          <div>
            <label className="label" htmlFor="budget">Budget (₹)</label>
            <input id="budget" className="field num" type="number" min={0} step={10000} value={v.budget} onChange={(e) => setV({ ...v, budget: Number(e.target.value) })} />
          </div>
          <div>
            <label className="label" htmlFor="customer">Customer</label>
            <select id="customer" className="field" value={v.customer} onChange={(e) => setV({ ...v, customer: e.target.value as ScoreInput["customer"] })}><option>B2C</option><option>B2B</option></select>
          </div>
          <button className="btn btn-primary" type="submit">Get my score</button>
          {err && <p id="idea-err" role="alert" className="text-sm text-bad sm:col-span-3">{err}</p>}
        </form>
      </div>
      <div className="scorecard" role="status" aria-live="polite">
        {r ? (
          <>
            <p className="scorecard-n num">{r.score}<span>/100</span></p>
            <p className="font-semibold">{r.verdict}</p>
            <p className="mt-1 text-sm text-muted">{r.line}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn" type="button" onClick={share}>{copied ? "Copied" : "Copy share text"}</button>
              <a className="btn btn-primary" href="#report">Unlock the full report</a>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted">Your score card appears here. In this sample the score comes from a few plain rules, not a model.</p>
        )}
      </div>
    </section>
  );
}
