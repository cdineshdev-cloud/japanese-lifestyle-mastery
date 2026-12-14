# Japanese Lifestyle Mastery

A local-first study app for Japanese habits, learning techniques and daily practices. Read in English, Tamil or Tanglish, follow guided programs, track habits, and reflect in a private journal.

## Stack and tools

| Area | What this project uses |
| --- | --- |
| Frontend | React 18, TypeScript 5, Vite 5, Tailwind CSS 3, PostCSS/Autoprefixer and Lucide icons. Recharts powers the progress dashboard. |
| Offline | A web app manifest and custom service worker. After a successful visit, the app shell and built assets can load offline. Installation depends on browser and device support. |
| Local data | IndexedDB with localStorage fallback, and JSON import/export. Progress and journal entries stay in the current browser. No app account or cloud sync. |
| Tamil audio | Browser Web Speech synthesis reads the Quick/Deep scripts. Voice quality, Tamil availability and offline playback depend on the device. Transcripts remain available; there are no bundled MP3s. |
| Hosting and verification | [Vercel](https://japanese-lifestyle-mastery.vercel.app) deploys from GitHub. Offline regression checks use Node’s test runner; keyboard navigation and offline reload were also tested in Chromium. |

## Run locally

```sh
npm install
npm run dev
```

## Build and test

```sh
node --test checks/offline.test.mjs
npm run build
npm run preview
```

The build checks TypeScript and writes the production site to `dist/`. Use the production preview to test the service worker.
