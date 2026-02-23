# SubTrackr

> **Detektif Keuangan Pribadi yang Tidak Pernah Tidur.**

A high-conversion landing page for **SubTrackr** — a personal finance tool that tracks, manages, and alerts you before silent subscription charges drain your account. Built as a portfolio project showcasing modern dark FinTech UI/UX design.

---

## Preview

![SubTrackr Hero](https://placehold.co/1200x630/080808/39FF14?text=SubTrackr+Preview)

> **Dark mode · Electric Neon Green · Single-column conversion layout**  
> Inspired by the design language of Revolut and Apple Card.

---

## Features

### Landing Page Sections

| Section | Description |
|---|---|
| **Hero** | Headline + CSS phone mockup with live-animated notification cards |
| **Problem Statement** | "Subscription Trap™" framing with animated stat counters |
| **Calculator** | Interactive slider that estimates annual subscription leakage |
| **Key Features** | Three product feature cards (Autodetect / 24h Warning / One-Click Cancel) |
| **Donut Chart** | Animated SVG breakdown of subscription spend categories |
| **Social Proof** | Testimonials with savings amounts + lead magnet PDF banner |
| **Waitlist CTA** | Email capture with simulated position ranking + referral share flow |

### JavaScript Modules (`assets/js/main.js`)

- **Scroll Reveal** — `IntersectionObserver`-powered fade-up animations
- **Live Counter** — Realistic waitlist counter that increments at random intervals
- **Stat Counters** — Animated count-up with Rupiah / percentage formatting
- **Calculator** — Real-time slider driving monthly cost, annual cost, and savings bar
- **Donut Chart** — Staggered SVG segment draw-in on scroll entry
- **Waitlist Form** — Email validation, simulated submission, rank assignment
- **Referral System** — WhatsApp share + clipboard copy with fallback
- **Micro-interactions** — `moneyLeak` shake animation on hover over any price amount
- **Parallax Glow** — Subtle mouse-follow radial glow in the hero (respects `prefers-reduced-motion`)
- **Smooth Scroll** — Anchor links with fixed-navbar offset compensation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Vanilla CSS (custom properties, `clamp()`, Grid, Flexbox) |
| Scripting | Vanilla JavaScript (ES2020+, no framework) |
| Icons | [Lucide Icons](https://lucide.dev) — stroke-based UI icons |
| Brand Icons | [Simple Icons](https://simpleicons.org) — Netflix, Spotify, Figma logos |
| Fonts | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings) · [Inter](https://fonts.google.com/specimen/Inter) (body) via Google Fonts |

**Zero build tools. Zero dependencies. Zero frameworks.** Open `index.html` directly in any browser.

---

## Project Structure

```
SubTrackr/
├── index.html          # Full landing page (612 lines)
└── assets/
    ├── css/
    │   └── style.css   # Design system + all component styles
    └── js/
        └── main.js     # All interactive behaviour (13 modules)
```

---

## Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--green` | `#39FF14` | Primary actions, highlights, savings |
| `--bg` | `#080808` | Page background |
| `--surface` | `#111111` | Card backgrounds |
| `--red` | `#FF4444` | Danger amounts, warnings |
| `--blue` | `#00B4FF` | Secondary data visualization |
| `--text` | `#F0F0F0` | Primary text |
| `--text-dim` | `#999999` | Secondary text |

### Typography

- **Headings:** Space Grotesk — 800 weight, tight letter-spacing (`-0.04em`)
- **Body:** Inter — 400/500/600 weights, 1.65 line-height

### Key CSS Patterns

- All spacing via `clamp()` for fluid responsive scaling
- CSS custom properties scoped to `:root` for full theme consistency
- `moneyLeak` keyframe — price amounts jitter on hover, stop on mouse-out
- `pulse-glow` keyframe — breathing box-shadow on primary CTAs
- Scroll reveal via `.reveal` + `.revealed` class toggling

---

## Getting Started

No installation required.

```bash
# Clone the repo
git clone https://github.com/FxBad/SubTrackr.git

# Open in browser
cd SubTrackr
start index.html       # Windows
open index.html        # macOS
xdg-open index.html    # Linux
```

Or serve locally for full CDN icon support:

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then visit `http://localhost:8080`.

---

## Copywriting Concept

- **Positioning:** Full control over the *Subscription Economy*
- **Tone:** Honest, relatable, slightly provocative about financial waste
- **Target:** Millennials / Gen Z with 5+ active digital subscriptions
- **Hook:** *"The Subscription Trap™"* — death by a thousand small charges

---

## License

MIT © 2026 [FxBad](https://github.com/FxBad)
