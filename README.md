# Alma Hills by Mars Global

A trilingual concept for a residential complex in Almaty, built with React, TypeScript and Vite. All 24 apartments, the project location, prices, dates and buying terms are examples.

[Қазақша](https://thevikerness.github.io/mars-global/?lang=kk) · [Русский](https://thevikerness.github.io/mars-global/?lang=ru) · [English](https://thevikerness.github.io/mars-global/?lang=en)

The KZ / RU / EN menu switches languages without clearing filters or favorites. The site uses the language in a shared link first, then your last selection, then your browser preferences. English is the fallback. The Kazakh display code is KZ, and the language code in links and HTML is `kk`.

## Local development

Use Node.js 24 and pnpm. From the project folder run

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. For example, `http://localhost:5173/?unit=B502&lang=ru` opens a specific apartment in Russian on the default port. Copied apartment links include the selected language. Use the published site to share them with others.

- `pnpm test` runs the inventory, filtering and localization tests.
- `pnpm build` type-checks the app and builds static files in `dist/`.
- `pnpm preview` serves that build locally.

## Publishing

Push changes to `main` to run the tests and deploy the built `dist/` directory to GitHub Pages. The workflow also supports manual runs from the Actions tab. The site uses relative paths for images, plans and bundles so all assets work under `/mars-global/`.

## Replacing the demo content

- Edit `src/inventory.ts` for listings and default order. Prices use millions of tenge. The first character of a sample ID gives the building and the second gives the floor. Update that mapping if real IDs use another format.
- Replace `public/plans/1.svg` through `4.svg` with approved plans. The example uses one illustration per room count. For unique plans, store a plan path on each apartment and update `Plan` in `src/Catalog.tsx`.
- Edit `src/i18n.tsx`, `src/projectCopy.ts` and `src/catalogCopy.ts` for text in all three languages. Number formats and room and apartment counts live in `src/localization.ts`. Check the building, floor, bathroom and handover details in the catalog as well.
- Photos are local WebP concept renders in `public/images/`. The portrait exterior is used on small screens. See [image prompts](docs/photography.md). The diagram in `public/district.svg` is schematic. The external map link opens the district only.

## Before taking inquiries

The form in `src/Project.tsx` validates a name and phone number on the device. It sends no request and stores no contact data. Connect it to the sales team's endpoint with the apartment ID, add appropriate privacy information, and show a real confirmation only after a successful response. No booking or payment processing is included.
