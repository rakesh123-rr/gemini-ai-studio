---
name: "Tradewell"
description: "Sunlit studio design system for Tradewell, a guild-style local service booking platform for plumbers, electricians, and painters."
---

## Overview

Tradewell connects homeowners and renters with vetted local tradespeople—plumbers, electricians, and painters—through transparent pricing, master craftsperson profiles, fast scheduling, and live job tracking. The visual language is **Sunlit Studio**: warm cream paper surfaces, deep olive and burnt amber accents, architectural 4px–6px corners, crisp 1px hairline borders, and zero drop shadows. The interface feels calm, trustworthy, and grounded in physical craft.

## Colors

The palette pairs a deep forest-olive primary (`#274215` / `#3D5A2A`) with a burnt amber secondary (`#A04100`) on warm sunlit cream surfaces (`#FAFAF2`). Status colors are reserved strictly for live job states, verification badges, and error alerts.

- **Primary:** Deep olive for primary actions, active trade tabs, and verified guild badges.
- **Secondary:** Burnt amber for urgent availability slots, featured craftspeople highlights, and active tracking indicators.
- **Surfaces:** Warm sunlit paper (`#FAFAF2`) stepped outward through `#F4F4ED` and `#EEEEE7` with crisp `#FFFFFF` cards.

```yaml
colors:
  success: "#235D3A"
  warning: "#9A5B00"
  light:
    primary: "#274215"
    on-primary: "#FFFFFF"
    primary-container: "#3D5A2A"
    on-primary-container: "#AED094"
    secondary: "#A04100"
    on-secondary: "#FFFFFF"
    secondary-container: "#FF8340"
    on-secondary-container: "#682800"
    tertiary: "#5B2A49"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#754161"
    on-tertiary-container: "#F5B2D7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAFAF2"
    on-background: "#1A1C18"
    surface: "#FAFAF2"
    surface-dim: "#DADAD3"
    surface-bright: "#FAFAF2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F4ED"
    surface-container: "#EEEEE7"
    surface-container-high: "#E9E9E1"
    surface-container-highest: "#E3E3DC"
    on-surface: "#1A1C18"
    surface-variant: "#E0E4D6"
    on-surface-variant: "#43483E"
    outline: "#74796D"
    outline-variant: "#C4C8BB"
    inverse-surface: "#2F312C"
    inverse-on-surface: "#F1F1EA"
    inverse-primary: "#AED195"
  dark:
    primary: "#AED195"
    on-primary: "#1C370B"
    primary-container: "#3D5A2A"
    on-primary-container: "#AED094"
    secondary: "#FFB693"
    on-secondary: "#562000"
    secondary-container: "#AF4800"
    on-secondary-container: "#FFE2D6"
    tertiary: "#F6B3D8"
    on-tertiary: "#4E203E"
    tertiary-container: "#754161"
    on-tertiary-container: "#F5B2D7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121410"
    on-background: "#E3E3DC"
    surface: "#121410"
    surface-dim: "#121410"
    surface-bright: "#383A35"
    surface-container-lowest: "#0D0F0B"
    surface-container-low: "#1A1C18"
    surface-container: "#1E201C"
    surface-container-high: "#292B26"
    surface-container-highest: "#343531"
    on-surface: "#E3E3DC"
    surface-variant: "#43483E"
    on-surface-variant: "#C4C8BB"
    outline: "#8E9286"
    outline-variant: "#43483E"
    inverse-surface: "#E3E3DC"
    inverse-on-surface: "#2F312C"
    inverse-primary: "#496635"
```

## Typography

**Yrsa** brings editorial warmth and craft authority to display and section headlines. **Bricolage Grotesque** handles all UI controls, navigation, and body copy with crisp legibility. **Source Code Pro** is used for tabular hourly rates, job reference IDs, and live arrival timestamps.

```yaml
typography:
  display-lg:
    fontFamily: "Yrsa"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Yrsa"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Yrsa"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Yrsa"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Yrsa"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Bricolage Grotesque"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Bricolage Grotesque"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Bricolage Grotesque"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Bricolage Grotesque"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Bricolage Grotesque"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Bricolage Grotesque"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Bricolage Grotesque"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Bricolage Grotesque"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Bricolage Grotesque"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop-first **Fixed-Max-Width Grid** (`max-w-7xl`, 1280px) with 24px outer page margins and an 8px base spacing scale (4px half-step for micro-alignments). Browse and profile views use an asymmetric 12-column grid (3–4 columns for filters or summary rails, 8–9 columns for primary content). Booking flows and live tracking use balanced 2-column splits (primary action/timeline on the left, sticky summary/receipt on the right).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

**Zero drop shadows.** Hierarchy is conveyed strictly through tonal surface stepping (`surface` → `surface-container-low` → `surface-container-lowest`) and crisp `1px` hairline borders using `outline-variant`. Interactive cards signal hover by shifting border tone from `outline-variant` to `outline` or `primary`.

## Shapes

Architectural, restrained corner radii (`4px` to `6px`) across all cards, inputs, buttons, and chips. Pills (`9999px`) are reserved exclusively for circular avatars and small status dots.

```yaml
rounded:
  xs: 2px
  sm: 4px
  DEFAULT: 6px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and mechanical. Hover and focus transitions complete in `120ms` (`ease-out`) on border color, background tint, and opacity—never layout geometry. Live tracking progress updates use subtle `200ms` transitions.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Plain-spoken, neighborly, and competent. No marketing hype ("Reimagine", "Seamlessly"). Speak in concrete trade terms: copper repiping, 200A panel upgrade, limewash interior, flat call-out fee.
- **Capitalisation:** Sentence case for all headings, navigation items, buttons, and form labels.
- **Terminology:** Always use "Pro" or "Tradesperson" (never "Vendor" or "Contractor"); "Booking" (never "Order"); "Visit window" (never "Appointment slot").
- **Button and action labels:** Verb-led outcome labels: `Book visit`, `View profile`, `Confirm booking`, `Message pro`, `Update arrival`.
- **Numbers, dates, and units:** Tabular numerals (`tabular-nums`) for all hourly rates (`$95/hr`), ratings (`4.92`), review counts (`148 reviews`), and arrival windows (`Today, 2:00–3:30 PM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
