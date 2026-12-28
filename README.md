# Vaishnavi Chauhan — Portfolio Website

Zero-build, responsive personal portfolio website (with a printable 1-page ATS-friendly resume at `resume.html`).

## Files
- `index.html` — Main portfolio page (Hero, About, Skills, Projects, Education, Contact, Project Details Modal)
- `styles.css` — Light & Dark theme styling, responsive grid, subtle animations
- `script.js` — Theme toggle, skill/project filters, modal content, copy-to-clipboard, and `PROFILE_CONFIG`
- `resume.html` — Matching clean printable resume page (`Print / Save as PDF`)

## Quick Customization (1 minute)
1. Open `script.js` and add your real email in `PROFILE_CONFIG.email`:
   ```js
   const PROFILE_CONFIG = {
     email: "your.email@example.com",
     ...
   };
   ```
   The email card in the Contact section will automatically appear.
2. Open `resume.html` and add your email inside the `<div class="contact-line">`.

## Get a Free Live Public Link (`https://...`)

### Option 1: GitHub Pages (Free, takes ~2 minutes)
1. Create a new public repo on GitHub named **`portfolio`**.
2. Upload all files in this folder (`index.html`, `styles.css`, `script.js`, `resume.html`) to the root of that repo.
3. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / **`/ (root)`** → **Save**
4. After ~1 minute, your live portfolio link will be:
   `https://vaishnavichauhan133734-collab.github.io/portfolio/`

### Option 2: Vercel (Free, drag-or-import)
1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project**, and import the repo.
3. Click **Deploy** (no build command needed). Vercel gives you a fast `https://*.vercel.app` link.
