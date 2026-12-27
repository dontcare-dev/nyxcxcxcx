# Nyxieepieee

A single-laptop portfolio. The lid opens with a smooth CSS 3D hinge animation. The screen is regular responsive HTML rather than a WebGL canvas or rendered texture, so the interface remains usable on mobile and on browsers without WebGL.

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

Vite writes to `dist/`. Vercel uses `npm run build` and `dist` as the output directory. No API keys or environment variables are needed.

## Interaction

- The laptop begins closed and opens automatically on page load.
- Use the small **close/open** control to animate the hinge.
- The physical power button on the keyboard deck switches the screen off and on.
- The Power on control on the display wakes it again.
- The screen has simple tabs for About, Projects, Skills, Contact, Music and Discord.

## Portfolio data

The laptop screen uses the existing profile, project descriptions, skill list, links and Discord Lanyard/Spotify data. No profile details are fabricated.

## Implementation

The laptop is built with HTML, CSS perspective and a real DOM screen. It does not require Three.js, React Three Fiber, WebGL, Spline or a special graphics driver.
