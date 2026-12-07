const rows = [
  { lock: "No printing", demo: "A print stylesheet hides the report and prints one line instead. Ctrl or Cmd + P is also stopped and counted.", product: "The same, on every report route. Nothing sensitive is in the page's HTML until the session is checked on the server." },
  { lock: "No save, right-click or bulk selection", demo: "Ctrl or Cmd + S and the context menu are stopped inside the report; report text cannot be selected or copied.", product: "The same. The Copy buttons in the Weapons kit are the only way text leaves the page, and each copy can be logged." },
  { lock: "Live watermark", demo: "The viewer's name, email and IP repeat behind every tab. Here they are sample values.", product: "Filled on the server from the signed-in user and the request's IP, so it cannot be edited out in the browser before the page renders." },
  { lock: "One device per account", demo: "A second tab takes the session and signs the first tab out at once, using a broadcast channel between tabs of this browser.", product: "One session id per user in Postgres, checked on every request with row-level security. Signing in writes a new id, and a realtime channel tells the old device to sign out." },
];

export default function HowItWorks() {
  return (
    <article className="space-y-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">How the locks work</h1>
        <p className="mt-2 text-muted">What this sample does in the browser, and what the same lock does in the product with a database behind it.</p>
      </div>
      <div className="card overflow-x-auto p-0">
        <table className="table">
          <thead><tr><th>Lock</th><th>In this sample</th><th>In the product</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.lock}><td className="font-semibold whitespace-nowrap">{r.lock}</td><td>{r.demo}</td><td>{r.product}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="card max-w-3xl">
        <h2 className="font-semibold">The honest limit</h2>
        <p className="mt-1 text-muted">No web page can stop a screenshot or a photo of the screen. These locks remove the easy paths (print, save, copy) and the watermark makes a leaked image name the account it came from. That is the deterrent.</p>
      </div>
      <div className="card max-w-3xl">
        <h2 className="font-semibold">What is real here, and what is sample</h2>
        <p className="mt-1 text-muted">The locks, the tabs, the profit calculator and the free score run as shown; the calculator and the score have unit tests. The free score comes from a few plain rules here, where the product would use a short prompt. The sample installs to a home screen through a web manifest and a small service worker that caches only an offline notice. The report text is written by hand for one invented idea. No model is called, no payment is taken and nothing is stored on a server.</p>
      </div>
    </article>
  );
}
