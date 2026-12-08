---
name: Kailash Food Corner Design System
version: 2.0.0
brand: Kailash Food Corner
location: Shop 8, Avani Prasth, TP 9, Sargasan, Gandhinagar, Gujarat 382419
aesthetic: Warm editorial hospitality — tactile print culinary monograph meets neighbourhood Gujarat diner
inspiration:
  - Awwwards Hotel & Restaurant editorial grids, layered framing, and print-ledger menus
  - Context.dev DESIGN.md token specification
colors:
  primary: "#B93822"
  primaryHover: "#9B2C19"
  onPrimary: "#FFFFFF"
  background: "#F5F0E6"
  surface: "#FAF7F2"
  surfaceRaised: "#EAE2D4"
  darkBackground: "#161412"
  darkSurface: "#201D1A"
  darkSurfaceRaised: "#2B2622"
  textPrimary: "#1D1915"
  textSecondary: "#554D43"
  textMuted: "#6B6256"
  textOnDark: "#F4EFE6"
  textOnDarkSecondary: "#C5BCB0"
  textOnDarkMuted: "#9A9084"
  vegGreen: "#236B42"
  amberGold: "#D49B38"
  swiggyBrand: "#C44900"
  swiggyBrandHover: "#a63d00"
  zomatoBrand: "#C41C29"
  zomatoBrandHover: "#a31520"
  hairlineLight: "rgba(29, 25, 21, 0.11)"
  hairlineStrong: "rgba(29, 25, 21, 0.20)"
  hairlineDark: "rgba(244, 239, 230, 0.13)"
  dialogScrim: "rgba(0, 0, 0, 0.45)"
  dialogStage: "#0e0c0a"
  errorTintBg: "rgba(185, 28, 28, 0.08)"
  errorTintBorder: "rgba(185, 28, 28, 0.25)"
  warnText: "#7c4700"
  warnBg: "rgba(185, 56, 22, 0.07)"
typography:
  display: "Newsreader"
  sans: "Instrument Sans"
  mono: "JetBrains Mono"
  scale:
    heroDisplay: "clamp(2.65rem, 5.8vw, 4.5rem) / 1.03 / -0.025em / 400"
    pageTitle: "clamp(2.25rem, 4.6vw, 3.6rem) / 1.06 / -0.02em / 400"
    sectionHeading: "clamp(1.85rem, 3.4vw, 2.75rem) / 1.1 / -0.018em / 400"
    cardTitle: "1.25rem / 1.25 / -0.01em / 500"
    lede: "1.0625rem–1.125rem / 1.65 / 0 / 400"
    body: "1rem / 1.55 / 0 / 400"
    meta: "0.8125rem–0.875rem / 1.4 / 0.01em / 500"
spacing:
  unit: 4
  xs: 8
  sm: 16
  md: 32
  lg: 56
  xl: 88
  containerMax: 1240
radius:
  sm: 4
  md: 8
  lg: 12
  xl: 18
motion:
  easing: "cubic-bezier(0.22, 1, 0.36, 1)"
  fast: "150ms"
  medium: "240ms"
  slow: "420ms"
---

# DESIGN.md — Kailash Food Corner

## 1. Visual Direction & Hospitality Character

**Summary:** A warm, editorial hospitality website for **Kailash Food Corner** in Sargasan, Gandhinagar. Inspired by Awwwards *Hotel & Restaurant* showcases, the interface replaces generic SaaS card templates with print-inspired culinary ledger lines, numbered editorial chapters (`01`, `02`, `03`), layered architectural photography, and warm tactile neutrals anchored by roasted chili terracotta and deep espresso charcoal.

**Material World:**
- **Warm Stone & Parchment (`#F5F0E6` / `#FAF7F2`)**: Paper-like warmth reminiscent of printed dine-in menus and ceramic dinnerware.
- **Oiled Wood & Espresso Charcoal (`#161412`)**: Deep contrast staging for kitchen flame reels, reviews, and primary conversion bands.
- **Kashmiri Chili Terracotta (`#B93822`)**: Single brand accent matching the official Kailash chef-hat crest (`#B93822` + `#FFFFFF`, contrast `5.75:1`).
- **Botanical Veg Green (`#236B42`) & Saffron Brass (`#D49B38`)**: Reserved exclusively for pure-vegetarian indicators, live open-sitting dots, and rating stars.

---

## 2. Color Tokens & Contrast Rules

| Token | Value | Role | Contrast Notes |
| --- | --- | --- | --- |
| `--bg` | `#F5F0E6` | Primary parchment canvas | Base page background |
| `--surface` | `#FAF7F2` | Elevated panels & photo mats | Subtle 1-step surface lift |
| `--surface-raised` | `#EAE2D4` | Hover states & form fields | Warm stone tint |
| `--bg-dark` | `#161412` | Kitchen reels, CTA band & footer | Deep charcoal hospitality contrast |
| `--surface-dark` | `#201D1A` | Dark cards & dialog surfaces | Hairline-separated dark layer |
| `--ink` | `#1D1915` | Primary text on light | >14:1 on `#F5F0E6` |
| `--ink-secondary` | `#554D43` | Paragraphs & descriptions | >6.8:1 on `#F5F0E6` |
| `--ink-muted` | `#6B6256` | Meta indices & captions | >4.9:1 on `#F5F0E6` |
| `--accent` | `#B93822` | Primary CTAs & active chapter index | 5.75:1 with `#FFFFFF` |
| `--swiggy` | `#C44900` | Swiggy external delivery CTA | 4.88:1 with `#FFFFFF` |
| `--zomato` | `#C41C29` | Zomato external delivery CTA | 5.92:1 with `#FFFFFF` |
| `--veg` | `#236B42` | Pure-veg indicators & open dot | >6.0:1 on `#FAF7F2` |
| `--hairline` | `rgba(29, 25, 21, 0.11)` | Editorial ledger dividers | Quiet 1px architectural rule |

---

## 3. Typography System

- **Display Serif (`Newsreader`)**: Used for hero headlines (`clamp(2.65rem, 5.8vw, 4.5rem)`), section titles, pull quotes, and large score figures (`4.7`). Weights `400` and `500` only — never `700+` or italic emphasis inside headlines.
- **Interface Sans (`Instrument Sans`)**: Used for navigation, buttons, body copy (`16px`, line-height `1.55`), dish titles in compact ledgers, and form inputs. Sentence case everywhere; no wide-tracked uppercase eyebrows.
- **Monospace Figures (`JetBrains Mono`)**: Used strictly for editorial chapter indices (`01`–`14`), reel durations (`0:32`), and item counters (`114 dishes`). Phone numbers and `₹` prices stay in `Instrument Sans` with `font-variant-numeric: tabular-nums` so columns align cleanly without stretching.

---

## 4. Layout & Awwwards Hospitality Patterns

### 4.1 Editorial Header (`72px`)
- Sticky single-row architectural bar with `1px` bottom hairline and `backdrop-filter: blur(12px)`.
- Left: Official transparent Kailash logo badge (`44×44`) + `Kailash Food Corner` / `Sargasan · Gandhinagar`.
- Center: Five navigation links (`Home`, `Menu`, `About`, `Gallery`, `Contact`) with clean active surface pill.
- Right: Direct phone link (`+91 88667 76864`) + primary `Reserve a table` CTA.

### 4.2 Layered Split Editorial Hero
- **Left Column**: Live IST sitting status badge (`OpenStatusBadge`), large `Newsreader` headline (`Pure vegetarian comfort food in Sargasan`), concise 2-line description, primary/secondary CTA pair (`Explore the menu`, `Reserve a table`), Swiggy/Zomato delivery CTAs (`Order on Swiggy`, `Order on Zomato`), and hairline-separated verified metadata (`4.7 · 132 Google reviews`, `Free delivery in TP 9`, `Beside HDFC Bank, Avani Prasth`).
- **Right Column (Layered Framing)**: Primary wide dining room photograph framed cleanly in a `18px` radius mat, layered with an overlapping bottom-left **editorial inset frame** (showing the physical table menu booklet) and a crisp bottom-right **quick-access dish plaque** (`Punjabi Thali from ₹100`, `Mumbai Pav Bhaji from ₹120`).

### 4.3 Print-Ledger Menu Architecture (`/menu` & Home Highlights)
- Replace boxy uniform cards with **hairline-separated culinary ledger rows** (`border-top: 1px solid var(--hairline)`).
- Each row aligns dish title left, crisp `₹` price right in `tabular-nums`, and compact dietary/bestseller chips below, shifting softly to `--surface` on hover.
- Category chapters use sticky editorial headers (`01 Salads & Papad` through `14 Vegetable Sabji`) paired with live dish search (`<search>`), `All` / `Bestsellers` / `Customisable` filters, and sticky horizontal category jumps.

### 4.4 Numbered Specials & Kitchen Cinema
- **Curated House Plates (`01`–`04`)**: Asymmetric-feeling 4-column editorial showcase displaying the owner's promotional flyers (`Punjabi Thali`, `Mumbai-Style Pav Bhaji`, `Half Sabji & 1 kg Packs`, `Wok-Tossed Chinese & Soups`) with subtle inner-image scale on hover (`scale(1.03)` clipped to the media box).
- **Kitchen & Dining Reels (`#161412` section)**: Dark hospitality contrast band housing the 4 vertical `9:14` video reels with crisp poster thumbnails and a native `<dialog>` modal player (`preload="none"` until opened).

### 4.5 High-Contrast Conversion Band (`.cta-band`)
- Deep charcoal `#161412` rounded `18px` anchor panel pairing dine-in booking (`Request a table`, direct phone `+91 88667 76864`) with Swiggy and Zomato delivery buttons.

---

## 5. Motion, Accessibility & Guardrails

- **Easing & Timing**: Single curve `cubic-bezier(0.22, 1, 0.36, 1)`. Feedback transitions `150ms`; image zoom `420ms`; entrance rise `8px` under `@media (prefers-reduced-motion: no-preference)` only.
- **Compositor-Only**: Animate only `color`, `background-color`, `border-color`, `opacity`, `box-shadow`, and `transform`. Never animate layout dimensions (`width`, `height`, `top`, `left`).
- **Touch & Focus**: Minimum `44×44px` hit areas, `2px` `--accent` focus-visible rings with `3px` offset, `inert` background when mobile navigation drawer opens, and `Esc`/backdrop close on native `<dialog>` lightboxes.
- **Anti-Patterns Forbidden**: No purple/violet gradients, no glowing pills, no emojis as UI icons, no uppercase letter-spaced eyebrows, no exclamation hype, no parallax scroll traps.
