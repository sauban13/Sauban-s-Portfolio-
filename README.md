# Sauban Adil Khan — Interactive 3D Full-Stack Portfolio

A playful neobrutalist sticker-book portfolio modeled after [alessiobiscotto.com/en/](https://alessiobiscotto.com/en/), rebuilt with **Angular 22 + TypeScript + Three.js** on the frontend and a **Java 17 + Spring Boot 3.4** REST API on the backend.

## Highlights
- **Custom Avatar (2D SVG + Procedural 3D Three.js):** Styled directly after Sauban's GitHub profile photo (`github.com/sauban13`) — wavy middle-parted dark hair, black double-bridge rectangular glasses, trimmed jawline beard, and navy windowpane-check collared shirt (plus diving mask/snorkel underwater & `"SAUBAN 13"` striped jersey ashore!).
- **Three Interactive 3D Worlds:**
  - **Works (`/`):** Sail an orange-and-white striped sailboat across 11 themed project islands with `W A S D` / arrow keys, compass HUD, circular radar minimap, full radar map (`M`) with autopilot fast-travel, and tilted docked island project cards.
  - **Skills (`/skills`):** Dive beneath the boat into a turquoise underwater reef filled with rising bubbles, kelp, experience/education plaques (KodNest Technologies, RVSCET Jamshedpur), and glowing skill jellyfish highlighting **Java, Spring Boot, Angular, and TypeScript**.
  - **Hobbies (`/hobbies`):** Walk/run (`Shift`) ashore along a golden-hour waterfront promenade discovering 6 passion stops.
- **Full Accessible Pages:** `/list` (all projects with category filters & chronological sections), `/projects/:slug` (case studies with live links & GitHub links), `/contact` (modal + standalone page), and `/specs` (`How this site is built`).
- **EN / HI Language Switcher** & zero-asset **Web Audio Sound Effects** toggle.
- **Spring Boot REST API (`backend/`):** Serves `/api/health`, `/api/profile`, `/api/projects`, `/api/skills`, `/api/hobbies`, `/api/specs`, and validated `POST /api/contact`. Gracefully falls back to built-in typed data when running the frontend standalone.

## Running Locally

### 1. Start the Java Spring Boot Backend (port 8080)
```powershell
mvn -f backend\pom.xml spring-boot:run
```
Run backend tests:
```powershell
mvn -f backend\pom.xml test
```

### 2. Start the Angular + TypeScript Frontend (port 4200)
```powershell
npm --prefix frontend start
```
Then open `http://localhost:4200`.

Build production bundle:
```powershell
npm --prefix frontend run build
```

## Links
- GitHub: [github.com/sauban13](https://github.com/sauban13)
- LinkedIn: [linkedin.com/in/sauban-adil-khan-433114256](https://www.linkedin.com/in/sauban-adil-khan-433114256)
