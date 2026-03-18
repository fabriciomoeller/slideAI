---
name: slidev
description: Expert rules for editing Slidev presentations — Vue components (FlowNode, FlowDot, FlowBadge, FlowMsgStack, ScenarioFlow), animations, SVG diagrams, v-click patterns, and common slide layouts.
---

# Skill: Slidev Presentation Expert

You are an expert in Slidev presentations. Use these rules when editing or creating slides in this project.

## Project Structure

- `slides.md` — Main index file (links to individual slide files via `src:`)
- `slides/` — Individual slide files (`01-titulo.md` to `13-recomendacao.md`)
- `style.css` — Global CSS styles (cards, animations, SVG classes, light/dark vars)
- `uno.config.ts` — UnoCSS shortcuts (anim-flow, step-item, mini-stat, etc.)
- `components/` — Vue components auto-imported by Slidev (8 components)
- `global-top.vue` — Global wrapper that renders FlowHintLayer on all slides
- `public/` — Static assets (images, logos)

## Vue Components

### FlowNode — Diagram node box
**Props:** `label` (required), `sub`, `icon`, `subIcon`, `color` (cyan/fuchsia/pink/blue/purple/slate), `position` (predefined or custom), `size` (top/sm), `pulse`, `persist`, `recover`, `hint`
**Slots:** `#left`, `#right` (for FlowMsgStack or other content)
**Predefined positions:** `nats`, `worker`, `eme4-top`, `eme4-bottom` (absolute offsets)
**Hint tooltip:** Pass `hint="<strong>Title</strong><br>Description"` — FlowHintLayer picks it up via `data-hint`
```html
<FlowNode label="NATS" sub="JetStream" icon="i-ph-lightning-fill" color="cyan"
  position="nats" persist hint="<strong>NATS</strong><br>Mensageria assíncrona" />
```

### FlowDot — Animated dot following SVG path
**Props:** `d` (SVG path string), `color`, `duration`, `delay`, `loop` (default true), `r` (radius)
**Technique:** CSS `offset-path` with `followPath` keyframe
```html
<FlowDot d="M60,70 L280,70" color="cyan" :duration="2" :delay="0.3" />
```

### FlowBadge — Floating label over diagrams
**Props:** `text`, `icon`, `color` (cyan/fuchsia/pink/blue/purple/slate), `position` (absolute CSS string), `bordered`, `pulse`, `size` (xs/sm)
```html
<FlowBadge text="Pub" icon="i-ph-paper-plane-tilt-fill" color="cyan" position="top: 2px; left: 140px" />
```

### FlowMsgStack — Message queue bar visualization
**Props:** `clicks` (bind to `$clicks`), `fillAt`, `drainAt` (click thresholds), `side` (left/right), `color`
**Usage:** Inside FlowNode slots to show messages accumulating/draining
```html
<FlowNode label="NATS" color="cyan">
  <template #right>
    <FlowMsgStack :clicks="$clicks" :fill-at="1" :drain-at="3" side="right" color="cyan" />
  </template>
</FlowNode>
```

### ScenarioFlow — Container for flow diagrams
**Purpose:** Wrapper with v-motion fade-in (opacity 0→1, 600ms, 200ms delay)
```html
<ScenarioFlow>
  <FlowNode ... />
  <div class="anim-seg">
    <svg class="anim-svg" viewBox="0 0 580 140">
      <line ... class="svg-line svg-stroke-cyan"/>
      <FlowDot d="M..." color="cyan" :duration="2" />
    </svg>
  </div>
  <FlowBadge ... />
</ScenarioFlow>
```

### DecoShapes — Background decorative shapes
**Props:** `opacity`, dark/light stroke colors
**Usage:** Place at top of slide for subtle background texture
```html
<DecoShapes opacity="0.10" />
```

### FlowHintLayer — Global tooltip system
**How it works:** Already mounted globally via `global-top.vue`. Any element with `data-hint` attribute shows a tooltip on hover. FlowNode's `hint` prop sets this automatically.
**Manual usage (non-FlowNode elements):**
```html
<div data-hint="<strong>Title</strong><br>Description" data-hint-color="#22d3ee">
  Hover me
</div>
```

### VisaoEstrategica — Strategic roadmap SVG
**Purpose:** Full SVG component showing 3-phase evolution timeline (POC → Expansion → AI)
**Animation:** 18 cascading `.a1`–`.a18` classes with staggered fadeIn delays
**Usage:** Self-contained, used only in `12-visao-estrategica.md`

## Critical Rules

### HTML in Vue Templates
- **NEVER use self-closing `<div />`** — Vue template compiler rejects it
- Use `<span class="..."></span>` for inline elements (icons, badges)
- Self-closing is ONLY valid for Vue components: `<FlowNode />`, `<FlowDot />`, `<v-click />`

### SVG Inside Slides
- **CRITICAL: NEVER leave blank lines inside `<svg>` tags** — Slidev's Markdown parser treats them as paragraph separators, wrapping content in `<pre><code>` and breaking rendering
- **NEVER put HTML comments (`<!-- -->`) inside `<svg>` tags** — same issue
- Keep all SVG children tightly packed with no empty lines between elements
- Always use `viewBox` and explicit dimensions or CSS classes on SVGs
- For animated diagrams, prefer FlowDot component over manual `<circle>` keyframes

### Color Palette and Icons
See skill `unocss` for the colorblind-friendly palette and icon reference.
**Key rule:** NEVER use `green-*`, `orange-*`, `red-*` classes (director is colorblind).

### Entrance Animations — NEVER use CSS @keyframes, ALWAYS use v-motion
- **CRITICAL: NEVER use CSS `animation` classes (e.g., `anim-slide-up`, `anim-fade-in`, `anim-scale-in`, `anim-bounce-scale`) for one-shot entrance animations.** Slidev pre-renders slides in the DOM before they become visible, so CSS `@keyframes` animations fire on mount — by the time the user navigates to the slide, the animation has already completed and is invisible.
- **ALWAYS use `v-motion` directives** for entrance animations. `v-motion` is lifecycle-aware: it triggers `:enter` when the slide becomes active, or when `v-click` reveals the element.
- **CSS `animation` is ONLY acceptable for infinite/looping effects** (e.g., `glow-pulse`, `cursor-blink`, `circle-pulse`) that repeat continuously — these don't need to "play on entrance".

**Correct pattern — entrance with v-motion:**
```html
<!-- Slide-up entrance -->
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}">

<!-- Scale entrance -->
<div v-motion :initial="{opacity:0, scale:0.8}" :enter="{opacity:1, scale:1, transition:{duration:350}}">

<!-- Slide from left -->
<div v-motion :initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0, transition:{duration:400}}">

<!-- With v-click (v-click OUTSIDE, v-motion INSIDE) -->
<v-click>
<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{duration:400}}">
  Content
</div>
</v-click>

<!-- Line/bar growing (scaleX with transform-origin) -->
<div v-motion :initial="{scaleX:0}" :enter="{scaleX:1, transition:{duration:1000}}"
  style="transform-origin: left">
</div>

<!-- Staggered delays -->
<div v-motion :initial="{opacity:0, scale:0}" :enter="{opacity:1, scale:1, transition:{delay:200, duration:300}}">
```

**Wrong pattern — CSS animation (BROKEN in Slidev):**
```html
<!-- DON'T: animation fires on DOM mount, not on slide enter -->
<div class="anim-slide-up">Content</div>
<div class="anim-fade-in" style="animation-delay: 0.3s">Content</div>
```

**Quick reference — CSS animation → v-motion conversion:**
| CSS class (broken) | v-motion equivalent |
|---|---|
| `anim-slide-up` | `:initial="{opacity:0, y:20}" :enter="{opacity:1, y:0}"` |
| `anim-slide-down` | `:initial="{opacity:0, y:-20}" :enter="{opacity:1, y:0}"` |
| `anim-slide-right` | `:initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0}"` |
| `anim-slide-left` | `:initial="{opacity:0, x:30}" :enter="{opacity:1, x:0}"` |
| `anim-fade-in` | `:initial="{opacity:0}" :enter="{opacity:1}"` |
| `anim-scale-in` | `:initial="{opacity:0, scale:0.8}" :enter="{opacity:1, scale:1}"` |
| `anim-bounce-scale` | `:initial="{opacity:0, scale:0}" :enter="{opacity:1, scale:1}"` |
| `anim-line-grow` | `:initial="{scaleX:0}" :enter="{scaleX:1}"` + `style="transform-origin:left"` |
| `anim-line-grow-v` | `:initial="{scaleY:0}" :enter="{scaleY:1}"` + `style="transform-origin:top"` |

## Animations

### v-click (sequential reveal)
```html
<v-click>
  <div>Content appears on click</div>
</v-click>

<!-- Multiple items revealed one by one -->
<v-clicks>
  <div>First click</div>
  <div>Second click</div>
</v-clicks>
```

#### v-clicks with `depth` and `every`
```html
<!-- Nested lists: depth controls how many levels get animated -->
<v-clicks depth="2">

- Item 1
  - Item 1.1
  - Item 1.2
- Item 2
  - Item 2.1

</v-clicks>

<!-- Show N items per click instead of 1 -->
<v-clicks every="2">

- Item 1.1
- Item 1.2
- Item 2.1
- Item 2.2

</v-clicks>
```

#### v-click with relative offsets (`'+1'`)
Use `'+N'` for relative click counts — useful for ranges that auto-adjust when you add/remove clicks:
```html
<!-- Shows for exactly 1 click, then hides -->
<div v-click="['+1', '+1']">Appears for 1 click only</div>

<!-- Equivalent to v-click.hide but with explicit range -->
<div v-click.hide="[2, 4]">Hidden at clicks 2 and 3</div>
```

### v-after (appear with previous)
Makes element visible at the **same click** as the previous `v-click`, without incrementing the click counter:
```html
<div v-click>Hello</div>
<div v-after>World</div>  <!-- appears together with Hello -->
```

### v-click.hide (hide on click)
**CRITICAL**: Prefer `v-click.hide="N"` over `v-click="[0, N]"` — ranges can be unreliable for initial visibility.
```html
<!-- Visible by default, hides at click 1 -->
<div v-click.hide="1">Disappears on click 1</div>
```

### v-click + v-click.hide (swap elements)
The most powerful pattern — hide one and show another at the same click:
```html
<div v-click.hide="1" class="node-healthy">EME4 1 online</div>
<div v-click="1" class="node-error">EME4 1 erro 500</div>
```

### v-switch (complex visibility)
```html
<v-switch>
  <template #1>Show at click 1, hide at click 2</template>
  <template #2>Show at click 2, hide at click 5</template>
  <template #5-7>Show at click 5, hide at click 7</template>
</v-switch>
```

### v-mark (inline visual markers — Rough Notation)
Applies hand-drawn style annotations to text (underline, circle, box, highlight, etc.). Powered by Rough Notation library:
```html
<!-- Simple usage with modifier -->
<span v-mark.underline.orange>texto destacado</span>
<span v-mark.circle.cyan>valor importante</span>

<!-- With click trigger and full config -->
<span v-mark="{ at: 3, color: '#22d3ee', type: 'highlight' }">aparece no click 3</span>
```
**Available types:** `underline`, `circle`, `box`, `highlight`, `strike-through`, `crossed-off`, `bracket`

### v-motion (entrance animations)
Uses `@vueuse/motion` integrated in Slidev:
```html
<div v-motion
  :initial="{opacity:0, y:-20}"
  :enter="{opacity:1, y:0, transition:{delay:300}}">
  Fades in from top after 300ms
</div>
```

#### v-motion with click-bound states (`:click-N`)
Define different states that activate at specific clicks — the element animates between states:
```html
<div v-motion
  :initial="{ x: -80 }"
  :enter="{ x: 0 }"
  :click-3="{ x: 80 }"
  :leave="{ x: 1000 }">
  Moves right at click 3, flies away on slide leave
</div>
```
Available state keys: `:initial`, `:enter`, `:click-N` (any number), `:leave`

**Important**: If combined with `v-click` for visibility, put `v-click` wrapper OUTSIDE:
```html
<v-click>
<div v-motion :initial="{opacity:0, y:10}" :enter="{opacity:1, y:0}">
  Content
</div>
</v-click>
```

### Shiki Magic Move (animated code transitions)
Smooth animated transitions between code blocks — Shiki morphs one code state into another with token-level animations:

````markdown
````md magic-move
```js
let count = 1
function add() {
  count++
}
```
```js
let count = 1
const add = () => count += 1
```
````
````

#### With line highlighting and line numbers
````markdown
````md magic-move {at:4, lines: true}
```js {*|1|2-5}
let count = 1
function add() {
  count++
}
```
```js {*}{lines: false}
let count = 1
const add = () => count += 1
```
````
````

**Options:**
- `at` — click number to trigger the transition
- `lines` — show line numbers (`true`/`false`)
- Line highlighting syntax: `{*|1|2-5}` — `*` = all, then highlight line 1, then lines 2-5
- Non-code blocks between fenced blocks are ignored (can be used for comments)

## Scenario Flow Pattern (Primary Pattern)

The standard pattern for animated flow diagrams using components:

```html
<ScenarioFlow>
  <!-- Nodes (always visible) -->
  <FlowNode label="NATS" sub="JetStream" icon="i-ph-lightning-fill"
    color="cyan" position="nats" persist />
  <FlowNode label="Worker" icon="i-ph-gear-six-fill"
    color="fuchsia" position="worker" />
  <FlowNode label="EME4 1" icon="i-carbon-bare-metal-server-02"
    color="blue" position="eme4-top" />

  <!-- SVG lines + animated dots -->
  <div class="anim-seg">
    <svg class="anim-svg" viewBox="0 0 580 140">
      <line x1="100" y1="70" x2="280" y2="70" class="svg-line svg-stroke-cyan"/>
      <FlowDot d="M100,70 L280,70" color="cyan" :duration="2" />
    </svg>
  </div>

  <!-- Badges -->
  <FlowBadge text="Pub" icon="i-ph-paper-plane-tilt-fill" color="cyan"
    position="top: 52px; left: 130px" />

  <!-- Click-based state changes -->
  <div v-click="1" class="anim-seg">
    <FlowNode label="EME4 1" sub="erro 500" color="pink"
      position="eme4-top" pulse />
  </div>
</ScenarioFlow>
```

**Key principles:**
1. **Keep elements in the SAME container** — use `v-click.hide` and `v-click` on individual elements to swap state
2. **Continuous animations survive clicks** — FlowDots that are not hidden keep animating without restart
3. **Separate `anim-seg` only for truly new layers** (e.g., return paths appearing on click)

### Container Variants (CSS)
- `.scenario-flow` — 580px × 140px (standard)
- `.scenario-flow-tall` — 580px × 180px (extra vertical space, e.g., fan-out)
- `.scenario-flow-arch` — 640px × 170px (wider, for architecture diagrams)

## CSS Class Naming Conventions

Classes are prefixed by context:
- `anim-flow`, `anim-seg`, `anim-svg` — Flow diagram containers (UnoCSS shortcuts)
- `anim-node`, `anim-node-sm`, `anim-node-top` — Node variants (UnoCSS shortcuts)
- `anim-badge`, `anim-sub` — Badge and subtext (UnoCSS shortcuts)
- `step-item`, `step-item-sm`, `step-item-xs` — Step lists with colored border (UnoCSS shortcuts)
- `mini-stat`, `num-badge` — Stat boxes and numbered circles (UnoCSS shortcuts)
- `svg-line`, `svg-line-return` — Dashed animated SVG lines (style.css)
- `svg-stroke-*`, `svg-fill-*`, `svg-dot` — SVG color classes (style.css)
- `info-card`, `stat-card`, `mode-card`, `comp-panel`, `rec-card` — Card systems (style.css)
- `scenario-flow*` — ScenarioFlow container variants (style.css)
- `accent-bar-*` — Left-bordered accent bars (style.css)
- `ve-*` — Visão Estratégica timeline elements (style.css)
- `result-good`, `result-bad` — Result highlight boxes (style.css)

## Slide Frontmatter

```yaml
---
transition: slide-left  # or: fade, slide-up, fade-out
layout: center          # optional: center, default, two-cols
---
```

Main `slides.md` sets global config: `colorSchema: auto`, fonts (Nunito Sans / Fira Code).

## Common Patterns

**Step list with colored border:**
```html
<div class="flex flex-col gap-3">
<v-clicks>
  <div class="step-item border-l-cyan-400">
    <div class="num-badge w-7 h-7 text-11px bg-cyan-500/15 text-cyan-500">1</div>
    <div><strong>Title</strong> — description</div>
  </div>
</v-clicks>
</div>
```

**Info cards side by side:**
```html
<div class="grid grid-cols-2 gap-6">
  <div class="info-card info-card-cyan">
    <div class="card-header text-cyan-400">Title</div>
    <div class="card-body">Content</div>
  </div>
  <div class="info-card info-card-pink">
    <div class="card-header text-pink-400">Title</div>
    <div class="card-body">Content</div>
  </div>
</div>
```

**Comparison panels:**
```html
<div class="grid grid-cols-2 gap-6">
  <div class="comp-panel comp-panel-pink">
    <div class="comp-title text-pink-400">Antes</div>
    ...
  </div>
  <div class="comp-panel comp-panel-cyan">
    <div class="comp-title text-cyan-400">Depois</div>
    ...
  </div>
</div>
```

**Stat cards:**
```html
<div class="stat-card stat-glow-cyan">
  <div class="stat-value text-cyan-400">25M</div>
  <div class="stat-label">msg/s</div>
</div>
```

**Recommendation cards:**
```html
<div class="grid grid-cols-3 gap-5">
  <div class="rec-card rec-card-cyan">
    <div class="rec-icon"><span class="i-ph-lightning-fill text-cyan-400 inline-block"></span></div>
    <div class="rec-title">Title</div>
    <div class="rec-desc">Description</div>
  </div>
</div>
```

## Dev Commands

```bash
npx slidev              # Start dev server (HMR)
npx slidev build        # Build for production
npx slidev export       # Export to PDF
```

## Troubleshooting

1. **"Invalid end tag" error** → Check for self-closing `<div />`. Change to `<span></span>` or `<div></div>`
2. **SVG not rendering / `<pre>` inside `<svg>`** → Blank lines or HTML comments inside `<svg>` tags. Remove ALL blank lines and comments within SVG
3. **Animation runs during slide transition** → Use `v-motion` with `transition.delay` instead of CSS animations on mount
4. **Icons not showing** → Ensure `@iconify-json/{collection}` is installed. Check class has `inline-block`
5. **Colors look wrong in light mode** → Slidev inverts dark↔light. Test both modes. Check CSS variables in style.css
6. **`v-click="[0, N]"` not working** → Use `v-click.hide="N"` instead. Range syntax is unreliable for "initially visible" elements
7. **Animations restart on click** → Don't split animated SVG into multiple containers per click. Use `v-click.hide` and `v-click` on individual elements WITHIN the same container
8. **FlowDot not animating** → Check that `d` prop contains a valid SVG path. `offset-path` requires `path()` syntax internally
9. **Tooltip not appearing on FlowNode hover** → Verify `hint` prop is set. FlowHintLayer must be in `global-top.vue`
10. **FlowMsgStack not changing state** → Check `:clicks="$clicks"` binding and `:fill-at` / `:drain-at` thresholds match your v-click sequence
