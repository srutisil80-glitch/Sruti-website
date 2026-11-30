# Sruti Sil Portfolio

A static portfolio website with a browser-local admin demo.

## Project structure

- `index.html` — portfolio home page and content sections
- `pages/` — legacy section URLs that redirect to anchors on the home page
- `admin/` — admin login and management pages
- `assets/css/` — portfolio and admin styles
- `assets/js/` — portfolio, data-store, and admin scripts
- `assets/images/` — profile and project images
- `assets/Sruti-Sil-Bioinformatics-Resume.pdf` — downloadable resume

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. For example, from this folder:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

The admin demo credentials are `khushi` / `sruti1207`. Admin data is stored in the browser's local storage; this front-end-only login is not suitable for protecting sensitive data or production administration.

## Deploy

Publish this folder as the site root with GitHub Pages or another static host. Keep `index.html` at that published root so relative links to `assets/`, `pages/`, and `admin/` resolve correctly. No build step is required.
