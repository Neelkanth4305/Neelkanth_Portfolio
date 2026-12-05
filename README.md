# Project Galaxy — Personal Portfolio

An interactive 3D space-themed personal portfolio built with **React (Vite)**, **Three.js (`@react-three/fiber` + `@react-three/drei`)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Key Features

- **3D Particle Galaxy Hero**: 12,000+ particle spiral galaxy (auto-scaled on mobile) with mouse parallax, gentle particle repulsion, central distorted glowing orb, and scroll-driven camera depth.
- **Project Galaxy (3D Orbit + 2D Grid)**: Each project orbits as an interactive 3D planet with hover tooltips and a Framer Motion inspection modal, plus an accessible 2D Grid toggle.
- **Spotlight Command Palette (`Ctrl/Cmd + K`)**: Jump to sections, inspect projects, copy email, toggle dark/light theme, or open WhatsApp Business chat.
- **Live Status Widget**: Real-time local clock (`Asia/Kolkata`), availability indicator, and current build status.
- **Custom Trailing Cursor**: Context-aware cursor labels (`View`, `Drag`, `Open`, `Copy`, `Tilt`) automatically disabled on touch/mobile and reduced-motion setups.
- **Scroll Storytelling Timeline**: Animated vertical beam that draws dynamically as you scroll through Education & Achievements.

## Customizing Your Info

All personal details, links, WhatsApp number, skills, projects, timeline entries, and achievements live in a single file:

- `src/data/config.js`

Update `whatsappNumber`, `email`, `socials`, and project `liveUrl` / `githubUrl` fields before deploying. Also update the Open Graph URLs in `index.html` with your live domain.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Vercel automatically detects `vite` via `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
"# Portfolio" 
