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
- Motion uses no extra animation dependencies. Respects hover, offscreen state, document visibility, and reduced-motion preferences.

Run `npm ci`, then `npm run dev` for local development. Run `npm run build` to validate the production bundle.

## Private analytics

The Vercel Web Analytics SDK is integrated for production at `https://icc-selected-work.vercel.app/` only. The project owner must enable Web Analytics in the Vercel project settings and deploy the new commit. The home screen and real collection screens are counted as separate page views; development and preview builds do not send data. Query strings and fragments are excluded.

The current Hobby plan supports basic page/visitor/device analytics, but not custom events. No plan change is needed for that basic analytics. For detailed interaction analytics, create a separate GA4 Web data stream for this portfolio, set `VITE_GA4_MEASUREMENT_ID` to its `G-...` ID in the production environment, and redeploy. There is no example/placeholder property configured in the source. Disable automatic enhanced-measurement events that would duplicate manual page views or outbound clicks when configuring the stream. Detailed events are opt-in and the bilingual privacy preferences control is shown only when a valid GA4 ID is configured.

- `collection_open`, `project_open`, `project_type_select`
- `whatsapp_click`, `phone_click`, `start_project_click`, `collection_share`

Events carry internal category, project and service identifiers, language, and placement where applicable. Message contents, phone numbers and arbitrary query strings are not sent by the custom event implementation. A WhatsApp click is not proof the message was sent. Reports are viewed in the authorized provider dashboards, not in the public portfolio.
