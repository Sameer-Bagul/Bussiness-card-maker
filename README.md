<div align="center">

# Cardmaker

**Double-sided digital business cards for developers, engineers, and builders.**  
Design crisp front-and-back contact cards with built-in geometric logos, real scannable QR codes, custom accents, and A4 print-ready `7x` PNG export — right in your browser.

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.3-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Export](https://img.shields.io/badge/Export-7x_A4_Print_PNG-18181b?style=flat-square)

</div>

---

## Why Cardmaker?

Most online card makers look like 2012 print-shop templates or bloated AI landing pages.  
**Cardmaker** is a focused, distraction-free studio built on a quiet proof table (with **Dark & Light** toggle) so **your card** is the only thing grabbing attention.

- **No accounts. No watermarks. No server uploads.** Everything renders and exports locally in your browser.
- **Front & Back together.** Toggle between `Front & Back`, `Front`, or `Back` on a live dotted proof stage.
- **Real, scannable QR codes.** Generated live from your website or a custom destination URL with `qrcode.react`.
- **Print-ready `7x` PNG export.** Choose `2x` (Web), `4x` (HD), or `7x` (**`3640 × 2100 px`** — 300+ DPI even across a full A4 page). Includes a **Square 90° corners on export** toggle (ON by default) so straight-cut print shops never leave white corner gaps.

---

## Card Themes (7 Layouts)

| Theme | Aesthetic | Front | Back |
| :--- | :--- | :--- | :--- |
| **Cyber Neon** | High-contrast dark slate with gradient border & L-brackets | Logo, coordinates badge, `{ /]: ─── > / }` divider, color-coded contact rows | Glowing domain, tagline, GitHub/LinkedIn/Instagram & 4-color bracketed QR |
| **Code Editor** | Matte IDE window chrome with line numbers `01`–`08` | Syntax-highlighted specialties & contact rows with dashed rule | Blue domain, syntax tagline, socials & hairline-framed QR |
| **Obsidian Matte** | Monochrome charcoal letterpress finish | Clean logo, website at top-right, dot-ended hairline rule | Bold domain, muted uppercase tagline, socials & delicate framed QR |
| **Terminal CLI** | `zsh` window chrome with blinking block cursor | `whoami` & `cat contact.env` with accent-highlighted keys | `open <domain>`, socials & accent-bordered QR |
| **Git Commit** | GitHub commit/PR card with verified badge | Branch header, commit hash & `+` diff lines block | `Merged · Open to build` pill, socials & framed QR |
| **Minimal Light** | Warm paper `#fafaf9` typography card | Dark logo, crisp type hierarchy, clean icon contact list | Clean domain, bordered QR code & social handles |
| **VS Code** | Editor frame with activity bar, active tab & status bar | `const card = { ... }` with line numbers & syntax highlighting | `connect.md` tab with logo, socials & QR code |

---

## Built-In SVG Logo Library

Every mark is a clean, scalable inline SVG that automatically adapts to the active theme's color mode (`neon`, `cyan`, `mono`, or `dark`):

- **Hex Cube** — Isometric neural node cube
- **Ribbon S** — Folded geometric ribbon monogram
- **Block S** — Angled cyber-tech stencil mark
- **Code S** — Hexagonal double-line monogram framed in `{ }` braces
- **Mesh S** — Connected node constellation monogram
- **None** — Pure typography layout
- **Custom Upload** — Bring your own PNG, SVG, JPG, or WebP (up to 2 MB, processed locally as a Data URL)

---

## Studio Controls

```text
  [ Theme & Logo ]   →   7 themes, 5 accent palettes, 4 corner radii (Square → Soft),
                         print-safe 90° export toggle, built-in SVG or custom logo
  [ Front ]          →   Name, role, specialties, badge, email, phone, location
  [ Back & QR ]      →   Display website, QR URL override, tagline, GitHub, LinkedIn, Instagram
  [ Proof Stage ]    →   Live preview: Front & Back / Front / Back + Dark/Light toggle
  [ Export ]         →   2x / 4x / 7x PNG (Front, Back, or Both stitched) + Copy JSON
```

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the landing showcase, or jump straight to [http://localhost:3000/create](http://localhost:3000/create) to open the studio.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Build optimized production bundle (static prerendered) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

---

## Project Structure

```text
.
├── app/
│   ├── layout.tsx              # Root layout, Geist fonts & dark toaster
│   ├── globals.css             # Tailwind v4 tokens, dark/light vars & proof grid
│   ├── page.tsx                # Editorial landing page
│   └── create/
│       └── page.tsx            # Studio route (/create)
├── components/
│   ├── CardLogos.tsx           # Scalable SVG logo library
│   ├── CardPreview.tsx         # Unified theme, side & style renderer
│   ├── CardStudio.tsx          # Tabbed editor, live stage & high-DPI PNG exporter
│   ├── LandingShowcase.tsx     # Interactive front/back landing preview
│   ├── SocialIcons.tsx         # Crisp GitHub, LinkedIn & Instagram SVG marks
│   ├── ThemeToggle.tsx         # Dark / Light studio toggle
│   └── templates/
│       ├── CyberNeonCard.tsx
│       ├── CodeEditorCard.tsx
│       ├── ObsidianCard.tsx
│       ├── TerminalCard.tsx
│       ├── GitCommitCard.tsx
│       ├── MinimalCard.tsx
│       └── VSCodeCard.tsx
├── lib/
│   └── card.ts                 # Types, defaults, accents, radii & helpers
├── next.config.ts
├── package.json
└── README.md
```

---

## Export Specs

| Preset | Resolution (per side) | Best For |
| :--- | :--- | :--- |
| **2x** | `1040 × 600 px` | Web, GitHub README, social posts |
| **4x** | `2080 × 1200 px` | HD displays, pitch decks, slides |
| **7x** *(default)* | `3640 × 2100 px` | 300+ DPI printing, even up to full A4 width |

- **Modes:** `Front PNG`, `Back PNG`, or stitched `Front & Back PNG` (reliable `toBlob()` download, web-font awaited, transform-free high-DPI capture).
- **Corners:** `Square 90° corners on export` enabled by default for straight-cut print shops.

---

<div align="center">

Built with Next.js 16.5, React 19, Tailwind CSS v4, and a sharp eye for clean typography.

</div>
