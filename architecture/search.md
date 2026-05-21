# Architecture: Curated resource search

**Scope:** Avatar hub pilot (`/docs/avatar`) — unified findability across Roblox-approved videos, official doc links, and editorial topics. **Not** open-web or YouTube sidebar search.

---

## Goals

| Goal | Mechanism |
|------|-----------|
| **Resource findability** | Single search bar over registry + hub-linked docs |
| **Trust** | Approved-only index; deprecated content opt-in |
| **Relevance** | Heuristic ranker (MVP); embeddings later |
| **Freshness** | `lastVerifiedAt`, tool milestones, stale demotion |

---

## Index sources

```mermaid
flowchart LR
  VR[video-registry.json]
  SI[search-index.json]
  DOCS[Doc CMS paths]
  VR --> IDX[(Search index)]
  SI --> IDX
  DOCS --> IDX
  IDX --> API[GET /api/v1/docs/search]
  API --> UI[Hub search bar]
```

| Source | Fields indexed |
|--------|----------------|
| **Video registry** | `title`, `tags`, `keywords`, `searchKeywords`, `description`, `personas`, `difficulty`, `docAnchors`, `docUrls`, `externalDocs` |
| **Doc pages** | `title`, `path`, `tags`, `keywords`, section headings (chunked) |
| **Topic bundles** | Editorial groupings from `search-index.json` — e.g. "Rigid vs layered", "Before you upload" |

Sample artifacts: `data/video-registry.sample.json`, `data/search-index.sample.json`.

---

## Query pipeline (MVP)

```text
function search(query, filters, context):
  tokens = tokenize(query)  // min length 2 for UI
  candidates = index.where(scope == context.docPath)

  hits = []
  for r in candidates:
    if r.status == "archived": continue
    if r.deprecated and not filters.includeDeprecated: continue
    if filters.persona != "all" and persona not in r.personas: continue
    if filters.difficulty != "all" and r.difficulty != filters.difficulty: continue

    text = concat(r.title, r.tags, r.keywords, r.searchKeywords, r.snippet)
    score = heuristicScore(tokens, text, r, context)

    if score > 0 or query empty:  // mock: require match when query set
      hits.push({ resource: r, score, snippet: highlight(tokens, text) })

  grouped = {
    videos: hits.where(type == "video"),
    docs: hits.where(type == "doc"),
    topics: hits.where(type == "topic"),
  }

  return sortEach(grouped, filters.sort)  // relevance | date
```

---

## Heuristic ranker

Primary scoring for MVP (no embeddings). Aligns with `architecture/pipeline.md` ranker; search-specific weights:

```text
function heuristicScore(tokens, text, resource, context):
  // 1. Topic relevancy — token overlap + title boost
  match = 0
  for t in tokens:
    if resource.title.lower contains t: match += 4
    if text contains t: match += 2

  // 2. Recency — prefer recently verified
  ageDays = daysSince(resource.lastVerifiedAt ?? resource.publishedAt)
  recency = exp(-0.01 * ageDays)

  // 3. Milestone grouping — demote if verified before tool change
  milestonePenalty = 0
  if resource.tiedToToolMilestone and toolUpdatedSince(resource.lastVerifiedAt):
    milestonePenalty = -0.5

  // 4. Stale signals
  stalePenalty = 0
  if resource.status in ["deprecated", "superseded"]:
    stalePenalty = -2  // hidden unless includeDeprecated

  // 5. Official boost
  official = resource.officialChannel ? 1.0 : 0.6

  return match + 0.3*recency + milestonePenalty + stalePenalty + 0.2*official
```

**Sort modes:**

- `relevance` — descending `heuristicScore`
- `date` — descending `lastVerifiedAt` (then `publishedAt`)

---

## UI contract (mock)

Component: `CuratedResourceSearch.tsx`

- Prominent search input: placeholder `Search videos, docs, tags, keywords…`
- Filters: persona, difficulty, include deprecated, sort
- Results grouped: **Videos** | **Docs** | **Topics**
- Cards: type badge, dates, tags, snippet, deprecated warning
- Empty state + "approved only" hint

---

## Future: embeddings + LLM audit

| Phase | Enhancement |
|-------|-------------|
| **2** | Section embeddings; semantic match when token overlap weak |
| **3** | LLM audit ties search gaps to `missing_topic` findings — "users search X but no approved hit" |
| **4** | Query log → editorial queue; auto-suggest new `searchKeywords` |
| **5** | Personalization: default persona from creator history |

```text
function searchV2(query, context):
  lexical = heuristicScore(...)
  semantic = cosine(embed(query), embed(resource.summary))
  return 0.6*lexical + 0.4*semantic + milestonePenalty + stalePenalty
```

Audit integration: nightly job compares top failed queries (zero results) against `doc-audit-findings` scope; surfaces F-type friction for findability.

---

## Operational metrics

| Metric | Target |
|--------|--------|
| Hub search coverage | 100% registry videos + core doc paths indexed |
| Zero-result rate (top 20 queries) | < 15% after Phase 1 editorial pass |
| Median verified age of top-3 hits | < 120 days |
| Deprecated shown without opt-in | 0 |

---

## Security

- Index built only from allowlisted channels and `create.roblox.com` doc paths
- No iframing or redirect to arbitrary URLs from search results
- `externalDocs` entries require editorial `lastVerifiedAt`
