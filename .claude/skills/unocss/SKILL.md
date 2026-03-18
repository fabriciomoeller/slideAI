---
name: unocss
description: Guidelines and best practices for using UnoCSS in the POC Middleware Slidev presentation. Covers colorblind-friendly palette, icon collections (Iconify/Phosphor/Carbon), UnoCSS shortcuts, CSS variables (light/dark), SVG animation classes, and styling conventions.
---

# UnoCSS Skill

Guidance for using UnoCSS and CSS styling in the POC Middleware Slidev presentation (`poc-middleware-slidev/`).

## Project Configuration

Located at `poc-middleware-slidev/uno.config.ts`:
- `presetAttributify` — Utility classes as HTML attributes

Slidev includes `presetWind` (Tailwind-compatible utilities) and `presetIcons` (Iconify) by default.

## Colorblind-Friendly Palette (CRITICAL)

The director is deuteranopic (red-green colorblind). The project uses a strict palette.

| Role | Tailwind class | Hex (light / dark) |
|---|---|---|
| Primary | `blue-400/500` | `#60a5fa` / `#3b82f6` |
| Secondary | `purple-400/500` | `#a78bfa` / `#8b5cf6` |
| Accent (replaces green) | `cyan-400/500` | `#22d3ee` / `#06b6d4` |
| Highlight (replaces orange) | `fuchsia-400/500` | `#e879f9` / `#d946ef` |
| Alert (replaces red) | `pink-400/500` | `#f472b6` / `#ec4899` |
| Neutral | `gray-400/500` | `#94a3b8` / `#64748b` |

### Forbidden Colors
- **NEVER use:** `green-*`, `emerald-*`, `lime-*`, `teal-*` classes
- **NEVER use:** `orange-*`, `amber-*`, `yellow-*` classes
- **NEVER use:** `red-*` classes
- **NEVER use hex:** `#10b981`, `#34d399`, `#6ee7b7` (green family)
- **NEVER use hex:** `#f59e0b`, `#fbbf24` (amber/orange family)
- **NEVER use hex:** `#ef4444`, `#f87171` (red family)

### Background Opacity
Use `0.08–0.12` for semi-transparent backgrounds (e.g., `bg-cyan-500/10`), not `0.03–0.06`.

## UnoCSS Shortcuts

Custom shortcuts defined in `uno.config.ts` — use these instead of writing raw utilities:

### Flow Diagram Containers
| Shortcut | Purpose | Key utilities |
|---|---|---|
| `anim-flow` | Root container for a flow diagram | `relative w-full mx-auto` |
| `anim-seg` | Overlay segment (SVG layer) | `absolute inset-0 z-1 pointer-events-none` |
| `anim-svg` | SVG element inside segment | `w-full h-full` |

### Node Variants
| Shortcut | Purpose | Key utilities |
|---|---|---|
| `anim-node` | Large node (centered vertically) | `absolute top-50% -translate-y-50% rounded-12px font-700 border-2 z-2` |
| `anim-node-sm` | Small node | `absolute rounded-10px font-700 text-11px border-2 z-2 gap-1px` |
| `anim-node-top` | Top-positioned node | `absolute rounded-10px font-700 text-11px border-2 z-2` |

### Step Items (lists with colored left border)
| Shortcut | Purpose | Key utilities |
|---|---|---|
| `step-item` | Standard step | `flex items-center gap-3 py-2 px-4 rounded-[10px] border-l-3` |
| `step-item-sm` | Compact step | Same but `py-1.5` |
| `step-item-xs` | Extra compact | `gap-2 py-1 px-3` |

Usage: combine with `border-l-{color}` for the left accent color.

### Auxiliary
| Shortcut | Purpose |
|---|---|
| `anim-badge` | Absolute-positioned badge (z-3) |
| `anim-sub` | Sub-text inside nodes (8px, opacity-50) |
| `num-badge` | Circular numbered badge |
| `mini-stat` | Compact stat box with border |

## Icons (Iconify)

### Installed Collections
- `ph` (Phosphor) — primary, clean design, ~7500 icons
- `carbon` (IBM) — complementary, tech/infra icons
- `svg-spinners` — CSS-only animated icons

### Syntax
Always use `<span>` with closing tag and `inline-block`:
```html
<span class="i-ph-lightning-fill inline-block text-cyan-400"></span>
<span class="i-carbon-bot text-xl inline-block"></span>
<span class="i-svg-spinners-pulse-3 text-cyan-400 text-[7px] inline-block"></span>
```

**Pattern:** `i-{collection}-{icon-name}`

### Common Icons in This Project

| Concept | Icon class |
|---|---|
| Connection | `i-ph-plugs-connected-fill` |
| Server | `i-carbon-bare-metal-server-02` |
| Warning | `i-ph-warning-diamond-fill` |
| Speed/Lightning | `i-ph-lightning-fill` |
| Shield/Protection | `i-ph-shield-check-fill` |
| Lock/Auth | `i-ph-lock-key-fill` |
| Chart/Monitoring | `i-ph-chart-line-up-fill` |
| Heartbeat/Resilience | `i-ph-heartbeat-fill` |
| AI/Robot | `i-carbon-bot` |
| Gateway/Door | `i-ph-door-open-fill` |
| Target/Scope | `i-ph-crosshair-fill` |
| Rate Limit | `i-ph-gauge-fill` |
| Logging/Search | `i-ph-list-magnifying-glass-fill` |
| Animated pulse dot | `i-svg-spinners-pulse-3` |
| Gear/Worker | `i-ph-gear-six-fill` |
| Paper plane (Pub) | `i-ph-paper-plane-tilt-fill` |
| Check circle | `i-ph-check-circle-fill` |
| X circle | `i-ph-x-circle-fill` |
| Cloud | `i-ph-cloud-fill` |
| Arrows split | `i-ph-arrows-split-fill` |
| Stack (queue) | `i-ph-stack-fill` |

**Icon search:** https://icon-sets.iconify.design/ (filter by `ph`, `carbon`, `svg-spinners`)

## CSS Variables (Light / Dark)

Defined in `style.css` — these drive theming for cards, tooltips, SVG, and badges:

### Card & Layout
| Variable | Light | Dark |
|---|---|---|
| `--card-bg` | `#ffffff` | `rgba(30,41,59,0.6)` |
| `--card-border` | `rgba(148,163,184,0.18)` | `rgba(148,163,184,0.12)` |
| `--card-shadow` | `0 1px 4px rgba(0,0,0,0.06)` | `none` |
| `--accent-bar-bg` | `#f8fafc` | `rgba(30,41,59,0.5)` |

### Tooltip (FlowHintLayer)
| Variable | Light | Dark |
|---|---|---|
| `--hint-bg` | `#ffffff` | `#0f172a` |
| `--hint-text` | `#334155` | `#cbd5e1` |
| `--hint-strong` | `#0f172a` | `#f1f5f9` |
| `--hint-shadow` | `rgba(0,0,0,0.12)` | `rgba(0,0,0,0.8)` |

### SVG Fill & Stroke
| Variable | Light | Dark | Used by |
|---|---|---|---|
| `--fill-blue` | `#2563eb` | `#60a5fa` | `svg-fill-blue` |
| `--fill-cyan` | `#0891b2` | `#22d3ee` | `svg-fill-cyan` |
| `--fill-purple` | `#7c3aed` | `#c4b5fd` | `svg-fill-purple` |
| `--fill-fuchsia` | `#c026d3` | `#e879f9` | `svg-fill-fuchsia` |
| `--fill-pink` | `#a21caf` | `#f472b6` | `svg-fill-pink` |
| `--stroke-slate` | `#475569` | `#64748b` | `svg-stroke-slate` |
| `--line-opacity` | `0.5` | `0.4` | `svg-line` opacity |

## SVG Animation Classes (style.css)

UnoCSS does not process inline SVG elements — these classes are in `style.css`:

### Lines
| Class | Effect |
|---|---|
| `svg-line` | Dashed animated line (forward direction, `dashFlowIn` infinite) |
| `svg-line-return` | Dashed animated line (return direction, `dashFlowReturn` infinite) |

### Stroke Colors
`svg-stroke-blue`, `svg-stroke-purple`, `svg-stroke-cyan`, `svg-stroke-fuchsia`, `svg-stroke-pink`, `svg-stroke-slate`

### Fill Colors (for dots)
`svg-fill-blue`, `svg-fill-purple`, `svg-fill-cyan`, `svg-fill-fuchsia`, `svg-fill-pink`
Each sets `fill` + `color` (used by `drop-shadow` filter).

### Dot Base
| Class | Effect |
|---|---|
| `svg-dot` | Base dot: `opacity: 0`, `drop-shadow(0 0 4px)` glow |

### Node State Animations
| Class | Keyframe | Effect |
|---|---|---|
| `anim-nats-persist` | `natsPersistGlow` | Cyan glow pulse (1.5s infinite) |
| `anim-node-recover` | `nodeRecover` | Pink→cyan color transition (1.2s forwards) |
| `anim-success-pulse` | `successPulse` | Cyan box-shadow pulse (2s infinite) |

### Message Queue (FlowMsgStack)
| Class | Keyframe | Effect |
|---|---|---|
| `msg-bar-in` | `msgBarIn` | Slide in from left (0.45s) |
| `msg-bar-out` | `msgBarOut` | Slide out to right (0.5s) |

### Sync Flow (slide 02 — old pattern)
`anim-sync-ok`, `anim-sync-ok-d1`, `anim-sync-ok-d2`, `anim-sync-err`, `anim-sync-err-text` — staggered dot animations for the current-state slide.

## Card Systems (style.css)

### info-card
Base: `info-card` + variant: `info-card-cyan`, `info-card-fuchsia`, `info-card-blue`, `info-card-pink`
Children: `card-header`, `card-body`

### stat-card
Base: `stat-card` + glow: `stat-glow-cyan`, `stat-glow-blue`, `stat-glow-purple`
Children: `stat-value`, `stat-label`

### mode-card
Base: `mode-card` + variant: `mode-card-cyan`, `mode-card-fuchsia`
Children: `mode-number`, `mode-title`, `mode-desc`, `mode-use`

### comp-panel
Base: `comp-panel` + variant: `comp-panel-pink`, `comp-panel-cyan`
Children: `comp-title`

### rec-card
Base: `rec-card` + variant: `rec-card-cyan`, `rec-card-blue`, `rec-card-purple`
Children: `rec-icon`, `rec-title`, `rec-desc`

### Other
- `result-good` — Cyan-tinted result box
- `result-bad` — Pink-tinted result box
- `accent-bar` + variant: `accent-bar-blue`, `accent-bar-cyan`, `accent-bar-fuchsia`, `accent-bar-purple`, `accent-bar-pink`
- `tech-badge` + variant: `tech-badge-blue`, `tech-badge-purple`, `tech-badge-cyan` (+ `glow-*` for hover glow)
- `s6-message` — Bordered message box (blue accent)

## Utility Classes — Quick Reference

### Standard (presetWind)
```html
<div class="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
  <span class="text-lg font-bold">Value</span>
</div>
```

### Attributify Mode
```html
<button bg="blue-500 hover:blue-700" text="white sm" font="bold" p="y-2 x-4" border="rounded">
  Click Me
</button>
```

## Best Practices
- Be consistent within the same slide — pick utility or attributify, don't mix
- When adding colors, always check against the colorblind palette above
- Use UnoCSS shortcuts (`step-item`, `anim-node`, etc.) instead of raw utilities for flow diagrams
- SVG elements cannot use UnoCSS utilities — use the `svg-*` classes from `style.css`
- When creating new card variants, follow the existing pattern: base class + color variant class
- Use CSS variables (`--card-bg`, `--fill-*`, etc.) for theme-aware colors in custom CSS
