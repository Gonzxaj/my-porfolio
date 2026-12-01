# Portfolio3D

Interactive 3D portfolio (navigable room built with three.js), served at `/3d`. Not linked from the site navigation yet.

## Contents

- `Portfolio3D.jsx`: root component (default export). It is fullscreen (`position: fixed`), so it lives on its own page: `src/pages/3d.astro`, rendered with `client:only="react"` because three.js needs `window`/WebGL.
- `components/`, `hooks/`, `utils/`, `config/`: scene, UI, logic and settings.
- `content/`: experience and projects are read from `src/data/` (shared with the site). `profile.js` reads email, location, GitHub and LinkedIn from the env vars declared in `astro.config.mjs` (`env.schema`).
- `portfolio3d.css`: feature styles. Classes are prefixed `p3d-` to avoid clashing with the site. Tailwind comes from the host.
- Assets in `public/portfolio3d/` (`models/`, `draco/`). Paths live in `config/assets.js`.

## Notes

- The language is fixed to Spanish (`LANG` in `content/index.js`) and the UI strings are hardcoded in Spanish.
- Source models (unoptimized `room.glb`, `person.glb`) and the `gltf-transform` optimize scripts only exist in `~/proyectos/portfolio3D`.
- `three` + drei add several hundred KB of JS plus ~2 MB of models; they only load on `/3d`.
- Local build: Astro needs Node >= 22.23.4. With an older Node, run `bun --bun run build`.
