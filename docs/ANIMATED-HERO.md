# Animated 3D Cybersecurity Hero

## Implementation

The hero is rendered live in the browser with Three.js. It is generated procedurally from reusable meshes and materials in `src/components/AnimatedAnalystScene.tsx`; it is not a flat screenshot, an SVG character, a stock photo, or an externally hosted render.

The local build was developed and verified on the connected Windows laptop with an NVIDIA GeForce RTX 3050. The browser runs the WebGL scene; the code does not call an AI image-generation API or require a cloud model.

## Character and scene

- Stylized analyst with a shaded face, hair cap and side locks, eyes, blinking eyelids, earrings, blazer, neck, articulated arm segments, palms and moving fingers.
- Office environment with window framing, desk, chair, plant, mug, SOC monitor and laptop.
- Canvas-generated security display artwork, including chart lines, event tiles, alert states and an animated scan bar.
- Live idle animation: breathing, head/eye movement, occasional blink, shoulder and wrist motion, finger taps, floating dust and pulsing alert indicator.

## Scroll choreography

Desktop uses GSAP ScrollTrigger to pin the hero and pass a normalized progress value into the 3D scene. The camera interpolates through four key views:

1. Front three-quarter introduction.
2. Smooth orbit to the opposite side.
3. Right-side over-the-shoulder composition.
4. Dolly/push toward the laptop display.

The heading and handwritten annotation fade as the camera moves. Scrolling upward reverses the same timeline. The page continues into the coded portfolio sections; no flat page screenshot is used as the transition.

## Responsive and accessibility behaviour

- Mobile uses a closer camera composition and normal page scrolling rather than the desktop pin sequence.
- `prefers-reduced-motion: reduce` holds the camera at the opening view and disables character motion.
- Canvas sizes with its host using ResizeObserver and is disposed on component unmount.
- The 3D scene is lazy-loaded separately from the main application bundle.
- The project detail dialogs remain keyboard-dismissable with Escape.

## Source and validation

- Scene: `src/components/AnimatedAnalystScene.tsx`
- Portfolio integration and scroll timeline: `src/components/EditorialPortfolio.tsx`
- Layout and responsive treatment: `src/components/editorial.css`
- Dependency: `three` and `@types/three`

Validated locally with `npm run build` and desktop/mobile Edge renders using WebGL. The supplied master guide references an 8-second typing video, but no source video was available in the supplied assets; the scroll-scrubbed live 3D choreography is the implemented alternative. The character is an original generic illustration and is not represented as a verified portrait of Sandhya.
## Adaptive appearance and daylight sync

The portfolio now provides three manual/automatic appearance modes in the header:

- **Auto** is the default. It calculates local sunrise and sunset from the visitor's device date and coordinates, then switches between the warm light and deep ink palettes.
- **Light** forces the warm editorial palette.
- **Dark** forces the ink/navy palette with a softer rose accent.

The location button requests browser geolocation only after the visitor presses it. Coordinates stay in memory in that browser session; they are not transmitted to a server or written to local storage. If the visitor has already granted location permission, Auto can reuse the browser's permission. If location access is unavailable or declined, Auto falls back to the device's local clock (day: 06:30–18:30; night: 18:30–06:30). The clock is checked once per minute.

The selected mode (Auto, Light, or Dark) is remembered in local storage on that device. Selecting Auto returns control to the daylight/time calculation. The visitor can always override it manually.

The automatic transition is based on solar daylight, not live weather or an ambient-light sensor. This avoids sending location or environmental telemetry to a third-party service.

Light palette: warm off-white surfaces, charcoal text, muted burgundy accent.
Dark palette: deep ink/navy surfaces, soft ivory text, restrained rose accent.
The 3D office and its lighting are recreated when the appearance changes so the character scene follows the same palette as the page.

Mobile uses compact icon controls; the full Auto / Light / Dark labels are visible at desktop widths.