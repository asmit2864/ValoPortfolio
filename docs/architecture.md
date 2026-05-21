# ValoPortfolio - Architecture & Technical Design

## 1. Overview
ValoPortfolio is a Next.js App Router application that replicates the Valorant game menu as a web developer portfolio. It uses a component-driven architecture with CSS Modules for strict style isolation, enabling the complex, gamified UI to be built without any utility framework.

---

## 2. Tech Stack
| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | JavaScript (JSX) |
| Styling | Vanilla CSS + CSS Modules |
| 3-D Engine | Three.js (r128 via npm) |
| Icons | `react-icons` (Font Awesome subset) |
| Fonts | Google Fonts via `next/font/google` |
| Deployment | Vercel (target) |

---

## 3. Directory Structure
```text
ValoPortfolio/
├── public/
│   ├── bg-home.png          # Full-viewport background image
│   └── settings.png         # Gear icon used in top-right settings slot
├── src/
│   ├── app/
│   │   ├── layout.js        # Root layout — mounts all persistent chrome
│   │   ├── page.js          # Home route — right-side content cards
│   │   ├── page.module.css  # Home page styles (cards, featured, VCT)
│   │   ├── globals.css      # CSS variables, resets, global layout classes
│   │   └── play/            # Aim-trainer route (/play)
│   │       ├── layout.js        # Bare layout (no chrome — full-viewport game)
│   │       ├── page.js          # Phase state machine (playing/paused/ended)
│   │       ├── page.module.css  # All game UI styles
│   │       └── GridshotGame.js  # Three.js scene + game logic (client component)
│   └── components/
│       ├── Navbar.js            # Top nav bar (route links + currency display)
│       ├── Navbar.module.css
│       ├── SideNav.js           # Left vertical nav (Play CTA + secondary links)
│       ├── SideNav.module.css
│       ├── RightSidebar.js      # Right collapsible social panel
│       └── RightSidebar.module.css
└── docs/
    ├── prd.md               # Product requirements
    ├── architecture.md      # This file
    └── progress.md          # Development progress tracker
```

---

## 4. Global Layout (`layout.js`)

The root layout renders all persistent chrome elements on every route:

```
┌─────────────────────────────────────────────┬──────┐
│  Navbar (top, hidden — not yet mounted here) │ ⚙ 41│  ← settings-wrapper (41×41px, z:250)
├──────┬──────────────────────────────────────┴──────┤
│      │                                             │
│ Side │          content-area (page slot)           │ Right
│ Nav  │                                             │ Sidebar
│      │                                             │ (41px → 210px on hover)
│      │                                             │
├──────┴─────────────────────────────────────────────┤
│ party-footer (bottom-left, 350px wide)             │
└────────────────────────────────────────────────────┘
```

### Key global classes (defined in `globals.css`):
| Class | Purpose |
|---|---|
| `.valo-app-container` | Full-viewport flex container with `bg-home.png` background |
| `.settings-wrapper` | Fixed `41×41px` top-right slot for gear icon |
| `.settings-icon` | Gear image — rotates 45° on hover, bg darkens to match sidebar hover |
| `.content-area` | Absolute inset overlay; `pointer-events: none` so clicks pass through to background |
| `.party-footer` | Bottom-left footer bar showing Party status |

---

## 5. Component Details

### `Navbar.js`
- Top horizontal navigation bar.
- Items: Home, Battlepass, Agents, Career, Collection, Store.
- Active state: red (`#ff4655`) underline via `::after` pseudo-element.
- Right side: Currency display (VP icon + Radianite icon with amounts).
- Uses `usePathname()` for route-aware active highlighting.

### `SideNav.js`
- Left vertical navigation.
- Diamond bullet markers (rotated `<div>`) with glow on hover.
- PLAY item rendered in `--valo-red`, larger font size.
- On item hover: text slides right via `translateX(10px)`.

### `RightSidebar.js`
- `position: fixed`, right edge, `top: 41px` to bottom.
- Collapsed: `width: 41px`. Expanded on `:hover`: `width: 210px`.
- **Profile Row (top):** Avatar (36×36px) + Name + Status. Text fades in on expand.
- **SOCIALS Divider:** Label-only bar (`#2F363C` bg). Label fades in on expand.
- **Social Rows (×5):** GitHub, LinkedIn, Instagram, Twitter, Email.
  - Each: icon box + social name + handle + external link icon.
  - Text/link icon opacity animates on sidebar expand.
  - Icon box border + background lightens on individual row hover.
- Uses `react-icons/fa` for all icons.

---

## 6. Styling Strategy

- **CSS Modules** for component-level isolation (hashed class names, no conflicts).
- **`globals.css`** for cross-cutting concerns: CSS variables, `body`/`html` reset, global layout classes, settings icon styles.
- **No utility framework** (no Tailwind) — full control over clip-paths, angular borders, and complex transitions.
- **CSS-only expand** for the RightSidebar (`:hover` on `aside` → `width` transition) — no JS state needed.

### CSS Variable Tokens
| Variable | Value | Usage |
|---|---|---|
| `--valo-red` | `#ff4655` | Primary accent, active states, PLAY text |
| `--valo-dark` | `#0f1923` | Base dark background |
| `--valo-light` | `#ece8e1` | Primary text, borders |
| `--valo-bg-light` | `#1c252e` | Secondary background panels |
| `--valo-border` | `rgba(236,232,225,0.3)` | Subtle panel borders |
| `--valo-text-muted` | `rgba(236,232,225,0.6)` | Secondary/inactive text |
| `--font-oswald` | Barlow Condensed | Headings, nav labels, names |
| `--font-inter` | Barlow | Body text, handles, small labels |

---

## 7. State Management
Localized React Hooks only (`useState`, `useEffect`, `useRef`, `useCallback`). `usePathname` from `next/navigation` handles route-aware active states. No global state manager needed at this stage.

---

## 8. Aim Trainer Architecture (`/play`)

### Overview
The aim trainer is a self-contained `'use client'` component (`GridshotGame.js`) that runs a Three.js render loop inside a React `useEffect`. The parent `page.js` manages game phases via a simple state machine.

### Phase State Machine (`page.js`)
```
playing ──(ESC / pointer-unlock)──► paused ──(Resume)──► playing
   │                                                         │
   └──────────────(time runs out)──────────────────────────► ended
```
- `gameKey` increments on restart, forcing a full component remount which resets all Three.js state cleanly.
- `GridshotGame` stays mounted during `paused` so the Three.js canvas is preserved behind the overlay.

### Three.js Scene (`GridshotGame.js`)
| System | Details |
|---|---|
| Renderer | `WebGLRenderer`, `ACESFilmicToneMapping`, `PCFSoftShadowMap`, `pixelRatio` capped at 2 |
| Camera | `PerspectiveCamera(90°)`, `rotation.order = 'YXZ'`, position `(0, 1.72, 0)` (eye height) |
| Arena | 60×60 floor, 4 walls, ceiling; 6 emissive light strips; `FogExp2` |
| Lighting | `AmbientLight` + `DirectionalLight` + 6 ceiling `PointLight`s |
| Gun | `BoxGeometry` parts parented to `camera`; idle bob via `sin()` in render loop |

### Mouse System — Jerk-Free Design
The root cause of camera jerk in FPS games with pointer lock is applying `movementX/Y` directly inside the `mousemove` event (which can fire multiple times per frame). The fix:
```
onMouseMove  →  rawDX += clamp(e.movementX, -50, 50)
                rawDY += clamp(e.movementY, -50, 50)

render loop  →  yaw   -= rawDX * (sensitivityRef.current * 0.00065)
                pitch -= rawDY * (sensitivityRef.current * 0.00065)
                rawDX = rawDY = 0
```
Clamp per event (±50) prevents OS cursor-acceleration bursts. The `sensitivityRef` is a `useRef` synced from the prop — so the pause-menu slider changes sensitivity instantly without remounting the game.

### Target System
- **Uniform spheres** — `SphereGeometry(0.35)`, shared `MeshStandardMaterial` (blue `0x1a6fff`).
- **Random scatter** — position randomised each spawn: ±8 units X, 0.8–4.0 units Y, 5–13 units ahead (Z).
- **Separation check** — retry loop (max 30 tries) rejects positions closer than `TARGET_RADIUS * 3` to any existing target.
- **Synchronous refill** — `refillTargets(S)` called directly after `removeTarget(S, target)` in the click handler; no async delay.
- **Dispose on remove** — `mesh.geometry.dispose()` called in `removeTarget` to free GPU memory.

### HUD
All HUD elements are standard DOM (not Three.js) overlaid on the canvas via `position: absolute`:
- **Time bar** — `<div>` with `width` % driven by `S.timeLeft / cfg.dur`; turns red at ≤10 s.
- **Stats bar** — Score, Streak, Time, Hits, Accuracy; values written via `ref.current.textContent` (no React re-renders during gameplay).
- **Crosshair** — Inline SVG, always centred.
- **Miss flash** — `hitFlashRef` div; background set to red, opacity briefly raised then cleared via `setTimeout(90ms)`.

### Key Design Decisions
| Decision | Rationale |
|---|---|
| `useRef` for sensitivity | Avoids remounting the Three.js scene when the slider changes |
| `useRef` for paused state | Allows the render loop closure to read the latest paused value without stale closure |
| `[]` dep array on main effect | Three.js scene must only init once; sensitivity/paused use separate syncing effects |
| Direct DOM writes in render loop | Bypasses React reconciliation for 60fps HUD updates without jitter |
| Shared `TARGET_MAT` | Single material for all spheres; `geometry.dispose()` still needed per-mesh |

---

## 9. Planned Additions
- **Top-bar HUD strip** — portfolio stats (projects, commits, years exp, skills) styled as Valorant currency indicators, sitting left of the settings icon.
- **Page routes** — `/agents`, `/career`, `/collection`, `/battlepass`, `/store` with themed content per section.
- **Page transitions** — CSS-based slide/fade animations on route change.
