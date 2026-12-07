# Verasity site

Next.js (App Router) app. The landing page is served at `/`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Layout

```
src/app/                       routes, root layout, global CSS (fonts, page background)
src/features/landing/
  Landing.tsx                  puts the sections in order and starts/stops the animation
  Section.tsx                  one block of the page: places it and loads its artwork
  Text.tsx                     <Text>, <Span>, <Follow>: real HTML text placed on the design
  RichText.tsx                 the small markup used in content files (see below)
  landing.css                  shared landing styles
  sections/<Name>/
    content.ts                 the words: edit copy here
    layout.ts                  where each piece of text sits, its font, size and colour
    <Name>.tsx                 puts the content and layout together
    <name>.css                 styles only this section uses (optional)
  engine/                      scroll and intro animations
public/landing/sections/       one SVG per section: shapes, images, lines (no text)
public/landing/img, video/     images and videos
public/fonts/                  shared fonts
```

Sections, top to bottom: Hero, Nav, Shift, Platform, Solutions, OneSignal, Customers, Trust.

## Editing copy

Open `sections/<Name>/content.ts` and change the strings. The markup inside strings:

| Write      | Shows as                                    |
| ---------- | ------------------------------------------- |
| `**word**` | bold (some sections also resize it)         |
| `[[word]]` | highlight (lime, or the section's gradient) |
| `\n`       | line break                                  |

Things to keep in mind:

- **Buttons, pills and chips are drawn in the artwork.** Their shapes don't grow with the
  text, so keep labels about the same length.
- Paragraphs wrap at the width in `layout.ts`. Longer copy adds lines downwards; if it starts
  to run into something below, shorten it or change `top`/`width` in `layout.ts`.
- **Shift tags** (`sections/Shift/content.ts`, `tags`): each needs an `icon` from
  `email, identity, executives, brand, voice, sms, qr`.
- The +41% stat in Platform types itself in letter by letter; the Shift heading fills from
  grey to white as you scroll. Both work with any text.

## Editing positions and type

`layout.ts` values are in **design units**: the design is 1920 wide, and every number scales
with the window. Positions are measured from the section's top-left corner (Shift's pinned
copy is measured from the top of the page).

Each entry: `font` (`funnel`, `nohemi`, `mono`), `size`, `ls` (letter-spacing in em), `lh`
(line height), `top`, `x` with `align` (`left` = left edge, `center` = middle,
`right` = right edge), optional `width` (wrap width; without it the text stays on one line),
`color`, `opacity`, `bold`, `shadow`.

## How text and animation fit together

- The artwork SVGs still contain an invisible placeholder (`data-text`) wherever text used to
  be, with the original id. The animation engine animates those ids as before.
- Text inside an animated part of the artwork is wrapped in `<Follow art="layer id">`. The
  engine (`engine/follow.js`) copies that layer's fade, wipe and movement onto the text, so
  the two move together. If you add text inside a card that animates, wrap it the same way.
- `engine/typewriter.js` and `engine/textSweep.js` drive the typing stat and the Shift sweep.

## Adding a section

1. Export the block's artwork without text to `public/landing/sections/<name>.svg` (same
   1920-wide coordinates, cropped to the block).
2. Create `sections/<Name>/` with `content.ts`, `layout.ts` and `<Name>.tsx` using
   `<Section name top bottom>` and `<Text>`.
3. Add it to `Landing.tsx` in page order. If the page gets taller, update `PAGE_H` in
   `Section.tsx`.

## Adding pages

Add a folder under `src/app/` (for example `src/app/pricing/page.tsx`). Put page-specific
code in its own folder under `src/features/`.

Link back to the landing page with `next/link` as usual: the animation is torn down on
leave and restarted on return.

## Engine notes

- The engine finds artwork by the IDs in the SVGs. Keep ids when re-exporting artwork.
- `engine/index.js` runs the sections in a fixed order; later ones depend on earlier DOM
  changes.
- Use the helpers from `engine/scope.js` (`frame`, `listen`, `onDispose`, ...) for any new
  frame, timer or listener, so it stops on navigation.
- The landing CSS targets global IDs (`#wrap`, `#stage`, ...). Avoid reusing those IDs elsewhere.

## Fonts

Only `Nohemi-Regular` and `FunnelDisplay-Regular` are in `public/fonts/`. Bold is synthesised
by the browser, lighter/medium weights show as regular, and mono text uses Courier New. Drop
the other weights into `public/fonts/` and add `@font-face` rules in `src/app/` to get the
exact look.

## Performance notes

- The 0/1 texture is the React Bits `GradientASCII` background
  (`src/components/react-bits/`, with local additions listed at the top of the file).
  `engine/binaryTexture.js` creates one host per band *under* the artwork;
  `BinaryBackground.tsx` mounts the component into them and sets its look. It redraws at
  most 30 times a second, only while on screen, and holds still while the page scrolls.
- Anything that changes inside the SVG repaints a large area. In frame loops, skip the work
  when the value has not changed, and read layout before writing to the DOM.
- The looping video is paused while it is faded out.
