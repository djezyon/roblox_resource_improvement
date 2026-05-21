# Avatar Docs Improvement — Mock Package

Mock solutions for improving [Create avatar items](https://create.roblox.com/docs/avatar) with **resource findability** as the core proposal: **curated search** over Roblox-approved videos and official docs (not open web), plus curated YouTube paths, LLM doc audit, novice friction audit, heuristic surfacing, and gap/conflict detection.

**Not for production at Roblox** — artifacts are prototypes for stakeholder reaction.

## Contents

| Path | Purpose |
|------|---------|
| [research/avatar-docs-research.md](research/avatar-docs-research.md) | Current page structure, pain points, external resources |
| [schemas/video-registry.schema.json](schemas/video-registry.schema.json) | Roblox-approved video collection schema |
| [data/video-registry.sample.json](data/video-registry.sample.json) | Sample curated videos with tags, keywords, search facets, deprecation |
| [data/search-index.sample.json](data/search-index.sample.json) | Sample topic bundles for hub search |
| [mocks/CuratedResourceSearch.tsx](mocks/CuratedResourceSearch.tsx) | React mock: hub search bar + grouped results |
| [schemas/doc-audit-findings.schema.json](schemas/doc-audit-findings.schema.json) | LLM + friction audit output schema |
| [audits/sample-avatar-audit.json](audits/sample-avatar-audit.json) | Sample audit for avatar hub + linked docs |
| [mocks/CuratedLearningPath.tsx](mocks/CuratedLearningPath.tsx) | React mock: curated path + video cards |
| [mocks/AvatarDocsAugmentation.tsx](mocks/AvatarDocsAugmentation.tsx) | Full page wireframe augmentation |
| [architecture/pipeline.md](architecture/pipeline.md) | LLM audit, ranker, conflict detector pseudocode |
| [architecture/search.md](architecture/search.md) | Curated search index, heuristic ranker, future embeddings |
| [ROADMAP.md](ROADMAP.md) | Phased implementation MVP → full system |

## Quick preview (local)

```bash
cd avatar-docs-improvement-mock/mocks
# Requires React 18+ in a host app; components are self-contained with inline styles.
```

Import `AvatarDocsAugmentation` (includes search + learning path) or `CuratedResourceSearch` into any React sandbox.

```bash
cd avatar-docs-improvement-mock/preview && npm install && npm run dev
```

Open **http://localhost:5173/** — search bar is at the top of the hub mock.

## Source page

- https://create.roblox.com/docs/avatar
- Researched: 2026-05-21
