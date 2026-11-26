# GullyRadar

A community‑powered live map built with **Vue 3**, **Vite**, **Leaflet**, **WebRTC** (PeerJS) and a **Google Apps Script** backend.

This repository is prepared for deployment to **GitHub Pages** (`https://Suryasticsai.github.io/gullyradar/`).

## Quick start (local development)
```bash
# Clone the repo (once you push it to GitHub)
git clone https://github.com/Suryasticsai/gullyradar.git
cd gullyradar

# Install dependencies (pnpm is the default package manager)
pnpm install

# Run dev server (HTTPS required for geolocation; localhost works automatically)
pnpm run dev
```

Open `http://localhost:5173` (or the URL shown in the console).

## Deploy to GitHub Pages
1. Ensure the `base` option in `vite.config.js` matches the repository name (`/gullyradar/`).
2. Commit and push all files to the `main` (or `master`) branch.
3. GitHub Actions will build the project and publish the `dist/` folder.
4. In the repository Settings → Pages, set **Source** to `GitHub Actions` (or `gh‑pages` branch if you prefer manual). The site will be available at:
   `https://Suryasticsai.github.io/gullyradar/`.

## Important files
- `vite.config.js` – sets the correct `base` path for GitHub Pages.
- `.github/workflows/deploy.yml` – GitHub Actions workflow that builds and deploys.
- `.gitignore` – excludes `node_modules/`, `dist/`, and local environment files.

## Next steps
- Add the full source code (found in the original GullyRadar repo) under `src/`.
- Configure the Apps Script backend URL in a `.env.production` file (or GitHub Secrets) as `VITE_API_URL`.
- Set `VITE_API_KEY` (shared secret) and `VITE_PEER_HOST` if you change defaults.
- Push the repository and let the CI workflow publish the site.

---
*Scaffold generated on 2026‑11‑26.*