---
name: Katou Megumi
description: A light-novel jacket for Katou Megumi, the heroine you almost walked past.
colors:
  jacket-red: "#eb6170"
  obi-plum: "#3a1f47"
  plum-ink: "#2b1430"
  crimson: "#d42a50"
  blossom: "#fbd3de"
  hair-shade: "#f3a5ba"
  paper: "#ffffff"
  hill-sky: "#a9d8ef"
  night-paper: "#201426"
  night-ink: "#fbf3f8"
  night-obi: "#4d2a60"
  night-hair-ground: "#4a2350"
  night-hair-shade: "#70407a"
typography:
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
  back-headline:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.01em"
  quote:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "clamp(1.75rem, 3.1vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.6
  lead:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.75
  length-copy:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.2
  bento-headline:
    fontFamily: "Mochiy Pop Megumi, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.01em"
  caption:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.35
  name-reading:
    fontFamily: "Zen Maru Megumi, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    letterSpacing: "0.3em"
  vertical-ja:
    fontFamily: "Shippori Megumi, serif"
    fontSize: "clamp(2.25rem, 7svh, 4.25rem)"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 4.5rem)"
  section: "clamp(4rem, 9vw, 8rem)"
  header: "4.5rem"
  band: "13.5rem"
components:
  button-primary:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.5rem 0.9rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.plum-ink}"
  button-primary-active:
    backgroundColor: "{colors.blossom}"
    textColor: "{colors.plum-ink}"
  button-on-red:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.5rem 0.9rem"
  plate:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.paper}"
    padding: "0.12em 0.4em 0.16em"
  length-choice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.plum-ink}"
    typography: "{typography.title}"
    padding: "1.75rem clamp(1.25rem, 4.5vw, 4.5rem) 2.25rem"
  length-choice-selected:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.paper}"
  site-header:
    textColor: "{colors.plum-ink}"
    height: "4.5rem"
---

# Design System: Katou Megumi

Design system: the project's own, not ReUI. Token source: `src/styles/global.css` (`:root` and `.dark`). Deliberate deviations from the owner's guideline: named hex tokens, Mochiy Pop, Zen Maru and Shippori instead of Geist, plain CSS classes, square corners, no borders. This is an editorial poster, not application UI.

## Overview

**Creative North Star: "The Light-Novel Jacket"**

The page is a Japanese light-novel jacket for Megumi: red front cover, plum paper band (obi), the story inside, red back cover. She is the largest and clearest thing on every screen. Type is heavy, rounded and flat, lettered like anime packaging. Depth comes only from overlap: blossoms over her name, cut-outs over one colour, a band across the picture.

**Key Characteristics:**
- Flat jacket red on the front and back covers, in both themes.
- Mochiy Pop lettering, the face of anime logos; Zen Maru Gothic for reading; Shippori Mincho only for vertical Japanese.
- Square corners, no shadows.
- One flat colour behind each cut-out.
- Scroll turns the pages: each section has its own device, never one repeated reveal.

## Colors

### Primary
- **Jacket Red** (jacket-red): both covers. It is the exact flat ground of the character song cover picture. `cover.webp` has that red removed so the title can stand behind the blossoms, so it must only sit on this red, in both themes.

### Secondary
- **Crimson** (crimson): actions only: buttons, the chosen hair length, selection, scrollbar.
- **Obi Plum** (obi-plum): the band across the cover.

### Tertiary
- **Blossom** (the hair ground) and **Hair Shade**: the hair panel and pictures ground, and the silhouettes of unchosen lengths. On the band at narrow sizes, 藤 and 恵 are blossom; on the red cover the name is white and plum.
- **Hill Sky**: the hill's ground while its pictures load.

### Neutral
- **Plum Ink**: text, plates, the quote section, the bento heading. **Paper**: page ground, and text on colour.

**The Jacket Stays Red Rule.** Dark theme changes paper, ink, band and hair tokens. The covers stay jacket red.

## Typography

**Display Font:** Mochiy Pop Megumi (with sans-serif)
**Body Font:** Zen Maru Megumi (with sans-serif)
**Vertical Japanese:** Shippori Megumi (with serif)

All are OFL subsets in `src/assets/fonts`: Mochiy Pop One (with 見つけて), Zen Maru Gothic Medium and Bold, and Shippori Mincho B1. Each holds Latin plus only the Japanese characters in use. New Japanese text needs a new subset made with pyftsubset. The 加藤恵 title is outlines from Mochiy Pop One, one path per separate stroke, in `name-strokes.ts`.

Headings are Mochiy Pop at its only weight, 400. Its line metrics are overridden so stacked plates do not cover descenders. Body is Zen Maru 500 at 1.6; buttons, nav and fact labels are 700. The title's reading is in SVG units. Shippori is used only for the vertical lines 運命の人は、同じクラスだった。 and またね。

**The Japanese Is Artwork Rule.** Japanese set as artwork is marked `lang="ja"`, hidden from assistive technology, and its meaning is given in English.

## Layout

Full-bleed sections with one fluid gutter. The cover fills the first viewport, the band along the bottom. At 75rem or aspect up to 5:4 the header becomes a red bar; at 44rem or up to 5:4 the band stacks under the picture. The hill is a 340vh scroll on a sticky stage. The hair figures stand full height in their own clipped hair-ground panel; from 60rem wide and 40rem tall it pins for 320vh and scroll picks the length. The clip is a 420vh scroll: it fills the stage, then the quote takes the right 40%, or the bottom 40% in portrait. Pictures are a bento grid on the hair ground, inside the gutter: six square-celled columns (two at 44rem), filled by a plum heading tile and eleven pictures sized small, wide, square, large or tall. Tiles always complete the rectangle. The page ends on the back cover, with no footer.

## Elevation & Depth

Flat. No shadows anywhere. Focus is an outline whose colour follows the ground: ink is white in the band, plum in the header.

**The Plate Rule.** Type over a picture sits on solid plum line boxes, never a scrim or gradient.

## Shapes

Square corners everywhere (0px). The only curves are hers, the blossoms' and the lettering's.

## Components

- **Buttons:** crimson with a white label; white on hover, blossom when pressed; plum on the red back cover. Focus is a 3px outline in the ground's ink.
- **Navigation:** bold links underlined on hover; a system, light and dark toggle.
- **Hair lengths:** three buttons under three cut-outs; the chosen one is crimson and its figure moves to the centre.
- **Bento tile:** a picture button, cropped to its cells and focused on her face. It grows 3% inside its frame on hover and opens uncropped in the lightbox, with no visible description.
- **Logo:** `public/logo.svg`, the 恵 from the title in plum on jacket red, its last stroke a white cherry petal. It sits in the header and is the favicon and touch icon.
- **Share image:** `public/og-megumi.jpg`, 1200 by 630: a still of her pouting in episode 6 (wiki file `Saenai_Heroine_no_Sodatekata_-_Ep_6_-_15.png`), with no lettering. The bottom edge is trimmed to fit.
- **Error pages:** `404.astro` and `500.astro` share `error-page.astro`: jacket red, the code in white display type, a cut-out, and the band with one action. On 404 she stands in front of the zero as a plum silhouette, then appears. On 500 she pouts beside the code, which is hidden on narrow and portrait screens. Both are `noindex`.
- **Search page:** `search.astro`, used as a browser homepage. Megumi holds out her glasses on jacket red with a white die-cut edge, between 見つけて in white display type: two vertical columns beside her, one row above her on narrow and portrait screens. The band holds the headline (the English for the lettering) and one field joined to a crimson button. The field is focused on load and ringed in crimson. Typing turns the letters plum one by one. Nothing animates on load. Under the field, past searches sit in one sideways-scrolling row of plum ink tiles that narrows as you type, with an underlined "Clear history" at its end; the row is hidden while there is no history. Offline, a line under them says so and keeps the typed search. It is `noindex`.
- **Facts:** a two-column list on the back cover, bold labels.
- **Motion:** `src/scripts/motion.ts` (GSAP). The cover name is written stroke by stroke and the band wipes on. Petals fall with the scroll on both covers. The hill zooms, then a slit opens on her. Scroll grows her hair. 加藤恵 enlarges until 恵 is a window onto the clip. Bento tiles open like shutters from four sides. The sketch draws itself in. States change in 200 to 250ms. With reduced motion nothing moves, the hill becomes two stills and the clip stays on its poster.

## Do's and Don'ts

### Do:
- **Do** put one flat colour behind each cut-out.
- **Do** keep cover.webp on jacket red, in both themes.
- **Do** use only pictures from the [Saekano Wiki gallery](https://saekano.fandom.com/wiki/Category:Images_of_Megumi_Kato), by file page ID: cover 3306, hill 2372, hill-close and hair-short 2463, hair-ponytail 3490, hair-long and volume-7 2394, collection 3307, message 3199, sketch 3200, fist 3484, classroom 3489, aquarium 2388, profile 3274, glasses 2349, bookshelf 3485, night 3488, controller 3467. The search page's `search` is `glasses` cut out along its ink outline and printed in plum instead of black. The 500 page's `pout` is cut from the same episode 6 still as the share image. The eight from fist to controller come from the wiki's 300px previews. Small sources were upscaled with Real-ESRGAN (realesrgan-x4plus-anime); cut-outs start from BiRefNet mattes, and the hair cut-outs also have their old ground colour removed from the edges. None is licensed for reuse.

### Don't:
- **Don't** cover her face.
- **Don't** redraw or generate her.
- **Don't** use shadows, rounded cards, or small labels above headings.
- **Don't** let Japanese text carry meaning alone; give it in English.
