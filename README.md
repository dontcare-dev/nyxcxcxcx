# Nyxieepieee · Meowmeow

An interactive portfolio built around a real-time Three.js desk scene. The desk is the entry point; the laptop screen contains the app-based portfolio desktop.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Deploy

The project is configured for Vercel. Use the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. No project-specific API keys or environment variables are required.

## Desk interactions

- Drag the 3D view to look around; pinch or scroll to zoom.
- Select **Open laptop** to bring the laptop screen into focus. Use **Desk view** to return to the full room.
- The laptop's power button and the power control turn the computer on and off.
- The circular RGB insect-racket lamp and the small glass orb are clickable and switchable.
- Click the yellow plush, penguin, mouse, keyboard, or chair for small reactions.
- The laptop desktop has About, Projects, Skills, Contact, Music, Discord, Terminal and System apps.
- App windows can be focused, dragged, resized, minimized, maximized and closed. Desktop icons open apps with a tap.

## Preserved integrations

- Discord presence and Spotify metadata come from the existing Lanyard user integration.
- Music retains the YouTube video reference from the previous portfolio.
- The About app includes the GitHub contributions graph.
- System retains the Delhi weather display from the original portfolio.
- Project links, profile destinations and the existing Discord account are stored in `src/data/portfolio.js`.

Live integrations need an internet connection. Their failure does not block the rest of the desktop.

## Performance

The 3D experience is lazy-loaded. Auto quality uses the device class, memory hint and processor thread count. Low quality reduces pixel ratio and omits contact shadows. Rendering pauses while the tab is hidden, and reduced-motion preferences limit idle movement. A non-WebGL fallback remains available.
