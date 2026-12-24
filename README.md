# Tidewell

**Water, well kept.** A concept website for a premium master plumber, designed and built for desktop and mobile.

**Live:** [tidewell-fr.vercel.app](https://tidewell-fr.vercel.app/)

![Tidewell on desktop and mobile](public/og.jpg)

Tidewell is a fictional firm. The project is a design exercise: how calm, crafted and trustworthy can a trade website feel? Every section has its own piece of motion, 3D or interaction, and the whole page works in light and dark.

## What's on the page

| # | Section | The detail |
|---|---|---|
| | Loader | The brand drop draws itself and fills with water while the hero photo loads, then floods the screen |
| | Hero | The tap photo set inside the drop, with the headline split around it |
| | Statement | Words fill with ink as you scroll; the photo un-clips with parallax |
| 01 | Services | A pinned track where the service panels fold open in 3D as you scroll |
| 02 | Finishes | The bathroom photo re-lights in each metal (brass, nickel, chrome, black, copper, bronze), with a small 3D lever |
| 03 | Behind the wall | A before/after X-ray slider showing the pipe runs, valves and waste behind a finished bathroom |
| 04 | How we work | A copper pipe draws the timeline as the photos change beside it |
| 05 | Anatomy | A pinned 3D tap that explodes part by part as you scroll |
| 06 | Pricing | A fixed-price list ruled like a ledger, with a dark diagnostic card |
| 07 | Heater sizer | Answer two questions; a 3D tank fills to the size you need |
| 08–10 | Reviews, emergency, FAQ, contact | The emergency number set large on night water; contact is details only, no form |
| 11 | Footer | Laid out like the title block on an architectural drawing |

Site-wide touches:

- **Dark mode.** The whole palette re-maps, and the hero and emergency sections turn to night water.
- **Urgent mode.** One tap turns the accents signal red and opens the emergency sheet.
- **Interface sounds.** These are synthesised with Web Audio, with no sound files: water drops on hover, a plop on click, a chime for dark mode and a rush of water as the loader floods. They can be turned off, and the setting is remembered.
- **Page details.** A cursor ring on desktop, a ripple between pages, a scroll-progress line and an idle drip on the menu icon.
- **Style guide** at [`/style-guide`](https://tidewell-fr.vercel.app/style-guide). It covers the logo, colour, type, finishes, components and voice.

Motion respects `prefers-reduced-motion`.

## Design system

**Colour.** The neutrals are warm and faintly green-tinted, with no pure white or black.

| Token | Hex | Use |
|---|---|---|
| Deep tide | `#12343b` | Primary, night surfaces |
| Tide | `#1e5560` | Secondary |
| Seaglass | `#8fb3ae` | Accents on dark |
| Brass | `#b08a4e` | The brand metal: rules, numbers, the drop |
| Ink | `#0f1416` | Text, dark surfaces |
| Bone | `#f7f4ee` | Page background |
| Signal | `#b5482a` | Urgent mode only |

**Type.** Fraunces is the display face, Inter is for text and JetBrains Mono is for labels, numbers and the phone line. All are self-hosted via Fontsource.

All tokens live in [`src/shared/styles/index.css`](src/shared/styles/index.css) as a Tailwind v4 `@theme`.

## Stack

- [React 19](https://react.dev) + TypeScript, built with [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animation and scroll-linked effects
- [Three.js](https://threejs.org) via [React Three Fiber](https://r3f.docs.pmnd.rs) and drei for the 3D models. These are built in code, not loaded from files.
- [React Router](https://reactrouter.com)
- Web Audio API for the sounds

## Project structure

```
src/
  app/            router
  features/       one folder per feature, each with ui/, data/ and lib/
    home/         the home page and its sections
    loader/       the drop loader and its sound
    site-layout/  header, footer, menu, dark/urgent/sound toggles, cursor ring
    contact/      contact details and live open/closed status
    style-guide/  the /style-guide page
  shared/
    config/       company details and opening hours
    lib/          stores, preferences, sounds, small hooks
    motion/       shared animation helpers
    three/        the 3D stage and models
    styles/       design tokens and global CSS
    ui/           shared components (logo lockup, marks)
```

Conventions: one component per file, and no more than one custom hook per file. 3D scenes mount only when they come near the viewport.

## Running it

Requires Node 20.19+ or 22.12+ (as Vite 8 does).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the build locally
```

## Deploying

The site is hosted on [Vercel](https://vercel.com). [`vercel.json`](vercel.json) builds with `npm run build` and serves `dist/`. It sends unknown paths to the app, so routes like `/style-guide` work on refresh, and caches hashed assets long-term.

## Credits

The photography is from [Pexels](https://www.pexels.com), used under the [Pexels license](https://www.pexels.com/license/). Each photo's source page is listed in [`src/features/home/data/images.ts`](src/features/home/data/images.ts).

The reviews, prices, licence number and email address are placeholders. Tidewell is not a real company.
