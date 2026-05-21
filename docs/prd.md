# ValoPortfolio - Product Requirements Document (PRD)

## 1. Project Overview
**Name:** ValoPortfolio
**Type:** Web Developer Portfolio
**Theme:** Gamified, replicant of the Valorant main menu interface.
**Goal:** To showcase developer skills, projects, and professional background within a highly interactive, engaging, and nostalgic environment that mimics the popular game "Valorant". The portfolio will serve as both an interactive resume and a demonstration of advanced front-end capabilities.

## 2. Target Audience
- Recruiters and Hiring Managers
- Future Clients
- Fellow Developers
- Gamers / E-sports Enthusiasts (as a niche appeal)

## 3. Core Features & Requirements

### 3.1 Visual Design & Aesthetics
- **Pixel-perfect Recreation:** Accurately replicate the Valorant in-game menu typography, layouts, colors, and visual effects (e.g., hover states, animations).
- **Typography:** Use specific fonts (like Tungsten and Druk Wide replicas) to match the game's bold, angular aesthetic.
- **Color Palette:** Dominated by Valorant's signature Red (`#ff4655`), dark grays, and off-white/cream text.
- **Responsiveness:** Maintain the complex layout structure on desktop, while smoothly and logically degrading to smaller screens (mobile and tablet).

### 3.2 Navigation & Structure (The "Menu")
- **Top Navbar:** Mimic the game's top navigation (Home, Battlepass, Agents, Career, Collection, Store). These will map to typical portfolio sections (e.g., Home, Projects, Skills, Experience, About).
- **Side Navbar:** Include the iconic left-side navigation for "Play" (primary CTA, e.g., viewing resume or contacting), and other secondary links.
- **Currency/Social Right Bar:** Replicate the top right 'currency' display to show interactive elements or fun stats. Expandable social menu mimicking the in-game friends list on the right edge.

### 3.3 Interactions & Animations
- **Hover Effects:** Distinctive angular borders, color shifts, and scale effects when hovering over buttons and navigation items.
- **Page Transitions:** Smooth and thematic page entries/exits (e.g., "slide in" or "fade" mimicking game menus).
- **Micro-interactions:** Custom cursors or button click sounds (optional, handled tastefully to not annoy users).

## 4. Content Mapping
- **Home/Play:** The landing page. Introduction, quick summary, and primary Call-To-Action.
- **Agents/Collection:** The "Projects" section. Showcasing different applications mimicking character selection or skin loadouts.
- **Career:** The "Experience & Education" section. Timeline of work history and educational background.
- **Battlepass:** (Optional) Could be mapped to a roadmap of skills being learned or a blog.
- **Store:** (Optional) "Contact Me" section or links to external profiles (GitHub, LinkedIn).

## 5. Technical Requirements
- **Framework:** Next.js (App Router).
- **Styling:** CSS Modules with plain CSS (avoiding Tailwind unless specifically configured, per preference) to handle complex, bespoke layouts.
- **Hosting/Deployment:** Vercel or similar platform.
