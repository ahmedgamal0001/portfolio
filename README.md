# Ali Abo El-Naga — Portfolio

A single-page portfolio for **Ali Abo El-Naga**, Network & IT Engineer.

Built with plain HTML, CSS, and JavaScript — no build step, no dependencies.
Deploy it anywhere that serves static files.

## Files

```
portfolio/
├── index.html                 # page structure & content
├── styles.css                 # all styling
├── script.js                  # nav, reveal animations, network canvas, terminal, form
├── assets/
│   ├── ali.webp               # hero photo (optimized)
│   ├── ali.png                # hero photo (transparent PNG / social preview)
│   ├── Ali-Abo-El-Naga-CV.pdf # downloadable CV
│   └── favicon.svg            # site icon
├── _preview.html              # local desktop preview helper (not needed online)
└── _mobile.html               # local mobile preview helper (not needed online)
```

## Preview locally

```powershell
cd portfolio
python -m http.server 5173
```

Then open <http://127.0.0.1:5173>.

## Deploy

### Option A — Netlify Drop (fastest, free)

1. Go to <https://app.netlify.com/drop>
2. Drag the **portfolio** folder (or the zipped folder) onto the page.
3. You get a live URL like `https://ali-aboenaga.netlify.app` instantly.
4. Sign in to keep the site permanently and rename it.

### Option B — GitHub Pages (free, permanent)

1. Create a repository on GitHub, e.g. `portfolio`.
2. Upload the contents of this folder (not the folder itself) to the repo root.
3. Repository **Settings → Pages → Source: Deploy from a branch → main / (root)**.
4. The site goes live at `https://<username>.github.io/portfolio/`.

> Note: paths are relative, so it also works from a sub-folder.

### Option C — Vercel

```powershell
npx vercel
```

Follow the prompts; choose the `portfolio` folder as the project root.

## Editing content

- **Text / sections** → `index.html`
- **Colors, spacing, layout** → `styles.css` (`:root` holds the color tokens)
- **Contact form** → currently opens the visitor's email app via `mailto:`.
  To collect messages without email, replace the submit handler in `script.js`
  with a service such as Formspree or Netlify Forms.
- **CV** → replace `assets/Ali-Abo-El-Naga-CV.pdf` (keep the same filename).

## Features

- Responsive layout (desktop, tablet, mobile)
- Animated network canvas background
- Interactive terminal in the About section (`help`, `whoami`, `skills`, `contact`…)
- Animated network topology diagram
- Scroll reveal animations, reduced-motion support
- Accessible markup, SEO meta tags, JSON-LD person schema
