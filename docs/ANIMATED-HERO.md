# Cinematic Cybersecurity Portfolio

## Art direction

The portfolio has been rebuilt around a quiet editorial system: warm neutral surfaces in daylight, ink/navy surfaces at night, an understated burgundy/rose accent, generous whitespace, restrained borders and a small set of consistent type sizes. Navigation and sections use a consistent content width and spacing rhythm. Project cards are intentionally limited to the real portfolio projects; decorative floating badges and the previous toy-like analyst illustration were removed.

The visual reference is an editorial technology portfolio, not a gaming HUD or a generic cyber dashboard.

## Hero motion scene

The hero is a real-time Three.js / WebGL composition generated locally from geometry and materials in `src/components/AnimatedAnalystScene.tsx`. It is not a static screenshot and does not require a cloud image-generation service.

The character and laptop scene has been removed. The replacement is an abstract cinematic security environment:
- A slowly rotating identity/security core with nested glass-like geometry and orbit rings.
- Architectural fins, floor perspective and layered depth planes.
- Restrained glass telemetry panels with signal lines and data bars.
- A spatial network of connected nodes around the central core.
- Long-exposure style burgundy and blue signal ribbons, small moving streaks and sparse atmospheric particles.
- Soft key/rim lighting, atmospheric fog and separate day/night material treatments.

Animation is deliberately slow and atmospheric: the central core, rings, node field, data streaks and camera move continuously. Desktop scrolling gently pushes the camera into the scene. There is no human avatar, typing animation, fake portrait or stock image.

This is an interactive WebGL motion illustration rather than an MP4 video file. The browser renders it at the visitor's viewport size; reduced-motion preferences hold the scene at its opening state.

## Page structure

The page uses one editorial grid and consistent spacing rather than many competing panels:
1. Introductory hero with profile, role and cinematic motion scene.
2. Short About overview, selected project preview and career timeline.
3. Expertise grouped into resume-aligned categories, with search.
4. Two real project case studies: SentinelOps and SigmaForge.
5. Professional experience.
6. Certifications, education and languages.
7. Contact and résumé access.

Experience, tools, credentials, education, contact details and project information are sourced from `src/data/portfolio.ts`; do not invent or embellish metrics. Project test counts are explicitly project validation results, not SOC operational performance.

## Daylight-aware appearance

The header offers three modes:
- **Auto** calculates local sunrise/sunset when the visitor explicitly enables browser location. If location is unavailable or declined, it uses local device time (06:30–18:30 daytime, otherwise nighttime).
- **Light** forces the warm neutral palette.
- **Dark** forces the deep ink/navy palette.

The local clock is checked every minute. The selected mode is remembered in local storage. The optional location coordinates remain in browser memory; they are not sent to a server or stored. This is solar-daylight calculation, not a live weather or ambient-light sensor.

The Three.js scene is recreated when the mode changes so its materials and lighting match the page palette.

## Responsive and accessibility behaviour

- Desktop uses a side-by-side hero and scroll-driven camera movement.
- Tablet and mobile stack the hero and use a closer camera composition; the theme selector becomes icon-only to preserve header space.
- Navigation collapses to a compact menu on mobile.
- Project case studies are keyboard-dismissable with Escape.
- The scene responds to container resizing using ResizeObserver and disposes its GPU resources on unmount.
- `prefers-reduced-motion: reduce` stops scene motion and disables animated UI transitions.

## Source files

- `src/components/AnimatedAnalystScene.tsx` — procedural scene, geometry, lighting and animation.
- `src/components/EditorialPortfolio.tsx` — portfolio structure, daylight calculation, theme control and interactions.
- `src/components/editorial.css` — editorial layout, responsive rules and light/dark palettes.
- `src/data/portfolio.ts` — résumé-aligned source content.
- `public/resume.pdf` — downloadable résumé.

## Validation

The project builds with `npm run build` on the connected Windows laptop. Visual QA should be performed on the Vercel preview at desktop and mobile sizes, with Auto, Light and Dark modes tested separately. Production is not changed until the preview has been reviewed and approved.