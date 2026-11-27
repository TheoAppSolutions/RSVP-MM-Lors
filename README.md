# Lemuel & Lorie wedding invitation

A Next.js App Router project containing the existing invitation and its downloaded assets.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

The invitation is composed from TypeScript sections in `components/invitation/`, assembled by `Invitation.tsx` and rendered by `app/page.tsx`. Styles live in `app/legacy.css` and `public/assets/site.css`; images, fonts, and background media are in `public/assets/`.

`components/legacy-runtime.tsx` still loads the original site-builder scripts for interactive widgets, and those scripts and some shared styles require an internet connection. The RSVP form remains disabled: responses are not sent or saved. The exported styling and widgets can be progressively replaced with native components.
