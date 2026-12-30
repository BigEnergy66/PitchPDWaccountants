# PDW Accountants

The single-page React and TypeScript site runs on Vite. It was built with Node.js 24 and npm 11.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL that Vite prints in your terminal.

## Build and preview

```sh
npm run build
npm run preview
```

The build checks TypeScript and produces a static site in `dist/`.

## GitHub Pages

The [live site](https://bigenergy66.github.io/PitchPDWaccountants/) updates automatically when changes land on `main`. The [deployment workflow](.github/workflows/pages.yml) builds with the Pages base path and publishes only `dist/`. You can also run it manually from the Actions tab.

## Update the site

- Edit phone numbers, email, address, service descriptions and FAQs in `src/content.ts`. Confirm the office details from the older flyer and the WhatsApp number before publishing.
- Edit the page structure and copy in `src/main.tsx`. The wordmark and WhatsApp icon are in `src/Brand.tsx`.
- The consultation dialog in `src/Enquiry.tsx` prepares a message. Visitors send it in WhatsApp or their email app. The website stores no enquiries and reserves no calendar slots.
- The illustrative photographs in `public/assets/` are AI-generated. Fonts and other third-party notices are listed in [public/licenses.txt](public/licenses.txt).
