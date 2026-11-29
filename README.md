# Kiln by Porto Labs

The Kiln website uses Gatsby. The homepage is a software-first teaser with a Formspree interest form and a link to book a call. The existing privacy, about and hardware routes remain available directly.

## Development

```sh
npm ci --legacy-peer-deps
npm run develop
```

## Validation

```sh
npm run build
node --test src/lib/*.test.mjs
git diff --check
```

The signup tests use controlled responses and send no real lead. They cover success, duplicate prevention, rejected responses, network failures, timeout and cleanup. The signup endpoint and Calendar destination are preserved from the previous production page. Provider-side delivery has not been verified with a real submission.

## Release

Production is built from `main`. Source provenance and content boundaries are in `docs/CONTENT-SOURCES.md`.

## Structure

- `src/content/*.json`: trusted, versioned editorial markup for Home, About, Hardware, three product pages and Privacy.
- `src/components/MonumentPage.jsx`: Gatsby wrapper and effect lifecycle.
- `src/lib/monument.mjs`: native carousel, keyboard tabs, dialogs and menu.
- `src/lib/monument-arrival.mjs`: silent, scroll-linked One opening, with reduced-motion and teardown support.
- `src/lib/enquiry-form.mjs`: Formspree registration/contact, explicit marketing consent, duplicate prevention and retry states.
- `src/styles/monument.css`, `product-pages.css`: current design; `booking.css` is scoped to the Calendar shell.
- `static/assets/`: current artwork and webfonts. Older components and assets remain in the repository but are not routed by the current pages.

Current release and integration validation: [release notes](docs/RELEASE-2026-11-14.md). Older motion/performance documents describe the superseded grille-animation implementation.
