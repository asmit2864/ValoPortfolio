# ValoPortfolio - Progress Tracker

This document tracks the ongoing development of the ValoPortfolio project.

---

## Phase 1: Setup & Initialization ✅
- [x] Initialize Next.js project with App Router.
- [x] Configure base directory structure (`src/app`, `src/components`, `docs`, `public`).
- [x] Set up `globals.css` with CSS custom properties (`--valo-red`, `--valo-dark`, `--valo-light`, `--valo-border`, `--valo-text-muted`).
- [x] Configure Google Fonts via `next/font/google` — `Barlow Condensed` (mapped to `--font-oswald`) and `Barlow` (mapped to `--font-inter`).
- [x] Create initial documentation (`prd.md`, `architecture.md`, `progress.md`).
- [x] Add background image (`/public/bg-home.png`) as the full-viewport background.

---

## Phase 2: Core Layout Skeleton ✅
- [x] Create `Navbar.js` + `Navbar.module.css` — top horizontal navigation with active route highlighting using `usePathname`.
- [x] Create `SideNav.js` + `SideNav.module.css` — left vertical navigation with animated bullet indicators and hover slide effect.
- [x] Implement active state route handling in `Navbar` (red underline on active tab).
- [x] Create `RightSidebar.js` + `RightSidebar.module.css` — right-side collapsible social panel.
- [x] Assemble global layout in `src/app/layout.js` integrating `SideNav`, `RightSidebar`, settings icon, and party footer.
- [x] Add `settings-wrapper` + `settings-icon` in `layout.js` (top-right corner, 41x41px).
- [x] Add `party-footer` bar (bottom-left, shows Party label and mic icon).
- [x] Add `content-area` wrapper for page slot with `pointer-events` pass-through.

---

## Phase 3: Right Sidebar — Detail Work ✅

### Social Panel (`RightSidebar`)
- [x] Sidebar is `41px` wide at rest, expands to `210px` on `:hover` via CSS transition.
- [x] Sidebar starts at `top: 41px` (flush below the settings icon row).
- [x] **Profile row** — avatar image (pravatar.cc placeholder), name (`ASMIT KUMAR`), status (`Web Developer`). Text fades in on hover.
- [x] **SOCIALS section divider** — `#2F363C` background bar with label that fades in on sidebar hover.
- [x] **Social rows** — 5 entries (GitHub, LinkedIn, Instagram, Twitter, Email) each with:
  - Branded icon box with border + inset shadow at rest.
  - Name + handle text (opacity 0 → 1) fading in on sidebar hover.
  - External link icon (`FaExternalLinkAlt`) fading in on sidebar hover.
  - Row background + icon box border lighten on individual row `:hover`.
- [x] Removed caret/chevron icon from SOCIALS divider (simplified design decision — toggle not needed).

### Settings Icon
- [x] Gear icon (`/public/settings.png`) placed in fixed `41x41px` wrapper, top-right corner.
- [x] **Rotation on hover** — `rotate(45deg)` with `0.3s` cubic-bezier transition.
- [x] **Background on hover** — wrapper turns `rgba(47, 54, 60, 0.85)` matching social row hover color.
- [x] Sizing aligned: both `settings-wrapper` height and `RightSidebar` `top` are `41px`.

---

## Phase 4: Aim Trainer — `/play` Route ✅

### Room & Scene
- [x] Added `/src/app/play/` route with `layout.js`, `page.js`, `page.module.css`, and `GridshotGame.js`.
- [x] Built a full Three.js FPS arena (60×60 units) matching the GridShot FPS reference:
  - Dark floor (`0x080d12`) with `GridHelper` overlay and emissive accent lines.
  - Four walls + ceiling using `PlaneGeometry` with `MeshStandardMaterial`.
  - Six ceiling light strips (emissive blue `0x2255aa` `BoxGeometry` bars).
  - Six `PointLight` ceiling fixtures casting ambient blue-tinted light.
  - `AmbientLight` + `DirectionalLight` for base illumination.
  - Exponential fog (`FogExp2`) matching arena background colour.
- [x] Gun model built from `BoxGeometry` parts, attached to `camera` so it bobs with the view.
- [x] `ACESFilmic` tone mapping + `PCFSoftShadowMap` shadows enabled on renderer.

### Mouse & Camera
- [x] **Jerk-free mouse look** — raw deltas (`movementX`/`movementY`) accumulated between frames via `rawDX/rawDY` and applied **once per frame** in the render loop (not per mousemove event). Per-event delta clamped to ±50 to prevent OS acceleration spikes.
- [x] Camera `rotation.order = 'YXZ'` set once at init — prevents gimbal-lock jerk.
- [x] **Sensitivity uses a `useRef`** (`sensitivityRef`) so the slider value in the pause menu takes effect immediately without remounting the game.
- [x] Pitch clamped to ±0.47π so the player cannot flip upside-down. No yaw clamp (full free-look).
- [x] Pointer Lock API used on the canvas element; unlock triggers the pause overlay.

### Targets
- [x] Targets are **uniform blue spheres** (`0x1a6fff`, `TARGET_RADIUS = 0.35`) — identical size, same material shared across all instances.
- [x] Positions generated randomly: ~16 units wide, 0.8–4.0 units high, 5–13 units in front of the camera.
- [x] Minimum separation enforced between targets (`< TARGET_RADIUS * 3`) via retry loop (up to 30 attempts).
- [x] Targets are **refilled immediately and synchronously** after each kill — no `setTimeout` delay.
- [x] Geometry disposed on `removeTarget` to prevent GPU memory leaks.

### HUD & Feedback
- [x] **Time bar** — 2px gradient strip at top of viewport, drains left-to-right, turns red when ≤10 s.
- [x] **Top stats bar** — Score, Streak, Time, Hits, Accuracy displayed in cyan monospace with glow.
- [x] **Cyan SVG crosshair** (matching reference) — four lines + centre dot.
- [x] **Red screen flash only on miss** — green hit flash, hit-marker SVG, and score popup all removed per preference.
- [x] Hit beep (sine sweep up) and miss beep (sawtooth sweep down) via Web Audio API.
- [x] ESC hint bar at bottom of screen during play.
- [x] Gear button (top-right) triggers pause and shows settings overlay.

### Game Flow
- [x] **Phase state machine** in `page.js`: `playing` → `paused` → (resume) or `ended`.
- [x] Timer starts on **first click-to-shoot** (not on pointer lock) so idle time doesn't count.
- [x] Pause overlay renders over the live Three.js canvas (backdrop blur).
- [x] Results screen shows: Score, Hits, Best Streak, Misses, Accuracy bar, and Personal Best detection (localStorage).
- [x] Sensitivity slider (1–30 range matching reference) in pause menu; live — no remount needed.

---

## Phase 5: Top-Bar HUD Elements 🔲 (Planned)
- [ ] Design and implement Valorant-style stat strip to the left of the settings icon.
- [ ] Finalise which portfolio stats to display. Current candidates:
  - Projects completed (like VP currency)
  - GitHub commits (like Radianite grind counter)
  - Years of experience (prestige/rank indicator)
  - Skills count (like mission unlocks)
- [ ] Implement with small icon + number format matching the Valorant HUD aesthetic.

---

## Phase 5: Page Content Construction ⏳
- [ ] **Home Page:** Splash screen with main CTA and profile intro.
- [ ] **Agents (Projects) Page:** Grid/slider of portfolio projects mimicking agent selection.
- [ ] **Career (Experience) Page:** Timeline view of work history.
- [x] **Skills Page (`/skills`):** 
  - Restructured layout mapped flawlessly to the Valorant "Play" screen interface.
  - Built the centralized geometric Top Navigation Bar holding tight icon groups and a heavy `PLAY` button (using Bebas Neue) enclosed in an angled red trapezoid.
  - Developed the precise `BACK // SKILLS` top-left return navigation, complete with exact spatial tucking and CSS-filter (flat-grey to authentic Teal) hover responses.
  - **Player Cards (Agent Selection)** fully stylized replacing placeholders:
    - Custom gradient banners matching the thematic tech color (e.g., Yellow for JS).
    - Octagon clip-path on the dynamically positioned level badge.
    - Floating React Icons acting as the "Agent", which slightly scale and rise upon hover.
    - Bottom fade detail component containing dynamically colored sub-titles and text-shadowed skill names.
  - Bottom action bar constructed with "PRACTICE" sub-button, massive angled "VIEW PROJECTS" primary button, and subtle "DOWNLOAD CV" button replacing the party leave mechanism.
- [ ] **Battlepass:** Roadmap of skills being learned or a dev blog.
- [ ] **Store:** Contact section or links to external profiles (GitHub, LinkedIn).

---

## Phase 6: Polish & Responsiveness 🔲
- [ ] Add page transition animations (slide-in / fade matching game menus).
- [ ] Add ambient background elements (animated gradient or video loop).
- [ ] Ensure layout degrades gracefully on mobile (collapsible menus, adjusted grid).
- [ ] Final testing and deployment to Vercel.
