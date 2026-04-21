# Design Brief

## Direction

**Student Result Management System (SRMS)** — Dual-interface education platform with student-facing clean frontend and authoritative admin dashboard, designed for clarity and trust in academic result delivery.

## Tone

Two intentional extremes: Student interface leans clean/minimal with cool tones for clarity and approachability; Admin interface leans dark/professional with vibrant accents for productivity and command.

## Differentiation

Dramatically different visual languages force clear cognitive separation — students navigate a light, serene interface; admins work in a dark, data-rich environment with colorful stat cards for instant pattern recognition.

## Color Palette

### Frontend Light (Student Interface)

| Token      | OKLCH       | Role                        |
| ---------- | ----------- | --------------------------- |
| background | 0.98 0.008  | Cool off-white, airy        |
| foreground | 0.18 0.015  | Deep navy for text clarity  |
| primary    | 0.28 0.15   | Navy blue, trust & authority |
| accent     | 0.6 0.15    | Teal, secondary interaction |
| card       | 1.0 0.004   | Pure white, floating        |
| muted      | 0.94 0.01   | Light grey, disabled states |

### Backend Dark (Admin Interface)

| Token      | OKLCH       | Role                   |
| ---------- | ----------- | ---------------------- |
| background | 0.12 0.01   | Deep charcoal, focus   |
| foreground | 0.92 0.01   | Near-white, readability |
| primary    | 0.75 0.18   | Bright cyan, actions   |
| accent     | 0.7 0.18    | Warm orange, alerts    |
| card       | 0.16 0.015  | Raised dark cards      |
| chart-1    | 0.7 0.2     | Vivid magenta          |
| chart-2    | 0.65 0.22   | Warm amber             |
| chart-3    | 0.6 0.2     | Ocean blue             |

## Typography

- **Display**: Space Grotesk — Modern, geometric, confidence-forward for headings and hero text
- **Body**: General Sans — Neutral sans-serif for readability in data-heavy tables and descriptions
- **Mono**: Geist Mono — Technical clarity for roll IDs, subject codes, and admin UIs
- **Scale**: Hero `text-5xl md:text-6xl font-bold tracking-tight`, h2 `text-3xl font-semibold`, labels `text-sm font-semibold tracking-widest`, body `text-base`

## Elevation & Depth

**Frontend:** Subtle shadows on white cards create floating layering without visual noise; clean borders provide structure.  
**Admin:** Elevated shadows on dark cards + colorful borders distinguish stat zones; dark background creates depth hierarchy.

## Structural Zones

| Zone        | Frontend Treatment           | Admin Treatment                  | Notes                          |
| ----------- | ---------------------------- | -------------------------------- | ------------------------------ |
| Header      | Navy navbar, white text      | Top bar with dark bg, accent bar | Student sees trusted authority; Admin sees status |
| Sidebar     | N/A                          | Dark sidebar, cyan accent items  | Admin navigation is permanent left nav |
| Content     | Light bg, white cards        | Dark bg, colorful stat cards     | Card-based vs dashboard stat grid |
| Footer      | Light grey border, muted txt | Integrated into dark layout      | Minimal in both; admin omitted |

## Spacing & Rhythm

Spacious grid (gap-4, gap-6) for breathing room; responsive padding scales from 4px (sm) to 24px (lg) for micro-spacing; cards use 6px borders and rounded corners for softness.

## Component Patterns

- **Buttons**: Primary navy (student) / cyan (admin), pill-shaped (rounded-md), bold text, hover darkens/brightens with smooth transition
- **Cards**: White bg + subtle border (student) / dark bg + colored border + vivid shadow (admin), consistent 12px radius
- **Tables**: Stripped alternating rows (every 2nd row muted bg), hover highlight, responsive scroll on mobile
- **Badges**: Small caps, semantic colors (success green, warning amber, error red), 2px padding
- **Search**: Navy border-focus for student, cyan border-focus for admin, matching text hierarchy

## Motion

- **Entrance**: Fade-in + 2px slide-up on page load (150ms ease-out) for cards and list items
- **Hover**: Smooth opacity + shadow lift (300ms) on interactive elements, no bounce
- **Loading**: Rotating loader in accent color, 1s spin animation

## Constraints

- **Ban**: No gradients on text, no rainbow palettes, no neon glows
- **Enforce**: All colors from token palette only (no arbitrary Tailwind color), consistent 0.625rem radius
- **Prioritize**: Student clarity > visual richness; Admin data density > decoration

## Signature Detail

**Dual-interface visual split:** Navy navbar anchors student trust; Dark sidebar anchors admin authority. Same app, two distinct experiences that never visually blur into each other.


