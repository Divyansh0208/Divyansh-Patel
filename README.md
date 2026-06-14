# Divyansh's Portfolio

> 🚧 **Work in Progress** — actively being built and refined.

A personal portfolio website built with a **Neo-Brutalist aesthetic** — bold, unapologetic, and deliberately raw. Designed to showcase my engineering projects and professional journey through high-contrast visuals, structural typography, and interactive components — no frameworks, no dependencies, just vanilla web.

---

## Table of Contents

- [About](#about)
- [Status](#status)
- [Design Philosophy](#design-philosophy)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Architecture Overview](#architecture-overview)
- [Customization Guide](#customization-guide)
- [Performance Notes](#performance-notes)
- [Browser Support](#browser-support)

---

## About

This is **Divyansh's** personal portfolio — a from-scratch, zero-dependency website built to reflect a distinct engineering identity. The Neo-Brutalist design language was chosen deliberately: raw structure, visible borders, flat shadows, and monospace typography as a statement of craft over convention.

---

## Status

| Area | Status |
|---|---|
| Core layout & structure | ✅ Done |
| Neo-Brutalist styling | ✅ Done |
| Dynamic content injection | ✅ Done |
| Navigation scroll behavior | ✅ Done |
| Entry preloader | ✅ Done |
| Scroll reveal animations | ✅ Done |
| Interactive Journey Map | ✅ Done |
| Project content (`data.js`) | 🚧 In Progress |
| Skills content (`data.js`) | 🚧 In Progress |
| Journey milestones | 🚧 In Progress |
| Mobile responsiveness | 🚧 In Progress |
| Final deployment | ⏳ Pending |

---

## Design Philosophy

Neo-Brutalism in web design embraces:

- **Visibility of structure** — borders, shadows, and layout grids are exposed, not hidden.
- **Raw contrast** — the color palette prioritizes legibility and visual punch over subtlety.
- **Typographic boldness** — monospace fonts and heavy weights signal engineering sensibility.
- **Functional interactivity** — animations exist to guide attention, not decorate.

**Color Palette:**

| Role       | Value               |
|------------|---------------------|
| Background | Off-white `#F5F0E8` |
| Accent     | Deep Crimson `#8B0000` |
| Base       | Black `#0D0D0D`     |
| Shadow     | Flat outward black  |

---

## Features

### Navigation
- **Sticky scroll-hide/show bar** — slides out of view on scroll down, reappears on scroll up.
- Optimized with `requestAnimationFrame` to eliminate UI jitter and unnecessary repaints.

### Entry Preloader
- Manages the initial load transition with a branded entry animation.
- Prevents a flash of unstyled content (FOUC) on first paint.

### Interactive Journey Map
- Custom SVG-path powered map displaying professional milestones.
- Milestone details revealed on hover — a visual career timeline.

### Dynamic Content Injection
- Skills and project cards are rendered entirely via JavaScript from `data.js`.
- Adding or editing content requires only a change to the data file — no HTML edits needed.

### Scroll Reveal Animations
- Uses the native `IntersectionObserver` API to trigger fade-in effects as sections enter the viewport.
- Zero dependency on animation libraries; performant and lightweight.

---

## Project Structure

```
portfolio-project/
├── index.html          # Main structural entry point; semantic HTML skeleton
├── css/
│   └── style.css       # Core Neo-Brutalist styles, layout, and component rules
├── js/
│   ├── main.js         # Core logic: scroll handling, dynamic rendering, interactions
│   └── data.js         # Content config: projects, skills, and journey milestones
└── README.md           # This file
```

### File Responsibilities

**`index.html`**
The structural skeleton. Contains the navigation shell, section containers, and script/style references. Dynamic sections (skills, projects) are intentionally left empty — content is injected at runtime by `main.js`.

**`css/style.css`**
All visual rules. Organized around:
- CSS custom properties for the color palette and spacing scale.
- Flat outward `box-shadow` for the Neo-Brutalist shadow effect.
- Component styles: nav bar, cards, journey map, preloader, and scroll-reveal states.

**`js/data.js`**
The single source of truth for all content. Edit this file to update:
- **Projects** — title, description, tech stack, links.
- **Skills** — name, category, proficiency level.
- **Journey milestones** — role, organization, dates, SVG map coordinates.

**`js/main.js`**
All runtime logic. Responsible for:
- Reading `data.js` and injecting rendered HTML into the DOM.
- Initializing the `IntersectionObserver` for scroll reveal.
- Managing the `requestAnimationFrame`-optimized nav scroll listener.
- Bootstrapping the preloader exit sequence on `DOMContentLoaded`.
- Binding hover events for the SVG journey map.

---

## Getting Started

No build tools, package managers, or runtimes required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/portfolio-project.git
   cd portfolio-project
   ```

2. **Open in your browser:**
   ```bash
   # Direct file open
   open index.html

   # Or use a local dev server (recommended)
   npx serve .
   # or
   python3 -m http.server 8080
   ```

3. No `npm install`, no build step — it just works.

---

## Architecture Overview

### Data Flow

```
data.js  ──►  main.js  ──►  DOM injection  ──►  index.html sections
```

`data.js` defines the content. `main.js` reads it on `DOMContentLoaded` and writes rendered HTML into container elements. The HTML file stays lean; the data layer is trivially editable.

### Scroll Optimization

The nav hide/show effect uses `requestAnimationFrame` to batch DOM writes:

```
scroll event fires
  └─► flag set (no DOM work here)
       └─► requestAnimationFrame callback
            └─► reads scroll position
            └─► toggles nav class (single DOM write per frame)
```

This prevents layout thrashing that causes jitter in naive scroll handlers.

### Scroll Reveal

`IntersectionObserver` watches all `.reveal` elements. When an element crosses the 10% visibility threshold, `is-visible` is added, triggering a CSS transition. The observer then unobserves — it fires exactly once per element.

---

## Customization Guide

### Adding a Project

In `js/data.js`, add to the projects array:

```js
{
  title: "Project Name",
  description: "What this project does.",
  stack: ["Python", "FastAPI", "PostgreSQL"],
  github: "https://github.com/divyansh/project",
  live: "https://live-url.com"  // optional
}
```

### Adding a Skill

```js
{ name: "Rust", category: "Languages", level: "Intermediate" }
```

### Updating the Journey Map

```js
{
  role: "Software Engineer",
  org: "Company Name",
  period: "2023 – Present",
  x: 340,   // SVG x coordinate
  y: 210    // SVG y coordinate
}
```

### Changing the Color Palette

```css
:root {
  --color-bg: #F5F0E8;
  --color-accent: #8B0000;
  --color-base: #0D0D0D;
  --shadow-offset: 4px 4px 0px var(--color-base);
}
```

Changing these four values re-themes the entire site instantly.

---

## Performance Notes

| Concern | Approach |
|---|---|
| Scroll handler cost | `requestAnimationFrame` batching — DOM writes capped at 60fps |
| Reveal animation overhead | `IntersectionObserver` — no scroll listener, fires once per element |
| Initial load transition | Preloader prevents FOUC on first paint |
| Runtime dependencies | Zero — no jQuery, no GSAP, no framework overhead |
| Dynamic rendering cost | All injection happens once on `DOMContentLoaded` |

---

## Browser Support

| Browser | Minimum Version |
|---|---|
| Chrome / Edge | 80+ |
| Firefox | 75+ |
| Safari | 13.1+ |
| Opera | 67+ |

`IntersectionObserver` and `requestAnimationFrame` are baseline in all modern browsers. No polyfills needed.

---

*Built by Divyansh — still cooking.  🔥*
