# NamoLabs Website

Marketing site for [NamoLabs](https://namolabs.org) — React 19, Vite, TypeScript, Tailwind CSS, GSAP, and Remotion.

## Requirements

- Node.js 20+
- npm 10+

## Setup

```bash
git clone <your-repo-url>
cd namolabs
npm install
```

Optional: copy `.mcp.json.example` to `.mcp.json` for local MCP tooling (not required to run the site).

## Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

Output is written to `dist/`.

## Lint & typecheck

```bash
npm run lint
npx tsc -b
```

## Project structure

```
src/
  components/   # UI, layout, home sections
  pages/        # Route pages
  data/         # Static content (services, products, team, careers)
  remotion/     # Remotion compositions for deliver cards & showcase
public/         # Favicon and static assets
```

## Deploy

Works on any static host (Vercel, Netlify, Cloudflare Pages, etc.). Build command: `npm run build`. Publish directory: `dist`.

## License

Proprietary — NamoLabs. All rights reserved.
