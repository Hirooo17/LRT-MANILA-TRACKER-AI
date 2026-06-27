# Manila Rail Live

A responsive location-first rail reporting web app built with Vite, React, TypeScript, and Tailwind CSS.

## Run Locally

Prerequisite: Node.js

```bash
npm install
npm run dev
```

The development server is configured in `package.json` and defaults to port `3000`.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Current App Shape

- Desktop web shell with sidebar navigation and top search/header
- Mobile fallback navigation for smaller screens
- Dashboard, location map, reports queue, and voluntary report screens
- Browser geolocation request on app load
- Crowdsourced reporting prototype with a 10 matching report consensus gate
- No bundled live train, station, arrival, announcement, or seed report data

## Crowdsourcing Notes

The current implementation models voluntary anonymous reports in the browser so the product flow is visible. For production, the same consensus rule should be enforced on a backend API with duplicate-device controls, rate limits, time windows, abuse review, and audit logs. The frontend should only display backend-verified reports as live status.
