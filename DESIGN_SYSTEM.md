# Design System & UI Architecture

## Brand Identity & Palette
- **Primary Emerald**: `#087F5B` (hover `#066346`)
- **Fresh Green Accent**: `#22C55E`
- **Accent Lime**: `#BEF264`
- **Info Blue**: `#2563EB`
- **Warning Amber**: `#EA7317`
- **Critical / Error Red**: `#DC2626` (`#BA1A1A` high-contrast foreground)
- **Light Surface**: `#F8FAFC` canvas / `#FFFFFF` single-elevation hairline card (`1px solid #E2E8F0`)
- **Obsidian Dark Surface**: `#101828` canvas / `#111A2C` card (`1px solid rgba(148, 163, 184, 0.18)`)

## Typography
- **Display Font (`--font-display`)**: `Bricolage Grotesque` (`h1`, `h2`, `.font-display`, `-0.02em` tracking)
- **UI Body Font (`--font-sans`)**: `Plus Jakarta Sans`
- **Numeric & Metric Font (`--font-mono`, `tabular-nums`)**: `IBM Plex Mono` for scores, timers, dates, FSSAI/GS1 codes, module indices, and KPI counters.

## Visual & Layout Discipline
- **Single-Elevation Surfaces**: Cards use 1px structural hairline borders without nested blur stacks or left-stripe `border-l-4` borders.
- **Zero-Pill Metadata**: Technical codes, date labels, and feature indices use crisp monospace labels or structured borders (`rounded-md`/`rounded-lg`) rather than static decorative `rounded-full` pills or colored status dots.
- **Balanced 3-Zone Top Bar (`TopNav.tsx`)**:
  - Left: Geometric leaf brand mark + `Food Quality Identifier`.
  - Center: Single-line primary workspace links (`Home`, `Scanner`, `Dashboard`, `Inventory`, `Storage Guide`, `Methodology`, plus `Admin` for verified admins).
  - Right: Notification bell badge (`#DC2626`), compact language selector, theme toggle, account dropdown (with Expiry Calendar, Scan History, Settings, About, Methodology, PWA install), and mobile drawer.
- **Motion Discipline (`<MotionConfig reducedMotion="user">`)**: GPU-composited transforms and opacity transitions only, `>= 40px–44px` interactive targets, and WCAG 2.2 AA contrast in both Light and Dark themes.
