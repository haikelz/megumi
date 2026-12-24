---
name: Katou Megumi
description: Posters printed in one ink for Katou Megumi, the only thing on them in full colour.
colors:
  jacket-red: "#eb6170"
  obi-plum: "#3a1f47"
  plum-ink: "#2b1430"
  crimson: "#d42a50"
  blossom: "#fbd3de"
  paper: "#ecebf0"
  white: "#ffffff"
  screen-dark: "#2a2a2a"
  screen-light: "#dcdcdc"
  night-paper: "#201426"
  night-ink: "#fbf3f8"
  night-obi: "#4d2a60"
  night-hair-ground: "#4a2350"
typography:
  poster:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "min(7.2cqw, 12.5svh)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  hill-headline:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "min(5.6cqw, 11svh)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  hair-headline:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "6.4cqw"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  quote:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "min(6.2cqw, 12svh)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  bento-headline:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "min(5.2cqw, 6rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  closing-headline:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "min(6.6cqw, 13svh)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  hair-word:
    fontFamily: "Dela Gothic Megumi, sans-serif"
    fontSize: "100px"
    fontWeight: 400
  display:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(2.25rem, 4.6cqw, 5rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  display-stacked:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(1.5rem, 7.6cqw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  search-headline:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(1.5rem, 3.4cqw, 4rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.6
  length-copy:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  caption:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  fact:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.35
  label:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.2
  name-reading:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    letterSpacing: "0.3em"
  vertical-ja:
    fontFamily: "Shippori Megumi, serif"
    fontSize: "min(6.6svh, 4rem)"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.04em"
  vertical-closing:
    fontFamily: "Shippori Megumi, serif"
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 4.5rem)"
  section: "clamp(4rem, 9vw, 8rem)"
  gap: "clamp(0.5rem, 0.9vw, 1rem)"
  header: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.5rem 0.9rem"
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum-ink}"
  button-primary-active:
    backgroundColor: "{colors.blossom}"
    textColor: "{colors.plum-ink}"
  button-on-red:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.5rem 0.9rem"
  length-choice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.plum-ink}"
    typography: "{typography.title}"
    padding: "1.5rem clamp(1.25rem, 4.5vw, 4.5rem) 2rem"
  length-choice-selected:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.white}"
  site-header:
    textColor: "{colors.plum-ink}"
    height: "4.5rem"
---

# Design System: Katou Megumi

Design system: the project's own, not ReUI. Token source: `src/styles/global.css` (`:root` and `.dark`). Deliberate deviations from the owner's guideline: named hex tokens, Mochiy Pop, Zen Maru and Shippori instead of Geist, plain CSS classes, square corners, no borders. This is an editorial poster, not application UI.

## Overview

**Creative North Star: "One Ink, and Her"**

The landing page is a run of posters printed in one red ink on cool grey paper. Megumi is the only thing in full colour. You almost walked past her because she was printed like everything else; looking brings the colour in. Type is as large as the pictures, panels meet at paper gutters like a manga page, and cut-outs with a white die-cut edge cross the panel borders.

`/search`, 404 and 500 keep the earlier look, "The Light-Novel Jacket": a flat red cover with a plum band (`.obi`) and Mochiy Pop lettering. They share the red, plum, body font and logo with the landing page.

**Key Characteristics:**
- Pictures rest as dot screens in one ink and gain colour when looked at.
- Dela Gothic One headlines on steps of paper that cut into the pictures.
- Square corners, no shadows. Depth comes from overlap and the white die-cut edge.
- Each section has its own layout and its own scroll device.

## Colors

### Primary
- **Jacket Red** (jacket-red): the one ink. Dot screens, flat fields, the hair words, the closing poster, and the covers of the other pages.

### Secondary
- **Crimson** (crimson): actions, the stretched word "long", selection, scrollbar.
- **Obi Plum** (obi-plum): the band on `/search`, 404 and 500, and the chosen hair length in the dark theme.

### Tertiary
- **Blossom**: the ground of the hair poster, and pressed buttons.

### Neutral
- **Plum Ink**: headlines, text, the name window. **Paper**: page ground and headline steps. **White**: die-cut edges, and type on red.
- **Screen Dark** and **Screen Light**: the two ends of the dot pattern. They never show; the contrast filter turns them into ink or paper.

**The One Ink Rule.** `--print-dark` and `--print-light` colour every dot screen. In the light theme that is red on white, so a picture stands out from the paper around it; in the dark theme, night paper on red, so faces keep their light side light. The hill and the red fields look the same in both themes.

## Typography

**Poster Font:** Dela Gothic Megumi (with sans-serif), landing page headlines
**Lettering Font:** Mochiy Pop Megumi (with sans-serif), `/search`, 404 and 500
**Body Font:** Zen Maru Megumi (with sans-serif)
**Vertical Japanese:** Shippori Megumi (with serif)

All are OFL subsets in `src/assets/fonts`: Dela Gothic One (Latin only), Mochiy Pop One (with 見つけて), Zen Maru Gothic Medium and Bold, and Shippori Mincho B1. Each holds Latin plus only the Japanese characters in use. New Japanese text needs a new subset made with pyftsubset. The 加藤恵 title is outlines from Mochiy Pop One, one path per separate stroke, in `name-strokes.ts`.

Landing page headings are Dela Gothic One and the other pages' are Mochiy Pop, both at their only weight, 400. Their line metrics are overridden so stacked steps do not cover descenders. Body is Zen Maru 500 at 1.6; buttons, nav and fact labels are 700. The title's reading is in SVG units. Shippori is used only for the vertical lines 運命の人は、同じクラスだった。 and またね。

**The Japanese Is Artwork Rule.** Japanese set as artwork is marked `lang="ja"`, hidden from assistive technology, and its meaning is given in English.

## Layout

One fluid gutter for text and one narrow gap between panels. All sizes come from the container, so the posters scale whole.

- **Cover:** a one-ink still on the left with 加藤恵 overprinted, a red field running off the right, and her cut-out across both. The headline climbs down three steps; its last line sits on a paper band with four facts, one sentence and the action. The name sits above her cut-out, so no blossom hides it. At 44rem or up to 5:4 the panels stack.
- **Hill:** a 380vh scroll on a sticky stage, filled by the dot screen. A red strip with the vertical line closes it (a bar at the bottom in portrait and on low screens). In portrait the headline moves to the top and its text to the bottom, so she stays in view between them.
- **Hair:** the word "long" stands three lines tall inside the headline. In windows at least 60rem wide, 40rem tall and 5:4 in shape, the poster pins for 320vh: three rows down the left, each longer than the last, and her cut-out over a word drawn as tall as her hair. In every other window the rows sit under the picture, which is only as tall as the window leaves room for, so a choice and its result show together.
- **Clip:** a 420vh scroll. 恵 opens onto the clip, which fills the stage, and the quote steps in from the right.
- **Pictures:** a bento grid of six square-celled columns (two at 44rem): eleven pictures around a red headline block in the third row. Tiles always complete the rectangle.
- **Close:** 恵 in white, taller than the sketch in front of it, on red. No footer.

## Elevation & Depth

Flat. No shadows anywhere. Focus is an outline whose colour follows the ground: ink is white in the band, plum in the header.

**The Step Rule.** Type over a picture sits on solid steps of paper (`.steps`), never a scrim or gradient. Steps follow the length of their lines and may be indented, as "walked past" and the hill are.

## Shapes

Square corners everywhere (0px). The only curves are hers, the blossoms' and the lettering's.

## Components

- **Buttons:** crimson with a white label; white on hover, blossom when pressed; plum on the red back cover. Focus is a 3px outline in the ground's ink.
- **Navigation:** bold links underlined on hover; a system, light and dark toggle.
- **Print** (`print.astro`): a picture as a one-ink dot screen, made in CSS, with the full-colour picture above it. On hover or keyboard focus, dots of colour grow until they join, and on the cover the name gains a paper edge to stay readable. On touch screens the tiles near the middle of the screen are in colour.
- **Dot screen** (`halftone.ts`): the hill's WebGL canvas. It blends two pictures through one pattern of dots, from a sixth of the screen down to 8px, then spreads colour from her face. Without WebGL 2, after a lost drawing context, or when a picture fails to load, the hill shows two stills.
- **Die-cut edge:** white. It is part of `cover.webp`; the hair cut-outs get it from `.die-cut`.
- **Hair lengths:** three buttons; the chosen one is plum, its figure slides in and its word grows down.
- **Bento tile:** a Print in a button, focused on her face. It opens uncropped in the lightbox, with no visible description.
- **Logo:** `public/logo.svg`, the 恵 from the title in plum on jacket red, its last stroke a white cherry petal. It sits in the header and is the favicon and touch icon.
- **Share image:** `public/og-megumi.jpg`, 1200 by 630: a still of her pouting in episode 6 (wiki file `Saenai_Heroine_no_Sodatekata_-_Ep_6_-_15.png`), with no lettering. The bottom edge is trimmed to fit.
- **Error pages:** `404.astro` and `500.astro` share `error-page.astro`: jacket red, the code in white display type, a cut-out, and the band with one action. On 404 she stands in front of the zero as a plum silhouette, then appears. On 500 she pouts beside the code, which is hidden on narrow and portrait screens. Both are `noindex`.
- **Search page:** `search.astro`, used as a browser homepage. Megumi holds out her glasses on jacket red with a white die-cut edge, between 見つけて in white display type: two vertical columns beside her, one row above her on narrow and portrait screens. The band holds the headline (the English for the lettering) and one field joined to a crimson button. The field is focused on load and ringed in crimson. Typing turns the letters plum one by one. Nothing animates on load. Under the field, past searches sit in one sideways-scrolling row of plum ink tiles that narrows as you type, with an underlined "Clear history" at its end; the row is hidden while there is no history. Offline, a line under them says so and keeps the typed search. It is `noindex`.
- **Facts:** one row under her name on the cover, bold labels; two columns up to 60rem wide and wherever the cover stacks.
- **Motion:** `src/scripts/motion.ts` (GSAP). The cover arrives plate by plate: the red field wipes on, the steps slide in, and she appears in growing dots. "walked past" slides away as you scroll. The hill's dots shrink into the street, then into her, then into colour. "long" stretches, and scroll grows her hair. 加藤恵 enlarges until 恵 is a window onto the clip, and the quote steps in. Bento tiles open like shutters. The sketch draws itself in. Petals fall on the cover and the close. States change in 200 to 250ms. With reduced motion nothing moves, the hill becomes two colour stills and the clip stays on its poster.

## Do's and Don'ts

### Do:
- **Do** let pictures rest in one ink and bring colour only where the visitor looks.
- **Do** let a cut-out cross a panel border.
- **Do** use only pictures from the [Saekano Wiki gallery](https://saekano.fandom.com/wiki/Category:Images_of_Megumi_Kato), by file page ID: cover 3306, hill 2372, hill-close and hair-short 2463, hair-ponytail 3490, hair-long and volume-7 2394, collection 3307, message 3199, sketch 3200, fist 3484, classroom 3489, aquarium 2388, profile 3274, glasses 2349, bookshelf 3485, night 3488, controller 3467. The search page's `search` is `glasses` cut out along its ink outline and printed in plum instead of black. The 500 page's `pout` is cut from the same episode 6 still as the share image. The eight from fist to controller come from the wiki's 300px previews. Small sources were upscaled with Real-ESRGAN (realesrgan-x4plus-anime); cut-outs start from BiRefNet mattes, and the hair cut-outs also have their old ground colour removed from the edges. The cover files also carry a white die-cut edge that fills the slivers between hair strands. None is licensed for reuse.

### Don't:
- **Don't** cover her face.
- **Don't** redraw or generate her.
- **Don't** use shadows, rounded cards, or small labels above headings.
- **Don't** let Japanese text carry meaning alone; give it in English.
