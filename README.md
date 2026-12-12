# 🌸 Jawaria Javid — Portfolio

A living, interactive portfolio website for **Jawaria Javid**, Managing Director at [SAMUFORGE](https://samuforge.com) and Computer Science student at UET Peshawar.
It's built with plain HTML, CSS and JavaScript, so there's no build step and it runs on GitHub Pages.

## ✨ Features
- Time-aware greeting that also welcomes returning visitors
- Light / dark mode and four accent colours (rose, lavender, peach, mint), remembered between visits
- Typing role animation, floating petals, a cursor sparkle trail and a heart burst when you click the photo
- Animated stat counters, scroll reveal, a scroll progress bar and active nav highlighting
- Skills grid with category tabs and official logos
- Experience & education timeline
- Projects you can filter by category, each with a detail pop-up
- Certificates gallery with a full-size lightbox, PDF links and Coursera verification links
- Guestbook notes and a "send love" heart counter, saved in the visitor's browser
- Live Peshawar local time
- A small built-in chat assistant that answers questions about the portfolio
- Contact form that opens a pre-filled email, plus a copy-email button
- Responsive layout that respects reduced-motion settings

## 📁 Structure
```
├── index.html              # Page layout
├── css/style.css           # Styles & themes
├── js/
│   ├── data.js             # ✏️ ALL CONTENT — edit this to update the site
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

## ✏️ Updating content
Open `js/data.js` and edit `PROFILE`, `SKILLS`, `TIMELINE`, `PROJECTS` or `CERTIFICATES`.
To add a certificate, put the PDF in `assets/certificates/pdf/` and a preview image in `assets/certificates/previews/`, then add an entry to `CERTIFICATES`.

## 🚀 Run locally
Open `index.html` in a browser, or run `python -m http.server` and visit http://localhost:8000.

## 🌐 Deploy (GitHub Pages)
Repository **Settings → Pages → Source: Deploy from a branch → `main` / root**.
The site will be live at `https://jawaria-javid.github.io/jawaria-portfolio/`.

---
Logos are trademarks of their respective owners and are used only to identify technologies and institutions.
