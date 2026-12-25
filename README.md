# ICC Selected Work

A bilingual, logo-first portfolio by **ICC — IO Code Company**, showcasing selected projects by industry.

## Run locally

```sh
npm ci
npm run dev
npm run build
```

## Features

- One client logo per slide (including seamless single-logo loops); smooth staggered right-to-left carousel (3.0s hold / 0.8s slide).
- Compact responsive collection cards with original brand artwork, no mockups.
- English/Arabic with RTL layout and language retained in shared URLs.
- Direct collection links (for example, `/?collection=retail-commerce&lang=ar`).
- Share/copy collection URL with a selectable-link fallback.
- Compact footer motion control with stored preference, system reduced-motion support, hover/focus pause, staggered carousel timing and off-screen/hidden-tab suspension.
- Open Graph / Twitter metadata and branded sharing image.

## Maintain the portfolio

- `src/data/projects.ts`: categories, project names, links and logo assets.
- `src/data/translations.ts`: English and Arabic interface text and translations.
- `src/components/`: independent interface components.
- `src/hooks/`: URL state and motion preferences.

Update the absolute social preview URL in `index.html` if the production hostname changes.

[Live portfolio](https://icc-selected-work.vercel.app/) · [ICC](https://www.icc-collab.com/) · [WhatsApp](https://wa.me/201034250425)

## Signature motion & contact

- Masked headline entrance, staggered card reveal, and synchronized logo light sweeps.
- Event-driven pointer grid, magnetic CTAs, touch ripple, and card-to-collection transitions.
- Optional bilingual project-type selection and service-specific WhatsApp draft messages.
- Mobile contact dock; industry-specific WhatsApp links in collections.
- No added runtime dependencies. Respects hover, offscreen state, document visibility, and reduced-motion preferences.

Run `npm ci`, then `npm run dev` for local development. Run `npm run build` to validate the production bundle.
