# Idea report: a paid report that stays inside the dashboard

A working sample in Next.js and TypeScript. A four-tab business report (reality check, market math with a profit calculator, execution playbook, ready-to-run ads and scripts) with content locks:

- printing and saving the page are turned off;
- right-click, text selection and copying are turned off inside the report, except the Copy buttons on ads and scripts;
- a live watermark with the viewer's name, email and IP sits behind every tab;
- one active session per account: a second tab takes the session and signs the first one out.

The home page starts with a free Reality Score tool (`src/lib/score.ts`, plain rules with tests) that leads into the report. The sample installs to a phone's home screen (`src/app/manifest.ts`, `public/sw.js`).

`src/lib/economics.ts` holds the calculator's rules, with unit tests. `src/lib/session.ts` holds the single-session rule as a browser can show it; the "How the locks work" page says how each lock works with a database behind it.

```bash
pnpm install
pnpm test
pnpm dev
```

All content is invented for the sample. No model is called, no payment is taken, nothing is stored on a server.
