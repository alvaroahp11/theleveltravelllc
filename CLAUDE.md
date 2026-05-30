# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Static HTML/CSS/JS landing page for **The Level Travel LLC**, a cruise agency founded by Fabiana & Marco. No build step, no framework, no package manager — open `index.html` directly in a browser.

## Architecture

Four source files, all at the root:

| File | Role |
|------|------|
| `index.html` | Single-page layout with all sections |
| `styles.css` | All styles — CSS custom properties drive the entire design system |
| `i18n.js` | Defines `I18N` dictionary and `applyLang(lang)` — must load before `main.js` |
| `main.js` | All interactivity (IIFE); calls `applyLang` on boot and wires every feature |

`images/` holds all photo assets referenced by `index.html`.

## Design system

CSS custom properties in `:root` are the single source of truth for colors and typography:
- Colors: `--navy`, `--navy-800/900`, `--gold`, `--gold-light`, `--cream`, `--ink`, `--muted`
- Fonts: `--serif` (Cormorant Garamond), `--sans` (Mulish), `--script` (Pinyon Script)

## Bilingual (ES/EN)

Every user-visible string lives in `I18N` in `i18n.js`. Elements opt in via:
- `data-i18n="key"` — sets `textContent`
- `data-i18n-ph="key"` — sets `placeholder`
- `data-i18n-opt="key"` — updates `<select>` option labels (value is an array)

Call `applyLang('es'|'en')` to switch. Selected language persists in `localStorage` under key `tlt_lang`.

## Interactive features (main.js)

- **Nav**: adds `.scrolled` class after 40 px scroll
- **Mobile menu**: `.hamburger` toggles `.open` on `.mobile-menu`
- **FAQ accordion**: single-open; sets `ans.style.maxHeight` from `scrollHeight`
- **Reveal animations**: `IntersectionObserver` adds `.in` to `.reveal` elements; delay variants `.d1/.d2/.d3`
- **Lightbox**: triggered by `[data-lightbox]` imgs; uses `data-full` src if present, falls back to `src`
- **Forms**: both the contact form and newsletter form show inline success states (no backend connected)

## Adding content

- **New gallery image**: add `<img data-lightbox src="images/file.jpg" alt="…">` inside `.gallery`
- **New FAQ item**: copy a `.faq` div; add keys to `I18N` for the question/answer pair
- **New language string**: add an entry to `I18N` with `{es:"…", en:"…"}` and reference it via `data-i18n`
- **New destination card**: add a `.dest` div to `.dest-grid`; use `.wide` (spans 2 cols) or `.tall` (spans 2 rows)

## Form backend

The contact form and newsletter currently show a success message without sending data anywhere. To connect them, replace the `e.preventDefault()` handlers in `main.js` with a `fetch` POST to a service like Formspree, or add a `action` attribute to the `<form>` elements.
