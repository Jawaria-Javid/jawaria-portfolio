# Jawaria Javid — Portfolio

An interactive portfolio website for **Jawaria Javid**, Managing Director at [SAMUFORGE](https://samuforge.com) and Computer Science student at UET Peshawar.
It's built with plain HTML, CSS and JavaScript, so there's no build step and it runs on GitHub Pages.

## Features
- Clear, credentials-first layout: SAMUFORGE leadership, published research, international internship
- Light / dark mode, remembered between visits
- Experience & education timeline with organisation logos
- Projects you can filter by area, each with a details pop-up
- Skills grouped by category, with official technology logos
- Certifications gallery with full-size viewer, PDF links and Coursera verification links
- Portfolio assistant that answers questions about her work
- Live Peshawar local time, animated highlights, scroll progress and active navigation
- Contact form that opens a pre-filled email, plus copy-email button
- Responsive and accessible (keyboard support, reduced-motion support)

## Structure
```
├── index.html              # Page layout
├── css/style.css           # Styles & themes
├── js/
│   ├── data.js             # ALL CONTENT — edit this to update the site
│   └── main.js             # Interactions & rendering
└── assets/
    ├── images/             # profile.jpg (original), profile-web.jpg, favicon.svg
    ├── documents/          # Jawaria_Javid_CV.pdf
    ├── certificates/
    │   ├── pdf/            # Original certificate PDFs (clearly renamed)
    │   └── previews/       # JPG previews shown on the site
    └── logos/
        ├── tech/           # Language & tool logos (devicon / Simple Icons / Wikimedia)
        └── orgs/           # SAMUFORGE, UET Peshawar, ORIC, OIRRC, Microsoft, Coursera
```

## Updating content
Open `js/data.js` and edit `PROFILE`, `SKILLS`, `TIMELINE`, `PROJECTS` or `CERTIFICATES`.
To add a certificate, put the PDF in `assets/certificates/pdf/` and a preview image in `assets/certificates/previews/`, then add an entry to `CERTIFICATES`.

## Run locally
Open `index.html` in a browser, or run `python -m http.server` and visit http://localhost:8000.

## Deploy (GitHub Pages)
Repository **Settings → Pages → Source: Deploy from a branch → `main` / root**.
The site will be live at `https://jawaria-javid.github.io/jawaria-portfolio/`.

---
Logos are trademarks of their respective owners and are used only to identify technologies and institutions.
