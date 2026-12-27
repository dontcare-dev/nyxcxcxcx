# Nyxieepieee · Meowmeow

An interactive Three.js desk with the portfolio OS running as a live HTML interface inside the laptop display.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Vite writes the site to `dist/`. Vercel uses the Vite preset, `npm run build`, and `dist` as the output directory. No API keys are needed.

## Scene

The desk is based on the uploaded room photos: two pale floating shelves, grey wall panels, a light marble floor, hanging cables and the white-framed teal chair. It contains an open brushed-aluminium laptop with a detailed keyboard, touchpad, hinge, webcam, speaker grilles, side ports and a working power button. The mouse is modelled after the Logitech M196 and sits on a black/grey stitched Phantom Pro-style pad. A small RGB orb remains as the colour-cycling desk lamp. No insect racket is included.

## Controls

- Drag to orbit; pinch or scroll to zoom.
- Choose **Open laptop** to focus the screen and **Desk view** to return to the room.
- The laptop's physical power button, the global power control and the screen wake control toggle the computer.
- Click the RGB orb or lamp control to switch it on/off. Its colour cycles while powered.
- Click the M196 mouse, keyboard, chair, yellow plush or penguin for small reactions.
- The laptop desktop opens About by default. Its windows can be dragged, resized, minimized, maximized and closed.

## Integrations

- Discord Lanyard presence and Spotify metadata/progress.
- Existing YouTube Music video reference.
- GitHub contribution graph.
- Delhi weather in System.
- Existing social and project links in `src/data/portfolio.js`.

Integrations need an internet connection but do not block the rest of the site.

## Performance

The 3D environment is lazy-loaded. Auto quality uses device class, memory and processor hints. Low quality reduces pixel ratio and removes contact shadows. Rendering pauses when the tab is hidden, reduced-motion preferences limit ambient motion, and a non-WebGL fallback is available.
