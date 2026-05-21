# Avatar Docs Hub — Proposed Improvements (Stakeholder Deck)

**Status:** Stakeholder review draft  
**Source page:** https://create.roblox.com/docs/avatar  
**Mock package:** `avatar-docs-improvement-mock`  
**Researched:** 2026-05-21

---

## Slide 1 — Problem / today

**Create avatar items** (`/docs/avatar`) is the main hub for UGC creators, but the experience optimizes for breadth, not guided learning.

| Pain | Evidence |
|------|----------|
| **No unified findability** | Videos (YouTube), docs (Creator Hub), and topics (playlists) are disconnected — no curated search across approved external resources |
| **Random YouTube discovery** | Hero + “See all videos” dump users into an unfiltered playlist; sidebar recommendations are outside Roblox control |
| **No curation** | “What’s new?” spotlights advanced topics (e.g. shoes, cage conversion) before foundational rigid-accessory content |
| **Stale / untrusted learning** | Video cards lack publish date, verification, Studio version, or deprecation when tools change |
| **Friction on hub** | Three equal entry cards (2D / rigid / layered) with no “start here” or persona path |
| **Reference-heavy child docs** | e.g. `/docs/en-us/art/accessories.md` — strong lookup, weak onboarding |

**Novice journey (sample audit):** User lands on hub → picks layered clothing by mistake → watches “Make your own shoes” → abandons → searches YouTube for “Roblox hat tutorial” and leaves official docs.

---

## Slide 2 — Proposed changes

| Capability | What we ship |
|------------|--------------|
| **Curated hub search** | Prominent search bar: videos, official docs, topic bundles — **Roblox-approved only**, not open web |
| **Curated video registry** | Roblox-approved JSON/CMS: tags, keywords, `searchKeywords`, `docUrls`, difficulty, `lastVerifiedAt`, deprecation badges |
| **Persona learning paths** | First-time UGC, 2D classic, 3D rigid, 3D layered — ordered steps with estimated time/tools |
| **Metadata on cards** | Published date, tags, official vs community, “Verified for Studio YYYY-MM” |
| **Upload checklist** | “Before you upload” accordion: policy → specs → publish guide |
| **Milestone stale signals** | Tool timeline (AFT, cage system) demotes content verified before milestone date |
| **Split “What’s new”** | **Recommended path** (sequenced) vs **Latest releases** (changelog with dates) |

Delivered first on **avatar hub only** (pilot scope through Phase 3).

---

## Slide 3 — Why (maps to 6 feedback themes)

| # | Theme | Today | Mock / system direction |
|---|--------|-------|-------------------------|
| 0 | **Resource findability** | Scattered links + playlist | **Hub search** over registry + docs + topics |
| 1 | **Curated YouTube** | Playlist + hero video | Persona-based “Recommended for you” + searchable registry |
| 2 | **Approved collection** | Ad hoc cards | `video-registry` with tags, dates, deprecation |
| 3 | **LLM doc audit** | Manual editorial | Friction auditor + revision proposals (human review) |
| 4 | **Novice / “dumb user” audit** | Implicit in copy | Journey simulators (hat seller, 2D artist) |
| 5 | **Heuristic surfacing** | Static sections | Rank by topic, recency, official boost, milestones |
| 6 | **Gap / conflict detection** | None visible | Link graph, canonical paths, contradiction rules |

---

## Slide 4 — Benefits

- **Resource findability** — one search over approved videos, docs, and topics; grouped results with dates and deprecation warnings
- **Faster onboarding** — decision tree + ordered path reduces wrong-track dropoff (layered vs rigid)
- **Trusted resources** — curated search replaces open YouTube/Google for learning on the hub
- **Less stale content** — verification dates + milestone demotion
- **Editorial workflow** — quarterly review, `lastVerifiedAt`, audit queue
- **Auditability** — structured findings (friction, conflict, stale, missing topic) with confidence scores

**Sample audit scale (mock):** 9 friction findings, 2 conflicts, 3 stale sections, 4 missing topics on avatar hub + accessories subtree.

---

## Slide 5 — Mock / demo

| Channel | URL / path |
|---------|------------|
| **Local preview** | `cd avatar-docs-improvement-mock/preview && npm install && npm run dev` → **http://localhost:5173/** (root `/` = `AvatarDocsAugmentation`) |
| **Not this mock** | `http://localhost:5173/docs/en-us/art/accessories.md` = Creator Hub docs dev server, not the wireframe |
| **Vercel (after deploy)** | `https://YOUR_PROJECT.vercel.app/` — replace after first deploy; see [DEPLOY.md](DEPLOY.md) |

Artifacts: React mocks, `data/video-registry.sample.json`, `audits/sample-avatar-audit.json`, pipeline architecture in `architecture/pipeline.md`.

---

## Slide 6 — Future roadmap

| Phase | Duration | Focus |
|-------|----------|--------|
| **0 — Mock & alignment** (now) | 1–2 wk | UX + data model sign-off |
| **1 — MVP** | 4–6 wk | Registry + **hub search bar** + search index + CuratedLearningPath + video metadata UI |
| **2 — Heuristics + milestones** | 6–8 wk | Embeddings, ranker, tool timeline, stale badges |
| **3 — LLM doc audit** | 8–10 wk | Crawler, friction auditor, novice journeys, editorial dashboard |
| **4 — Gap & conflict at scale** | 6–8 wk | Link graph, contradiction rules, CI link checks |
| **5 — Full system** | Ongoing | Personalization, A/B hub, auto-deprecation, expand beyond avatar |

---

## Slide 7 — Quick wins (do first)

1. **Hub search MVP** — search bar over registry + 6 core doc paths (2–3 wk with CMS)
2. **Ordered “Start here” path** on `/docs/avatar` — editorial reorder (1–2 days)
3. **Video cards with published + verified dates** — registry fields (≈1 week with CMS)
4. **Rigid vs layered decision blurb** on hub cards — copy-only
5. **Canonical URL fix** for layered clothing paths — link audit (2–3 days eng)
6. **“Before you upload” checklist** module — link policy/spec/publish (3–5 days)

---

## Slide 8 — Ask / next steps

- [ ] **Stakeholder review** of hub UX (curated path vs what’s new split)
- [ ] **Name editorial owner** for video registry + quarterly `lastVerifiedAt`
- [ ] **Pilot on avatar hub only** — defer art/marketplace-wide rollout until Phase 4+
- [ ] **Approve Phase 1 MVP** scope (registry + **hub search** + learning path, no full LLM pipeline yet)
- [ ] **Deploy mock** to Vercel for async review — [DEPLOY.md](DEPLOY.md)

**Exit criteria (Phase 0):** Product/docs agree on hub changes and registry fields.

---

**Notion page (created via MCP):** https://www.notion.so/367a9ad60ee981f69658d6988837953f

*Fallback: paste this file into Notion if the link is unavailable.*
