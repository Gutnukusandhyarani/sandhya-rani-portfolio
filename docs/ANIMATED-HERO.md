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