# Nyxieepieee · Meowmeow

A React and Three.js portfolio presented as an interactive 3D desk. The laptop screen contains the portfolio desktop and its draggable app windows.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. GitHub Actions runs the same production build on branch pushes.

## Deployment

The project is configured for Vercel. Import the repository, keep the framework preset on Vite, use `npm run build` as the build command and `dist` as the output directory. No project-specific environment variables or API keys are required.

## Integrations

- Discord presence and Spotify track metadata come from the public Lanyard service for the existing Discord user ID.
- The Music app retains the existing YouTube Music video reference from the previous portfolio.
- GitHub, Instagram, Discord profile, and project destinations are retained in `src/data/portfolio.js`.

Lanyard and YouTube require an internet connection. Their absence does not prevent the desktop or the rest of the portfolio from opening.

## Controls

- Drag the 3D view to orbit around the desk; use pinch/scroll to zoom.
- Click the laptop power button or the power control to switch the computer on and off.
- Click the glass orb to toggle the rainbow lamp. Its hue cycles while it is on.
- Click Pikachu or the penguin plush to hear a short synthesized chirp.
- Open apps from the desktop or dock. Window title bars drag, corner handles resize, and title-bar controls minimize, maximize, or close.
- Terminal commands are limited to the portfolio desktop: `help`, `about`, `projects`, `skills`, `contact`, `open <app>`, and `clear`.

## Performance

The 3D scene is lazy-loaded. Quality can be set to Auto, Low, Medium, or High. Auto uses device class, memory hints, and processor thread hints. Rendering pauses while the tab is hidden, low quality removes contact shadows and reduces pixel ratio, and reduced-motion preferences disable the idle light cycle and parallax. A non-WebGL fallback keeps the portfolio usable.
