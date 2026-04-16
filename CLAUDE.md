# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Status

Responsive portfolio website built with vanilla HTML, CSS, and JavaScript (no framework).

## Running Locally

```bash
open index.html        # macOS: open directly in browser
npx serve .            # or serve via local dev server (http://localhost:3000)
```

No build step required — purely static files.

## Stack & Architecture

- **HTML**: Semantic markup with accessible ARIA attributes
- **CSS**: CSS custom properties (design tokens), CSS Grid + Flexbox, mobile-first responsive design
- **JS**: Vanilla ES6+ — no dependencies

## Directory Structure

```
my-portfolio/
├── index.html        # Single-page layout (Hero / Projects / Contact)
├── css/
│   └── style.css     # All styles; design tokens in :root
└── js/
    └── main.js       # Nav toggle, scroll effects, IntersectionObserver, form validation
```

## Key Design Decisions

- **Font**: Pretendard (CDN) + Inter (Google Fonts) fallback
- **Color theme**: Dark navy (`#0f172a`) with indigo accent (`#6366f1`)
- **Animations**: IntersectionObserver-based fade-in (no CSS `animation` on load)
- **Form**: Client-side validation only — no backend; shows success UI after simulated delay
