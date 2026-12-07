#!/bin/sh
# Gates, then a production deploy. Usage: pnpm ship   (first time: pnpm ship <vercel-project-name>)
set -e
pnpm lint && pnpm typecheck && pnpm test && pnpm build
if [ ! -d .vercel ]; then
  [ -n "$1" ] || { echo "First deploy: pnpm ship <project-name> (a neutral name; never the client's)"; exit 1; }
  vercel link --yes --project "$1" --scope bereketaberas-projects
fi
vercel deploy --prod --yes
