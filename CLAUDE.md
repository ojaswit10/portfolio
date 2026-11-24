# Ojaswit Singh — portfolio (Next.js build)

Build a one-page personal portfolio in Next.js from a finished design. The design is final: match it, don't redesign it. `reference/design-prototype.html` is the approved prototype (a design-canvas file: `{{holes}}`, `<sc-for>` loops and a `DCLogic` class — read it for layout, copy, colors and motion, don't run it). All copy and data are below; the prototype is the tiebreaker on anything visual.

## Stack

- Next.js 15 (App Router) + TypeScript, `src/` dir, deploy target Vercel
- Tailwind CSS for layout utilities; design tokens as CSS variables (below)
- `gsap` + `@gsap/react` (ScrollTrigger plugin). No other animation library.
- Fonts via `next/font/google`: **Archivo** (variable, include the `wdth` axis — the display type uses `font-stretch: 125%`) and **IBM Plex Mono** (400, 500)
- Images: `next/image`, files already in `public/images/` (transparent cut-outs, .webp)

## File layout

```
src/app/layout.tsx        fonts, metadata, <body> bg
src/app/page.tsx          composes the sections (server component)
src/app/globals.css       tokens, a few keyframes, reduced-motion rules
src/components/Hero.tsx         "use client" (intro + scroll-out animation)
src/components/Work.tsx         "use client" (sticky bar, sticky objects, palettes, reveals)
src/components/Experience.tsx   server; reveal handled by a tiny client wrapper
src/components/Contact.tsx      server
src/components/Reveal.tsx       "use client" generic rise-in on scroll
src/data/projects.ts            the four projects (typed)
src/data/profile.ts             jobs, skills, links
```

## Design tokens

| Token | Value | Use |
|---|---|---|
| `--ink` | `#101113` | page background (hero, experience, contact) |
| `--bone` | `#ECE8E1` | main text on ink |
| `--mute` | `#A7A39C` | mono labels on ink |
| `--body` | `#D6D2CB` | paragraph text in experience |
| `--signal` | `#FF6A1A` | THE loud accent outside the work section: hero CTA, dot, email |
| `--rule` | `rgba(236,232,225,0.16)` | 1px dividers |

Rules from the design (keep them):
- 2 quiet colors + 1 loud accent per section. The accent appears in very few places.
- Extreme type contrast: huge expanded display type vs small mono labels, little in between. Labels are sentence case, not uppercase.
- Display type: Archivo 900, `font-stretch: 125%`, `letter-spacing: -0.04em…-0.045em`, `line-height: 0.84–0.9`.
- Mono labels: IBM Plex Mono 12–13px.
- Buttons: square-ish (`border-radius: 2px`), min-height 46–52px. No pills, no glass, no gradients, no emoji, no icon boxes.
- Links: underline grows from 0 → 100% width on hover (background-size trick).
- A colored light rakes in from the LEFT on hero and work: an absolutely positioned layer, `mix-blend-mode: screen`, colored, masked with
  `radial-gradient(ellipse 60% 90% at -6% 50%, #000 0%, rgba(0,0,0,.55) 18%, rgba(0,0,0,.22) 38%, transparent 70%)`.
  Objects throw shadows to the RIGHT: `filter: drop-shadow(40px 26px 26px rgba(0,0,0,.45–.6))`.
- Page root uses `overflow-x: clip` (NOT `hidden` — `hidden` breaks `position: sticky`).

## Sections

### 1. Hero (`min-height: clamp(680px, 100vh, 920px)`)
- Light layer: `--signal`, opacity 0.42.
- Nav row: "Ojaswit Singh" (Archivo 900, 18px, stretch 125%) · links Work / Experience / Contact (anchors) · "Résumé ↗" (mono, href TODO). Nav links hide under 900px.
- Mono line with an 8px signal dot: `Open to summer internships · B.Tech CSE, KIIT · SDE at Origennt`
- H1 "OJASWIT": `clamp(64px, 13.4vw, 196px)`, each letter in its own inline-block span (for the intro), `overflow: hidden` on the h1 so letters rise out of a slot, `text-shadow: 0.07em 0.03em 0.12em rgba(0,0,0,.6)`.
- Below: tagline (19–23px, 500) `I build things end to end. From the database down to the bootloader.` + CTA "See the work ↓" (signal bg, ink text → #work) + "GitHub ↗" link. Right-aligned mono caption: `fig. 01 · what's underneath`.
- Floating object: `hero-board.webp` (vintage circuit board), absolute, `right: clamp(24px, 9vw, 160px); top: 13%; width: clamp(280px, 33vw, 480px)`, slow CSS float (7s ease-in-out, ±14px, ±1deg rotate), drop-shadow right. Under 900px: `right:-6%; width:58vw; top:20%`.

### 2. Work (`#work`) — the main event
Layout: section background/text/accent come from the ACTIVE project and transition (0.6s) as you scroll.
- **Sticky bar** (`position: sticky; top: 0; z-index` above content, background = active project bg): mono "Selected work · 01 / 04", then four tab buttons (`01 x86 Bootloader` …). Tab style: 1px border `rgba(128,128,128,.4)`, 14px/700, min-height 44px; active tab = filled with the project accent, text in its `onAccent`. Clicking a tab smooth-scrolls to that project (offset by the bar height, ~84px). Under it a 3px progress line (accent) scaled by scroll: `scaleX((pos + 1) / 4)`.
- **Light layer** that stays in view: `position: sticky; top: 0; height: 100vh; margin-bottom: -100vh; pointer-events: none`, colored per project.
- **Two columns**: left = four `<article>`s that scroll normally, each `min-height: calc(100vh - 84px)`, vertically centered, padding 56px 0. Right = `position: sticky; top: 84px; height: calc(100vh - 84px)` column holding the four object images stacked absolutely at center.
- Article content, in order: mono `year · kind` → H3 name (`clamp(40px, 5.4vw, 84px)`, display style) → one-line description (19px) → two columns: "What it does" (numbered 01–03, 15px) | "The hard part" (accent dot label, 16px/500) → "how it fits together" diagram: a wrapping row of mono boxes (1px border) joined by small arrow SVGs, the 3rd box filled with the accent → row: stack (mono 12.5px) + "Code ↗" button (accent bg) + "Live ↗" link ONLY when `live` exists.
- Under 900px: hide the sticky object column; show each project's image at the top of its article instead (max-height 260px). Bar tabs wrap.

### 3. Experience (`#experience`)
H2 "Where I work" (display style, `clamp(40px, 5.4vw, 80px)`). Rows separated by `--rule`: org (22px/800) + mono role · paragraph (16px, `--body`, max 640px) · mono dates. Then a 4-column wrap of skills (mono label + mono list).

### 4. Contact (`#contact`)
Mono "Contact" → H2 "Let's build / something." (`clamp(48px, 8vw, 128px)`) → email as a large signal-colored link (`mailto:`) → footer row: GitHub / LinkedIn / LeetCode links · `© 2026 Ojaswit Singh · Bhubaneswar`.

## Motion (GSAP) — one loud motion, everything else calm

Use `useGSAP(() => {...}, { scope: ref })` in each client component; register once: `gsap.registerPlugin(ScrollTrigger, useGSAP)`. Never use bare `useEffect` for GSAP (React strict mode double-runs effects in dev → doubled/jittery tweens; `useGSAP` reverts on cleanup).

1. **Hero intro (the loud one)**, timeline `defaults: { ease: 'expo.out' }`:
   letters `from({ yPercent: 115, duration: 1.1, stagger: 0.06 })` → board wrapper `from({ y: -180, scale: 0.86, autoAlpha: 0, duration: 1.4, ease: 'back.out(1.6)' }, 0.2)` → tagline/CTA/caption `from({ autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.1 }, 0.6)`.
2. **Hero scroll-out** (scrub, trigger = hero, `start: 'top top', end: 'bottom top'`): h1 `yPercent: -35`; board wrapper `y: -160, rotation: 8`. Animate wrappers, not the elements the intro animates, so the two never fight.
3. **Work — one number drives everything.** `const proxy = { pos: 0 }` tweened 0 → 3 with `ease: 'none'`, `scrollTrigger: { trigger: articlesList, start: 'top 84px', end: 'bottom bottom', scrub: 0.6 }`, `onUpdate: layout`.
   `layout()`: for each object i, `d = i - pos`, `opacity = max(0, 1 - |d| * 1.6)`, `y = d * 220`, `rotation = d * -12`, `scale = 1 - 0.14 * min(|d|, 1.5)` (use `gsap.set` / `quickSetter`), set the progress bar, and `active = round(pos)` → setState only when it changes (drives palette + tabs). Scrolling back just works because nothing is stateful.
4. **Reveals** (calm, `once: true`): each article's blocks `from({ autoAlpha: 0, y: 28, stagger: 0.08, duration: 0.8, ease: 'power3.out' })` at `start: 'top 72%'`; the diagram's boxes+arrows `from({ autoAlpha: 0, x: -12, stagger: 0.06 })` at `top 85%`; experience rows and both H2s rise the same way.
5. `ScrollTrigger.refresh()` after `document.fonts.ready` and after the images load (heights change).
6. `prefers-reduced-motion: reduce` → skip 1, 2 and 4; keep 3 with `scrub: true` (instant); stop the CSS float. Use `gsap.matchMedia()`.

## Data

`src/data/projects.ts` — order matters (Haven last):

```ts
export type Project = {
  slug: string; name: string; year: string; kind: string;
  bg: string; fg: string; accent: string; onAccent: string; light: string; lightOpacity: number;
  image: { src: string; alt: string; width: number; height: number; fit: 'height' | 'width'; size: string; shadow: number };
  line: string; does: string[]; hard: string; stack: string; flow: string[]; code: string; live?: string;
};

export const projects: Project[] = [
  {
    slug: 'bootloader', name: 'x86 Bootloader', year: '2025', kind: 'Systems project',
    bg: '#0B1BA0', fg: '#EDEFFF', accent: '#55FFFF', onAccent: '#0B1BA0', light: '#55FFFF', lightOpacity: 0.3,
    image: { src: '/images/floppy.webp', alt: 'A red 3.5-inch floppy disk', width: 903, height: 918, fit: 'height', size: 'min(46vh, 460px)', shadow: 0.5 },
    line: 'A two-stage bootloader in NASM that runs before any operating system exists.',
    does: [
      'Stage 1 loads at 0x7C00, finds the boot drive and reads stage 2 with INT 13h, with error handling.',
      'Writes to the screen through BIOS text output, with nothing underneath it.',
      'A batch script builds the floppy image automatically and boots it in Bochs.',
    ],
    hard: 'I’ve loved computers since I was a kid and always wanted to know what was underneath. Is it magic? Probably not. So I read Intel’s architecture manuals and wrote the code that runs before anything else does. Debugging was a nightmare: every small fix meant reassembling, rebuilding the floppy image and booting again, and at that level one wrong byte just hangs the machine.',
    stack: 'NASM · x86 real mode · BIOS interrupts · Bochs',
    flow: ['BIOS', 'Stage 1 · 0x7C00', 'INT 13h disk read', 'Stage 2', 'BIOS text output'],
    code: 'https://github.com/ojaswit10', // TODO: repo URL
  },
  {
    slug: 'formify', name: 'Formify', year: '2026', kind: 'Live · personal project',
    bg: '#00375A', fg: '#EEF3F7', accent: '#FFD166', onAccent: '#00375A', light: '#9FD3FF', lightOpacity: 0.3,
    image: { src: '/images/plane.webp', alt: 'A crumpled ball of paper next to a neatly folded paper plane', width: 1100, height: 285, fit: 'width', size: 'min(36vw, 560px)', shadow: 0.45 },
    line: 'Turns a text, PDF or Word document into a ready-to-share Google Form.',
    does: [
      'Parses text, PDF and DOCX files in the browser, then LLaMA 3.3 70B (via Groq) pulls the questions out.',
      'An editable preview before publishing: edit, reorder, delete, change question type, mark correct answers.',
      'Three REST routes handle sign-in, AI question parsing and automated form creation.',
    ],
    hard: 'Getting a language model to hand back questions in a shape the Google Forms API would accept, every time, not just most of the time. I pinned the model to a strict output format, checked every response before it reached the preview, and gave people an editor to fix whatever still slipped through.', // TODO: owner to confirm wording is accurate
    stack: 'Next.js 15 · TypeScript · Groq · Google Forms API · NextAuth v5',
    flow: ['Document · txt / pdf / docx', 'Client-side parsing', '/api/parse · LLaMA 3.3 70B', 'Editable preview', '/api/create · Google Forms'],
    code: 'https://github.com/ojaswit10', // TODO: repo URL
    live: '', // TODO: Formify live URL (the only project with a live link)
  },
  {
    slug: 'chatroom', name: 'Realtime Chatroom', year: '[Year]', kind: 'First project',
    bg: '#200E17', fg: '#F3E4EA', accent: '#FF5C8A', onAccent: '#200E17', light: '#FF5C8A', lightOpacity: 0.32,
    image: { src: '/images/phones.webp', alt: 'Two vintage black telephone handsets joined by one cord', width: 857, height: 933, fit: 'height', size: 'min(54vh, 540px)', shadow: 0.55 },
    line: 'A chatroom where messages land the moment they’re sent. The project I taught myself backend on.',
    does: [
      'Live chat in the browser, served by Node and Express with EJS views.',
      'Accounts and sign-in, with passwords hashed and salted, never stored as plain text.',
      'Middleware that guards every route needing a signed-in user.',
    ],
    hard: 'My first project, and the one that taught me the most. Auth was the wall: writing my own middleware to protect routes, and understanding why passwords are hashed and salted instead of stored. I broke it more times than I can count before it clicked, and everything I’ve built since stands on it.',
    stack: 'Node · Express · EJS', // TODO: add the real-time library (Socket.IO or ws)
    flow: ['Browser · EJS views', 'Express server', 'Auth middleware', 'Hashed + salted passwords', 'Live messages'],
    code: 'https://github.com/ojaswit10', // TODO: repo URL
  },
  {
    slug: 'haven', name: 'Haven', year: '2026', kind: 'Personal project',
    bg: '#0F1D18', fg: '#E6EEE8', accent: '#8EE3B0', onAccent: '#0F1D18', light: '#8EE3B0', lightOpacity: 0.28,
    image: { src: '/images/stones.webp', alt: 'Six dark stones balanced in a stack', width: 786, height: 983, fit: 'height', size: 'min(54vh, 540px)', shadow: 0.55 },
    line: 'An AI emotional wellness platform: guided conversations, assessments and daily recovery plans.',
    does: [
      'Multi-session AI conversations, 15-question assessments and 5-task daily recovery plans.',
      'Ten Prisma models covering auth, assessments, journals, conversations, progress and recovery.',
      'Seven REST route groups, Google sign-in and role-based sessions, running in Docker Compose.',
    ],
    hard: 'Haven was personal, which made it harder to get right. An AI that talks to someone on a bad day has to feel safe and continuous, so the real work was remembering context across sessions and designing ten data models so that journals, assessments and recovery plans add up to one honest picture of progress.', // TODO: owner to confirm wording is accurate
    stack: 'Next.js 16 · TypeScript · PostgreSQL · Prisma · NextAuth · Groq · Docker',
    flow: ['Next.js client', '7 REST route groups', 'Prisma · 10 models', 'PostgreSQL', 'Groq · LLaMA 3.3 70B'],
    code: 'https://github.com/ojaswit10', // TODO: repo URL
  },
];
```

`src/data/profile.ts`:

```ts
export const links = {
  email: 'ojaswitsingh10@gmail.com',
  github: 'https://github.com/ojaswit10',
  linkedin: 'https://www.linkedin.com/in/ojaswit-singh-892b86326',
  leetcode: 'https://leetcode.com/u/qdXftJ2zdV',
  resume: '', // TODO: résumé PDF URL
};

export const jobs = [
  { org: 'Origennt', role: 'Software Development Engineer', when: 'Oct 2026 – now',
    text: 'Built the DPR reporting pipeline in Google Apps Script. Migrating the company website from HTML and CSS to Next.js and TypeScript (in progress).' },
  { org: 'GeeksforGeeks KIIT', role: 'Technical Team Member', when: 'Dec 2025 – now',
    text: 'Rebuilt the KIITKatalog interface in React and Tailwind from the design team’s designs. Backend for club projects, and 100+ interviews for web dev recruitment.' },
  { org: 'KIIT, Bhubaneswar', role: 'B.Tech, Computer Science', when: '2024 – 2028',
    text: 'CGPA 8.44. Data structures, databases, operating systems, computer networks, algorithms.' },
];

export const skills = [
  { k: 'Languages', v: 'C · C++ · Java · JavaScript · TypeScript · Python · SQL' },
  { k: 'Backend', v: 'Node · Express · REST · WebSockets · JWT · OAuth 2.0' },
  { k: 'Frontend', v: 'React · Next.js · Tailwind' },
  { k: 'Data & tools', v: 'PostgreSQL · MySQL · MongoDB · Prisma · Docker · Git' },
];
```

## Gotchas

- Every GSAP component is `"use client"`; keep `page.tsx` a server component and pass data down as props.
- `useGSAP` with `scope` + selector strings inside it; no manual `kill()` needed. Register plugins at module top level of a client file, once.
- Sticky breaks if ANY ancestor has `overflow: hidden/auto`. Use `overflow-x: clip` on the root.
- Hero image: `next/image` with `priority`; give every image explicit width/height (in the data) so there's no layout shift. The object images in the sticky column use `loading="eager"` (they're small and all needed early).
- Don't animate the same property of the same element from two tweens (intro vs scroll-out) — use wrapper elements.
- Contrast: all text ≥ 4.5:1 on its background, including mono labels on each project color.
- Accessibility: real `<button>`s for tabs with `aria-current`, decorative images in the sticky column `alt=""` + `aria-hidden` (the mobile inline copies carry the real alt), visible `:focus-visible` outlines.
- Lighthouse target: Performance ≥ 90 on mobile. GSAP is the only JS dependency of note.

## Placeholders to leave clearly marked (owner will fill)

Formify live URL · each repo URL · résumé link · Chatroom year and real-time library. The Formify and Haven "hard part" texts were drafted for the owner — leave the TODO comments on them.

## Done when

- `npm run build` passes with no type errors; `npm run lint` clean.
- Side by side with `reference/design-prototype.html` the sections, copy, colors and motion match.
- Scrolling down then back up through Work reverses cleanly; tabs jump to the right project; nothing is ever clipped at 1366×768 or 1440×900.
- At 390px wide everything stacks, no horizontal scroll, images show inline per project.
- With reduced motion on, nothing animates except the instant palette changes.

## Image credits (Unsplash / Pexels licenses, attribution optional)
Circuit board: Nicolas Foster (Pexels) · Floppy: Fredy Jacob (Unsplash) · Paper plane: Matt Ridley (Unsplash) · Telephones: Alex Andrews (Pexels) · Stones: Jeppe H. Jensen (Unsplash)
