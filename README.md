# YNG Worldwide

A Next.js site for YNG and its three member profiles.

## Routes

- `/` — Y’s member selection
- `/ykiel` — YKIEL profile
- `/yjhn` — YJHN profile
- `/ysam` — YSAM profile

## Run locally

```bash
npm install
npm run dev
```

## Member assets

Profile images and the shared lanyard band are stored in `public/assets`.

- `profile.png`, `PP.png`, and `PP2.png` are the current front images.
- `bandd.png` is the shared lanyard strap texture.
- `ykiel-back.png`, `yjhn-back.png`, and `ysam-back.png` are optional reverse-side images.

Add each member's gallery files under `public/assets` and list them in that member's `media` array in `src/app/[slug]/page.tsx`.

## Build

```bash
npm run build
```
