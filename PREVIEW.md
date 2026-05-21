# Local mock UI preview

Runnable Vite app that renders `AvatarDocsAugmentation` (full page wireframe).

## Steps

```bash
cd avatar-docs-improvement-mock/preview
npm install
npm run dev
```

Open the URL printed in the terminal (default: **http://localhost:5173/**).

> **Not the Creator Hub docs site:** If you land on a path like `/docs/en-us/art/accessories.md`, another app is using port 5173. This mock serves the wireframe at the **root** `/` only. See [DEPLOY.md](DEPLOY.md#local-preview-vs-other-apps-on-port-5173).

## Alternate view

To preview only the curated learning path section, change `preview/src/App.tsx` to import `CuratedLearningPath` from `@mocks/CuratedLearningPath` instead.

## Static wireframe

Text-only layout notes: [mocks/wireframe.md](mocks/wireframe.md)
