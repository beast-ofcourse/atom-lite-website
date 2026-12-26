---
name: Atom-lite Website
description: A kraft card-catalogue identity for a local-first coding agent
colors:
  kraft: "#e7dcc3"
  kraft-deep: "#ded0b2"
  card: "#efe6d0"
  ink: "#211e1a"
  ink-soft: "#484236"
  stamp: "#8c2f22"
  rule: "rgba(33, 30, 26, 0.24)"
  rule-soft: "rgba(33, 30, 26, 0.13)"
  wash-soft: "rgba(255, 255, 255, 0.35)"
  wash-lighter: "rgba(255, 255, 255, 0.4)"
  ink-hover: "#332e26"
  card-hover: "#fff8e8"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "clamp(3.1rem, 6vw, 5.1rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.12em"
  headline:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "2.1rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  subtitle:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
  lead:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.14rem"
    lineHeight: 1.65
  prose:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.05rem"
    lineHeight: 1.6
  small:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.94rem"
    lineHeight: 1.65
  caption:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.82rem"
  note:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.78rem"
  micro:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
  micro-xs:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.64rem"
  micro-sm:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.66rem"
  micro-mini:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.6rem"
  nano:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.62rem"
  feature-title:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "clamp(1.4rem, 2.2vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  feature-title-wide:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    fontWeight: 800
  faq-question:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "1.1rem"
    fontWeight: 600
  doc-aside-title:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "1.2rem"
  not-found-title:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3.4rem)"
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.9rem"
  diagram-label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
  diagram-note:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11px"
  diagram-title:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "15px"
  pitch:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "1.32rem"
  doc-title:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "2.2rem"
  doc-title-max:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "3.2rem"
  chapter-max:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "3.6rem"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  pill: "999px"
spacing:
  sp-1: "4px"
  sp-2: "8px"
  sp-3: "12px"
  sp-4: "16px"
  sp-5: "24px"
  sp-6: "32px"
  sp-7: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.sm}"
    padding: "15px 17px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.card}"
    rounded: "{rounded.sm}"
    padding: "15px 17px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "15px 17px"
  card-catalogue:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "clamp(26px, 3.4vw, 54px)"
  terminal-capture:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.md}"
    padding: "10px"
---

# Design System: Atom-lite Website

## Overview

**Creative North Star: "The Catalogue Drawer."**

The site is an open archive drawer, not a marketing funnel. Warm kraft stock
is the ground and the card faces; deep charcoal ink carries every word; one
signal-red rubber stamp marks the front slip and nothing else. The interface
borrows the grammar of a library card catalogue — linked index rows, ruled
leaves, a stamped call number — and makes the install command the front
card's working action.

The front of the drawer holds two artefacts: the stamped install slip on the
left and, filed beside it, the real Atom-lite terminal startup screen (a dark
capture of the TUI, kept as the product actually renders it rather than a
simulated terminal). Below the fold the drawer becomes ruled catalogue leaves:
the small-core diagram, the twelve built-in tools, provider profiles, the real
session recording, the optional browser surface, and the docs.

Content is deliberately factual: the product's own README voice, real captures,
a real terminal recording, and no invented social proof. The personality is
precise, handmade, and unsentimental. Density is moderate: one chapter per
screen, generous separation between chapters, tight groups inside a card. The
WebGL layer draws faint kozo fibre and press grain on the ground; it is
material, not decoration, and rests under reduced motion.

**Key Characteristics:**

- Kraft ground and card stock, one signal red reserved for the stamp and markers
- Display grotesk with real weight, monospace for commands, dates, and labels
- Ruled catalogue leaves with small corner radii and soft, offset shadows
- One orchestrated GSAP entrance, scroll-triggered reveals, and a drawn diagram
- Real product captures only — the TUI capture is the actual image, never a
  renamed or recreated terminal
- No fabricated claims or testimonials

## Colors

A warm paper palette with a single ink-red accent.

### Primary
- **Signal Stamp** (#8c2f22): the active-state mark on the install slip, the
  copier status, diagram markers, tool numbers, and the circular LOCAL FIRST
  stamp. Its rarity is the point.

### Neutral
- **Kraft Ground** (#e7dcc3): the page field and the shader's base; the hero's
  paper.
- **Deep Kraft** (#ded0b2): the architecture diagram's core and the footer field.
- **Card Stock** (#efe6d0): the install slip, documentation sheet, and diagram
  ground.
- **Ink** (#211e1a): all headings, commands, primary actions, and the frame
  around the terminal capture.
- **Ink Soft** (#484236): secondary copy, metadata, and labels.
- **Hairline** (rgba(33, 30, 26, 0.24)): rules, borders, and dividers.

The terminal capture keeps the product's own TUI palette inside the image
(#1e1e2e ground, #cdd6f4 text, #989eb6 muted text, #94e2d5 mint, #f9e2af
mode, #a6e3a1 ready). It is product evidence, not a site colour source.

### Named Rules
**The One Stamp Rule.** Signal red appears only on an active state, an
identifier, or a marker. It never becomes a large fill or a background wash.

**The Ink Rule.** Contrast comes from ink weight, not from adding colour to
secondary text; secondary copy is tinted from the same charcoal hue.

## Typography

**Display Font:** Bricolage Grotesque (with Georgia fallback), self-hosted
**Body Font:** Geist (with system-ui fallback), self-hosted
**Label Font:** Geist Mono (with ui-monospace fallback), self-hosted

**Character:** A characterful grotesk sets the product name and chapter titles
with tight tracking; a quiet grotesk carries prose; a workhorse mono carries
commands, catalogue metadata, and labels. Mono is functional, never a costume
for "technical".

### Hierarchy
- **Display** (800, clamp 3.1–5.1rem, 0.94): product name.
- **Headline** (800, clamp 2.1–3.6rem, 1.04): chapter titles.
- **Title** (600–700, 1.1–1.5rem): FAQ questions, provider names, diagram core.
- **Body** (400, 1rem/1.5, lede 1.65): copy, capped near 64ch.
- **Label** (400–700, 0.7–0.78rem, tracked 0.05–0.15em): metadata, field
  labels, tool index.

### Named Rules
**The Label Rule.** Uppercase mono is for catalogue metadata only, never for
an eyebrow above a heading. The heading carries its own weight.

## Layout

A 1440px-max stage splits into a 1.04 / 0.96 grid: the stamped install slip
on the left (max 640px), the framed TUI capture on the right (max 620px).
Equal left and right content edges are held by `.chapter-wrap` and
`.docs-body`. Long-page chapters are one screen tall at 1440×900, each with a
single heading and one idea.

Docs use a 260px navigation rail beside a 780px paper sheet. The rail is
sticky on desktop and wraps into a horizontal list at 920px; the single-column
breakpoint is 920px, with a second compaction at 560px. No horizontal overflow
is allowed at 390px or 320px.

## Elevation & Depth

Depth is physical but restrained: cards lift off the paper with a soft,
offset shadow and a hairline edge. No glass, no glow, no zero-offset coloured
halos. The ground itself is textured by the WebGL paper shader; cards are not.

### Shadow Vocabulary
- **Install slip** (`0 18px 42px rgba(33, 30, 26, 0.13)`): the front card.
- **Terminal frame** (`0 18px 42px rgba(33, 30, 26, 0.16)`): the TUI capture.
- **Provider card** (`0 10px 24px rgba(33, 30, 26, 0.08)`): small filed cards.
- **Browser capture** (`0 16px 36px rgba(33, 30, 26, 0.12)`): the two web UI shots.
- **Document sheet** (`0 16px 40px rgba(33, 30, 26, 0.1)`): the docs paper.

### Named Rules
**The Border-or-Shadow Rule.** A surface takes a hairline border *or* a soft
shadow for its edge, never a heavy border stacked under a soft shadow.

## Shapes

Corners are small because paper stock is cut, not moulded: 3px on commands
and cards, 4px on the install slip, terminal frame, browser shots, and document
sheet, 2px on inner captures and tiny controls. The recurring silhouettes are
the ruled index row, the circular stamp, the rectangular diagram node, and the
framed terminal capture. No organic clip paths and no many-vertex polygons.

## Components

### Buttons
- **Shape:** 3px radius, 15px 17px padding.
- **Primary:** ink ground, card stock text; the install command is a working
  copy control, not a decorative link.
- **Hover / Focus:** primary darkens to #332e26; a 2px signal-red focus ring
  sits 3px outside the control; active presses down 1px.
- **Secondary:** transparent with a dashed hairline border and ink text.
- **Copied state:** the copy icon becomes a drawn check mark and the status
  line confirms the copy.

### Install Slip
- Card-stock ground, 4px radius, ink text, clamped padding.
- Carries the product name, one-line pitch, mechanism paragraph, both install
  commands, the CATALOGUE 001 call number, and the rotated LOCAL FIRST stamp.

### Terminal Capture
- The real Atom-lite TUI startup capture at `/assets/Atom-lite-tui.png`
  (1490×876), inside a 10px ink frame with a soft offset shadow.
- No overlay, no fake prompt, no animation on the capture; the TUI is the
  product's own.
- Caption below: `TUI · startup screen` in mono uppercase.

### Feature Sheet
- A two-column ruled ledger of eight statements, bordered by hairlines rather
  than shadowed cards; the first and last rows span both columns.
- Headings are display-weight with a small signal-red square marker; detail is
  Geist ink-soft with mono code chips.

### Chapter Diagram
- Hand-set SVG boxes joined by ruled lines; nodes animate in staggered while
  the four connectors draw with `DrawSVGPlugin`.
- Collapses to a ruled list at 560px.

### Tool Index and Provider Cards
- Ten ruled index rows (number, mono name, purpose) for the built-in tools.
- Three provider cards for OpenAI-compatible, Ollama, and Gemini profiles.

### Session Recording
- Real `demo-session.mp4` in an ink frame, `preload="none"`, poster frame
  extracted from the recording, with an accessible label.
- Never autoplays.

### Browser Gallery
- Two real captures of the `--serve` web UI, dark and light themes, each in an
  ink frame with a mono caption (`Dark theme` / `Real capture`).

### FAQ and Footer
- Native `<details>` with a drawn plus marker that rotates to a cross when
  open.
- Footer carries the brand mark, tagline, Documentation / GitHub / npm links,
  the version / licence / Node baseline, and the live npm total downloads
  count (fetched from `/api/npm-downloads`, tabular numerals, never hardcoded).

### Documentation
- Top bar: atom-orbit mark and wordmark left, Docs and GitHub right.
- Docs rail: mono links; signal-red left border on hover; clamped document
  sheet with ruled sections, mono code blocks, and previous/next pager.

## Motion

- **Hero entrance:** one GSAP timeline (`expo.out`) lifts the top bar, install
  slip, rule, stamp, and tool strip from an already-visible state.
- **Paper shader:** WebGL kozo fibre and press grain at half resolution; pauses
  when the tab is hidden and draws a still frame under reduced motion.
- **Scroll reveals:** GSAP `ScrollTrigger` with `once: true`; staggered tool
  rows, provider cards, browser captures, closing command, and a DrawSVG
  diagram.
- **Micro feedback:** hover lifts provider cards 2px; the copy icon swaps to
  a drawn check; FAQ markers rotate when a question opens.
- **Reduced motion:** every GSAP timeline is created inside
  `gsap.matchMedia()` and returned early when `prefers-reduced-motion`
  matches; CSS also collapses transitions and animations.
- **Performance:** only transforms, opacity, and SVG stroke are animated;
  `ScrollTrigger` and `DrawSVGPlugin` clean up through `mm.revert()`.

## Do's and Don'ts

### Do:
- **Do** keep the install command as the unmistakable primary action in the
  first viewport.
- **Do** use real product captures and label them honestly.
- **Do** keep every control keyboard-reachable and every motion additive from
  an already-visible state.
- **Do** honour `prefers-reduced-motion` across GSAP and the shader.

### Don't:
- **Don't** replace the real TUI capture with a simulated or recreated terminal.
- **Don't** add testimonials, customer counts, pricing, or other claims the
  repository cannot support.
- **Don't** invent a production domain; `NEXT_PUBLIC_SITE_URL` is the only
  canonical source.
- **Don't** use gradient text, glass decoration, hard offset shadows, or
  emoji as icons.
- **Don't** let signal red become a large fill or a background wash.
