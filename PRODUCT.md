# Product

<!-- impeccable:product-schema 1 -->

Inferred from the repository and the redesign request on 2026-12-23. No interview took place, so correct anything that is wrong.

## Platform

web

## Users

Haikel, who made the page for his favourite character, and the people he shares it with: anime fans who know Katou Megumi, and friends who do not.

## Product Purpose

A one-page fan tribute to Katou Megumi from *Saenai Heroine no Sodatekata* (Saekano). It works when a visitor leaves understanding why a heroine who never stands out is the one you remember.

## Positioning

The page argues one idea about one character: she is easy to overlook, then impossible to forget.

## Capabilities and Constraints

- Static Astro site at https://megumi.ekel.dev, served by nginx from a Docker image.
- One page: cover with four facts, the hill (scroll-driven), her hair (three lengths, chosen by scroll or click), a clip with a quote, a bento grid of pictures, a closing poster, and an image lightbox. Plus a 404 and a 500 page.
- `/search`: a Google search page made to be Haikel's Firefox homepage. It sends the query straight to Google and must open without a connection. The last 50 searches are kept in that browser's local storage under `search-history`, never sent anywhere by the site, and can be cleared on the page. Browser autocomplete is off for the field, so clearing leaves no second copy in the browser's form history.
- Installable web app that opens at `/search/`. The build writes `sw.js`, which saves the search page's files on the first visit to any page. Other pages open offline once they have been visited with the worker running.
- System, light, and dark themes.
- Copy is in English. Japanese appears as artwork and always has an English equivalent beside it.

## Brand Commitments

- The design must feel like professional anime graphic design (requested).
- The page is only about her: no owner name, site name, "wife" wording or footer.

## Evidence on Hand

- `public/assets/megumi/`: pictures from the [Saekano Wiki gallery](https://saekano.fandom.com/wiki/Category:Images_of_Megumi_Kato), chosen by the owner as the only picture source.
- `public/assets/katou-megumi.gif` and `public/assets/art/eyecatch.*`: the owner's clip. It stays.
- Copyright: no picture has a licence for reuse. The wiki marks files 2372, 3200, 3306 and 3307 as fair use and records no licence for 2394, 2463 and 3490. File 3199 was not checked.
- Birthday, school and voice actor come from the [official anime site](https://www.saenai.tv/character).
- Story facts and the quote come from the wiki's Megumi Kato page. The quote there has no episode or volume reference, and the page shortens it.

## Product Principles

1. Megumi is the largest and clearest thing on every screen.
2. Show the idea of being overlooked, then noticed. Do not only state it.
3. Use pictures from the wiki gallery. Do not redraw her.
4. It is an unofficial fan page. Since the footer was removed at the owner's request, only the search description says "fan page", and no credit to the rights holders is shown.
