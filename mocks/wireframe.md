# Wireframe: `/docs/avatar` augmentation (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────┐
│ [Learn]  Create avatar items                    [Search] [Sign in]      │
├─────────────────────────────────────────────────────────────────────────┤
│  HERO                                                                    │
│  Every Roblox user is represented by an avatar…                          │
│  [▶ Overview — approved]  [Visit Marketplace]                            │
├─────────────────────────────────────────────────────────────────────────┤
│  SEARCH CURATED RESOURCES (NEW — resource findability)                   │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ ⌕  Search videos, docs, tags, keywords…                          │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│  [Persona ▼] [Difficulty ▼] [Sort ▼] [ ] Include deprecated            │
│  Approved registry only — not open web                                   │
│  ── Results (query ≥ 2 chars) ──                                         │
│  VIDEOS (n)  │ title · Video badge · Pub'd · Verified · tags · snippet  │
│  DOCS (n)    │ title · Doc badge · path · dates · snippet               │
│  TOPICS (n)  │ UGC fundamentals · Rigid vs layered · Before upload…     │
│  (empty) No approved matches — try cage, ugc, marketplace              │
├─────────────────────────────────────────────────────────────────────────┤
│  CHOOSE YOUR PATH (NEW)                                                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                     │
│  │ 2D classic   │ │ 3D rigid     │ │ 3D layered   │                     │
│  │ ~30 min      │ │ ~2–4 hrs     │ │ ~8+ hrs      │                     │
│  │ image editor │ │ Blender+Studio│ │ + cages      │                     │
│  │              │ │ attaches point│ │ wraps body   │                     │
│  └──────────────┘ └──────────────┘ └──────────────┘                     │
├─────────────────────────────────────────────────────────────────────────┤
│  CURATED LEARNING PATH (NEW — replaces raw "What's new" ordering)        │
│  [New to UGC] [2D] [3D modeler] [All approved]                           │
│  1. Overview → 2. UGC series → 3. Modeling → 4. Publish checklist        │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                            │
│  │ thumb  │ │ thumb  │ │ thumb  │ │ DEPREC │                            │
│  │ tags   │ │ tags   │ │ tags   │ │ badge  │                            │
│  │ Pub'd  │ │ Pub'd  │ │ Pub'd  │ │ Superseded by…                     │
│  └────────┘ └────────┘ └────────┘ └────────┘                            │
├─────────────────────────────────────────────────────────────────────────┤
│  BEFORE YOU UPLOAD (NEW)                                                 │
│  1. Marketplace policy → 2. Specs → 3. Publish → 4. If rejected          │
├─────────────────────────────────────────────────────────────────────────┤
│  TOOL MILESTONES (NEW)                                                   │
│  2023 ─ Accessory Fitting Tool ──── affects [rigid tutorial, AFT doc]   │
│  2024 ─ Layered / cages ─────────── affects [layered-clothing, hub]     │
│       └─ [Stale?] videos verified before milestone                      │
├─────────────────────────────────────────────────────────────────────────┤
│  (existing) All the tools you need — Blender, Studio, Creator Hub…       │
│  (existing) Dive deeper — fees, policy, homestore, in-experience         │
├─────────────────────────────────────────────────────────────────────────┤
│  [internal] LLM audit panel — 5 high findings (editorial only)           │
└─────────────────────────────────────────────────────────────────────────┘
```

React implementation: `AvatarDocsAugmentation.tsx` + `CuratedResourceSearch.tsx` + `CuratedLearningPath.tsx`.
