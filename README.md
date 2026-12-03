# Sk. Ahasan Habib — Personal Portfolio

A fast, fully responsive personal portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no build step. Just open it, or drop the folder onto any static host.

**Role:** Computer Science Student & Software Developer | AI, Machine Learning & Full-Stack Web Development
**GitHub:** [@ahasanhabib237](https://github.com/ahasanhabib237)

---

## ✨ Features

- **Editorial-tech design** — deep obsidian/slate dark mode with warm amber + emerald accents, plus a clean high-contrast light mode.
- **Light / Dark theme toggle** — defaults to the signature dark theme and is remembered across visits via `localStorage`.
- **Dynamic typing effect** in the hero that cycles through roles.
- **Floating Portfolio Chatbot** — a pure Vanilla JS assistant (no API key) that answers visitor questions about education, skills, projects, certifications, and contact, with quick-reply chips, a typing indicator, and full light/dark theming.
- **Sticky navigation** with smooth scrolling, scroll progress bar, active-section highlighting, and a mobile hamburger menu.
- **Scroll-reveal animations** powered by `IntersectionObserver`, plus animated counters and skill bars.
- **Interactive project filter** — All / Web / JavaScript / AI&nbsp;·&nbsp;ML.
- **Contact form** with real-time Vanilla JS validation and toast feedback (front-end only — no backend calls).
- **Accessible** — semantic HTML5, ARIA labels, keyboard-friendly, skip link, and a reduced-motion mode.

---

## 📁 Project Structure

```
portfolio-website/
├── index.html              # All page markup
├── css/
│   └── style.css           # All styles + theming + responsive rules
├── js/
│   └── main.js             # All interactivity (theme, typing, filters, form, …)
├── assets/
│   ├── images/
│   │   └── profile.jpg                     # Profile photo
│   └── certificates/
│       ├── saylor-cs301-certificate.pdf    # Saylor University · CS301
│       └── intellipaat-sql-certificate.pdf # Intellipaat Academy · SQL
└── README.md
```

All paths are **relative**, so the folder works when opened locally, zipped, or deployed anywhere.

---

## 🚀 Run Locally

The simplest way — just open `index.html` in your browser.

For a local server (recommended, so relative paths behave exactly like production):

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve .
```

---

## 🌐 Deploy

### GitHub Pages
1. Create a repo and push this folder's contents (so `index.html` is at the repo root).
2. Repo **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → **Save**.
4. Your site goes live at `https://<username>.github.io/<repo>/`.

### Netlify
- Drag-and-drop the `portfolio-website` folder at [app.netlify.com/drop](https://app.netlify.com/drop), **or** connect the repo (no build command, publish directory `/`).

### Vercel
- `vercel` from the project folder, or import the repo in the dashboard. Framework preset: **Other**. No build step needed.

---

## ✏️ Customization Checklist

Search `index.html` for text in **`[ square brackets ]`** — those are placeholders to fill in. Key spots:

| What | Where |
|------|-------|
| Email address | Set to `skahasan1436@gmail.com` — edit in `index.html` (hero, contact, footer) |
| LinkedIn URL | Set to `linkedin.com/in/ahasan-habib-183166376` — edit in `index.html` |
| Chatbot answers | Edit the `intents` array in the chatbot section of `js/main.js` |
| Degree / University name, session & CGPA, coursework | **Academic Background** (Student ID `251-35-237` and Batch/Section `44-F` are already set) |
| Club / internship role | **Roles & Experience** → placeholder card |
| More certificates | **Certifications & Achievements** — Saylor CS301 and Intellipaat SQL are already populated with verified badges and PDF links; drop new PDFs into `assets/certificates/` and copy a card |
| Project live-demo links | `data-placeholder="true"` links show a "coming soon" toast until you set a real URL |

**Project demo links:** the Memory Game and Snake Game "Live Demo" buttons point to the conventional GitHub Pages URLs (`https://ahasanhabib237.github.io/<repo>/`). Enable GitHub Pages on each repo for those to go live, or edit the URLs in `index.html`.

**Colors & fonts:** edit the CSS custom properties in the `:root` and `:root[data-theme="light"]` blocks at the top of `css/style.css`.

**Roles in the typing effect:** edit the `roles` array near the top of `js/main.js`.

**Profile photo:** replace `assets/images/profile.jpg` (keep the same filename, or update the `src` in `index.html`).

---

Built with HTML, CSS & Vanilla JS.
