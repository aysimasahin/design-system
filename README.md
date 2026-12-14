# Fiat Türkiye Redesign — Design System

A code-based design system built from my self-initiated **Fiat Türkiye website redesign**, turning Figma foundations and components into reusable React components.

🔗 **Live:** https://fiat-design-system.netlify.app

> This is a personal concept project. It is not affiliated with or endorsed by Fiat.

---

## Background

I worked as a UX designer & researcher on the Fiat Türkiye website project (heuristic evaluation, user flow analysis, moderated usability testing). Building on those findings, I designed a self-initiated redesign focused on **electric vehicle buyers**.

This repository is the next step: translating that Figma design into a living, code-based design system, so design decisions live as tokens and components rather than static screens.

## Foundations

All visual decisions are defined as tokens in `tokens.js` and consumed by every component.

### Color
Semantic tokens grouped by role:

| Token | Value |
|---|---|
| `brand/primary` | `#084DA0` |
| `brand/primary-hover` | `#063C7D` |
| `brand/primary-pressed` | `#052F63` |
| `text/on-primary` | `#FFFFFF` |
| `text/default` | `#111827` |
| `text/disabled` | `#9CA3AF` |
| `surface/disabled` | `#E5E7EB` |
| `border/default` | `#D1D5DB` |
| `border/disabled` | `#E5E7EB` |

### Radius
`sm` 8px · `md` 10px · `lg` 12px

### Typography
**Poppins**, with separate mobile and web scales.

| Style | Mobile | Web | Weight |
|---|---|---|---|
| Display | 40px | 96px | Bold |
| H1 | 34px | 64px | Bold |
| H2 | 26px | 48px | SemiBold |
| H3 | 20px | 32px | SemiBold |
| H4 | 18px | 24px | SemiBold |
| Stat | 20px | 32px | Bold |
| Body L | 16px | 20px | Regular |
| Body | 14px | 16px | Regular |
| Label | 13px | 16px | SemiBold |
| Caption | 11px | 13px | Regular |

### Spacing
`xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `2xl` 32 · `3xl` 40 · `4xl` 48 · `5xl` 64 · `6xl` 80 (px)

### Grid & Layout
| | Columns | Margin | Gutter |
|---|---|---|---|
| Web (1440px) | 12 | 80px | 24px |
| Mobile | 4 | 16px | 16px |

## Components

| Component | Variants |
|---|---|
| **Button** | 4 types (Primary, Secondary, Outline, Ghost) × 3 sizes (Large, Medium, Small) × 4 states (Default, Hover, Pressed, Disabled) |
| **Segmented Control** | Model selection (e.g. La Prima / Icon) and powertrain selection (Elektrikli / Hibrit) |
| **Switch** | On / Off × Enabled / Disabled |
| **Color Swatch** | Vehicle color picker with 5 colors; Default and Selected (outer ring) states |

## Tech stack

- React + Vite
- JavaScript (JSX)
- Inline styles fed from `tokens.js` (no CSS framework, so the token layer stays the single source of truth)
- Deployed on Netlify

## Run locally

```bash
npm install
npm run dev
```

---

**Aysima Nesrin Şahin** · Psychologist & UX Designer · [aysimanesrinsahin.com](https://aysimanesrinsahin.com)
