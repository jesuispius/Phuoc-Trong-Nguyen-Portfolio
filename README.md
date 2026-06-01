# Phuoc Nguyen — Portfolio

A personal portfolio for **Phuoc Nguyen**, Software Engineer. Dark editorial-tech
aesthetic with an electric-lime accent: a big bottom-anchored portrait, a serif
`PHUOC / NGUYEN` nameplate overlapping the lower-left, fine grid lines, subtle
grain, and a set of motion touches (cursor glow, scroll reveals, parallax tilt,
magnetic buttons, an infinite skills marquee).

Built with **Create React App** (React 18). The design started as an HTML/CSS/JS
prototype and was rebuilt here as a responsive, component-driven React app.

## Quick start

```bash
npm install
npm start      # dev server — http://localhost:3000/Phuoc-Trong-Nguyen-Portfolio
npm run build  # optimized production bundle in build/
npm run deploy # build + publish to GitHub Pages (gh-pages)
```

> The app is served under the `/Phuoc-Trong-Nguyen-Portfolio/` base path (set by
> the `homepage` field in `package.json` for GitHub Pages). Change `homepage` if
> you host it elsewhere.

## Editing content

All copy lives in one place — **[`src/data/content.js`](src/data/content.js)**.
Components render from this data, so updating text, jobs, projects, skills, or
links never requires touching markup.

Strings support a small inline-markup syntax (parsed by
[`src/utils/richText.jsx`](src/utils/richText.jsx)), which can be nested:

| Token            | Renders as                  | Use for              |
| ---------------- | --------------------------- | -------------------- |
| `[[hl:…]]`       | `<span class="hl">`         | brush highlight      |
| `[[accent:…]]`   | `<span class="accent">`     | accent-colored text  |
| `[[white:…]]`    | `<span class="text-white">` | forced white         |
| `[[muted:…]]`    | `<span class="muted">`      | muted text           |
| `[[b:…]]`        | `<b>`                       | bold emphasis        |

## Theming

Design tokens (colors, fonts, spacing) are CSS custom properties in
**[`src/styles/variables.css`](src/styles/variables.css)**. To re-theme the whole
site, change a single token — e.g. `--accent` swaps the accent color everywhere.

## Project structure

```
src/
  data/content.js        Single source of truth for all copy
  utils/richText.jsx     Inline-markup parser ([[hl:…]], [[accent:…]], …)
  styles/
    variables.css        Design tokens (change --accent to re-theme)
    global.css           Base styles, reveal animation, grain, shared .btn/.tag/.hl
  hooks/                 Reusable behavior (see below)
  components/            One folder per UI piece, with co-located CSS
    Reveal, SectionHead, Tags, CustomCursor   ← reusable primitives
    Nav, Hero, Marquee, About, Experience, Work,
    Projects, Skills, SoftSkills, Education, Contact, Footer
  App.jsx                Composes the page
  index.js               Entry point
public/portrait via src/assets/portrait.png (bundled by webpack)
```

### Hooks

| Hook                | Responsibility                                            |
| ------------------- | --------------------------------------------------------- |
| `useReveal`         | Scroll-reveal via `IntersectionObserver` (one-shot)       |
| `useActiveSection`  | Highlights the nav link for the section in view           |
| `useScrolled`       | Condensed/blurred nav after scrolling past a threshold    |
| `useGreeting`       | Cycles the hero greeting (Hello → Xin chào → Bonjour)     |
| `useTilt`           | Hero mouse-parallax via `--px`/`--py` custom properties   |
| `useMagnetic`       | Magnetic pull on CTAs toward the cursor                   |
| `useSpotlight`      | Cursor-following radial spotlight inside work cards        |
| `useSmoothAnchors`  | Smooth in-page `#` scrolling with a fixed-nav offset      |
| `useMediaPrefs`     | Reports `fine` pointer + `reduceMotion` to gate effects   |

## Accessibility & motion

- All motion-heavy effects respect `prefers-reduced-motion`.
- The custom cursor and parallax/magnetic effects are disabled on touch /
  coarse pointers (native cursor restored).
- Layout is responsive from large desktop down to small phones; multi-column
  sections collapse to single columns and the nav becomes a hamburger menu
  below 860px.

## Sections

Hero → Skills marquee → About → Experience → Selected Work → Projects →
Skills (node tree) → Soft Skills → Education → Contact → Footer.

## Deployment

Publishes to GitHub Pages via the `gh-pages` package:

```bash
npm run deploy
```

This runs `npm run build` (`predeploy`) and pushes `build/` to the `gh-pages`
branch.
