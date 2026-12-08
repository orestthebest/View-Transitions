# Farflung: a View Transitions demo

A small travel website (eight destinations) built to show the **View Transitions API** in a real SvelteKit app.
School topic project for WAE (Web- und App-Entwicklung), class 5B, by Orest Bashi.

**Live demo:** https://farflung-topaz.vercel.app

## What it shows

| Effect | Technique | Where in the code |
| --- | --- | --- |
| Page to page cross-fade | `document.startViewTransition` inside SvelteKit's `onNavigate` | `src/routes/+layout.svelte` |
| Card photo grows into the destination page | Same `view-transition-name` (`photo-<id>`, `name-<id>`) on both pages | `Card.svelte`, `[id]/+page.svelte`, `Photo.svelte` |
| Cards move when you filter, sort or switch to list | `view-transition-name: match-element` and `view-transition-class: card`, keyed `{#each}` | `Card.svelte`, `src/routes/+page.svelte` |
| Slide left or right between destinations | Transition types (`next` / `prev`) with `:active-view-transition-type()`, data attribute fallback | `src/lib/transition.svelte.js`, `layout.css` |
| Tabs that slide | Only the panel has a name; types `tab-next` / `tab-prev` | `src/routes/[id]/+page.svelte` |
| Photo flies into "My trip" | Temporary name `fly` moved from the photo to the trip bar | `[id]/+page.svelte`, `TripBar.svelte` |
| Gallery lightbox | Temporary name `lb-photo`, `img.decode()` before the new snapshot | `src/lib/components/Lightbox.svelte` |
| Two separate HTML pages | Cross-document transitions: `@view-transition { navigation: auto; }`, no JavaScript | `static/mpa/` |

The **How it works** page on the site explains each effect with its code.
**Presenter tools** (bottom right) turn on slow motion and show every `view-transition-name` on the page.

## Run it locally

```sh
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` and `npm run preview` test the production build.

## Project structure

```
src/
  lib/
    destinations.js         data for the 8 destinations
    state.svelte.js         filter / sort / view and the saved trip ($state)
    transition.svelte.js    transition() helper: types + fallback
    components/             Card, Photo, TripBar, Lightbox, PresenterTools
  routes/
    +layout.svelte          header, page transitions (onNavigate), trip bar
    layout.css              colours, base styles and all ::view-transition rules
    +page.svelte            home: filter, sort, grid / list
    [id]/                   destination page (tabs, gallery, save, previous / next)
    trip/                   My trip
    how-it-works/           explanation with code
static/
  img/                      24 photos (main photo + 2 gallery photos per destination)
  mpa/                      the two-page cross-document demo
```

## Browser support and fallbacks

- Same-page view transitions: Chrome and Edge 111+, Safari 18+, Firefox 144+.
- Transition types: Chrome and Edge 125+, Safari 18.2+. Other browsers get a `data-vt-type` attribute on `<html>`, so the slides still work.
- Transitions between two HTML pages: Chrome and Edge 126+, Safari 18.2+. Other browsers load the page normally.
- Without the API the site works the same, just without animation.
- With "reduce motion" turned on in the operating system, all animations are switched off.

## Built with

SvelteKit 3, Svelte 5 (runes), plain CSS. No animation libraries.

## Credits

Photos were collected for this non-commercial school project. Bora Bora photo: Grégoire Le Bacon/TNH.
Travel details are a general guide only.
