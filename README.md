# Nyxieepieee

A single laptop portfolio. The lid opens with a CSS 3D hinge animation; the screen content is rendered as regular responsive HTML, not a WebGL canvas or a texture.

## Run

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

Vite outputs to `dist/`. Vercel uses `npm run build` and `dist` as the output directory. No API keys or environment variables are required.

## Interaction

- On page load, the laptop opens with a smooth hinge animation.
- The small **close/open** control toggles the lid.
- The physical power control on the keyboard deck turns the screen off and on.
- The screen's Power on control wakes the laptop.
- Screen navigation switches between About, Projects, Skills, Contact, Music and Discord.

## Content

Profile details, project links, skills, social links, Discord presence and Spotify metadata are taken from the existing portfolio data and Lanyard integration. The UI is responsive HTML, so it remains usable without WebGL.

## Deployment

The repository is configured for Vercel. No additional external services or API keys are required.
