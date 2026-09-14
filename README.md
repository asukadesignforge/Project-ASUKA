# Asuka Designforge — Website (React + Vite)

A one-page site for Asuka Designforge, a UI/UX design studio. Built with React 18
and Vite, with a working dark/light theme toggle (moon/sun icon in the header)
and scroll-reveal animations throughout.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The production files land in `dist/` — upload that folder to any static host
(Vercel, Netlify, GitHub Pages, S3, etc).

## Project structure

```
index.html                 Vite entry HTML, loads Google Fonts
src/
  main.jsx                 React root
  App.jsx                  Assembles all sections, owns theme + scroll state
  index.css                Design tokens (dark & light theme variables), shared utility classes
  assets/
    logo.jpeg               Your uploaded logo
  components/
    Reveal.jsx              Scroll-reveal wrapper (IntersectionObserver)
    Logo.jsx                 Renders the logo, auto-inverted for dark mode
    Header.jsx               Nav, theme toggle, mobile menu
    Hero.jsx                 Headline + CSS-built product mockup visual
    TrustedBy.jsx            Client/collaborator logo strip
    WhatWeDo.jsx              Services, numbered grid
    Portfolio.jsx             Filterable project grid
    StatsBar.jsx               Stats with icons
    VisionMission.jsx          Vision & mission statement + principles
    Process.jsx                 Discover → Deliver step tracker
    Testimonials.jsx             Client quote grid
    ClosingCTA.jsx                 Bold accent-colored CTA banner
    Contact.jsx                     Final contact section
    Footer.jsx                       Footer
```

## Editing content

Nearly every section's copy lives in a small array at the top of its
component file (e.g. `SERVICES` in `WhatWeDo.jsx`, `PROJECTS` in
`Portfolio.jsx`, `TESTIMONIALS` in `Testimonials.jsx`). Edit those arrays to
change the text — the layout updates automatically.

## Theme system

Colors live as CSS variables in `src/index.css`, scoped under
`[data-theme="dark"]` and `[data-theme="light"]`. `App.jsx` sets
`data-theme` on the root div and flips it when the moon/sun button is
clicked. To adjust the accent color, background, or text colors, edit the
variables there — every component reads from the same tokens.

## Notes

- Placeholder project names, testimonials, and stats are included — swap in
  real ones whenever you have them.
- `TrustedBy.jsx` lists names of past projects used elsewhere on the site
  (not real client logos) — replace with actual client names/logos once you
  have permission to display them.
