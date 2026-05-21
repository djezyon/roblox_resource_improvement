# Deploy: Avatar docs improvement mock (GitHub + Vercel)

Share the interactive **AvatarDocsAugmentation** preview with stakeholders. This package is a **monorepo-style mock**: push the whole `avatar-docs-improvement-mock` folder to GitHub, but point Vercel’s **Root Directory** at `preview` so the Vite app builds correctly while still resolving `../mocks` via the Vite alias.

---

## Local preview vs other apps on port 5173

| URL | What it is |
|-----|------------|
| **http://localhost:5173/** | **This mock** — Vite app in `preview/` rendering `AvatarDocsAugmentation` at `/` |
| `http://localhost:5173/docs/en-us/art/accessories.md` | **Not this mock** — typical path for the **Roblox Creator Hub docs site** (or another docs dev server) if that project is running on the same port |

If you see `accessories.md` in the browser, you are likely on the **official docs preview**, not the avatar hub wireframe. Stop the other dev server or use a different port (`npm run dev -- --port 5174`).

See also [PREVIEW.md](PREVIEW.md) for local dev steps.

---

## What to push to GitHub

**Recommended:** push the **entire** `avatar-docs-improvement-mock` directory (research, schemas, mocks, audits, and `preview/`).

| Include | Why |
|---------|-----|
| `preview/` | Vite app + `vercel.json` |
| `mocks/` | React components imported as `@mocks/*` |
| `research/`, `schemas/`, `data/`, `audits/`, `ROADMAP.md`, etc. | Context for reviewers; no impact on Vercel build if root is `preview` |

**Do not commit:** `node_modules/`, `dist/` (covered by [.gitignore](.gitignore)).

**Alternative (not recommended):** push only `preview/` — build will **fail** unless you copy `mocks/` into `preview/` because `vite.config.ts` aliases `@mocks` to `../mocks`.

---

## 1. Initialize git (one-time)

From the package root:

```bash
cd avatar-docs-improvement-mock
git init
git add .
git commit -m "Avatar docs improvement mock — preview + research artifacts"
```

---

## 2. Create GitHub repository

**Option A — GitHub CLI** (after `gh auth login`):

```bash
gh repo create avatar-docs-improvement-mock --private --source=. --remote=origin
git push -u origin main
```

**Option B — Manual:** create an empty repo on GitHub, then:

```bash
git remote add origin git@github.com:YOUR_ORG/avatar-docs-improvement-mock.git
git branch -M main
git push -u origin main
```

> **Agent note:** Do not push without your credentials. These commands are for you to run locally.

---

## 3. Verify build locally (optional)

```bash
cd preview
npm install
npm run build
```

Output: `preview/dist/`. Smoke-test: `npm run preview` and open the printed URL (root `/` shows the wireframe).

---

## 4. Deploy on Vercel

1. [vercel.com](https://vercel.com) → **Add New Project** → import the GitHub repo.
2. **Framework Preset:** Vite  
3. **Root Directory:** `preview` (edit from repo root — required for `@mocks` parent import)  
4. **Build Command:** `npm run build` (default; also in [preview/vercel.json](preview/vercel.json))  
5. **Output Directory:** `dist`  
6. **Install Command:** `npm install`  
7. Deploy.

### Environment variables

None required for this static mock. No API keys in the preview app.

### After deploy

- Production URL: `https://<project>.vercel.app/` — share this for stakeholder review.  
- Update the placeholder in [NOTION-DECK.md](NOTION-DECK.md) (or your Notion deck) with the live URL.  
- **Preview deployments:** every PR branch gets a unique Vercel preview URL automatically.

---

## 5. Updating the demo

```bash
git add -A && git commit -m "Update mock preview"
git push
```

Vercel rebuilds on push to the connected branch.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build can’t resolve `@mocks/...` | Ensure repo contains `mocks/` at package root and Vercel **Root Directory** is `preview`, not `.` |
| Wrong page on localhost:5173 | See [Local preview vs other apps](#local-preview-vs-other-apps-on-port-5173) |
| 404 on refresh in production | `preview/vercel.json` SPA rewrite to `/index.html` should handle this |

---

## First three commands to run (quick start)

```bash
cd avatar-docs-improvement-mock/preview && npm install && npm run build
cd .. && git init && git add . && git commit -m "Avatar docs improvement mock"
gh repo create avatar-docs-improvement-mock --private --source=. --remote=origin && git push -u origin main
```

(Replace the `gh repo create` line with manual remote setup if you do not use GitHub CLI.)
