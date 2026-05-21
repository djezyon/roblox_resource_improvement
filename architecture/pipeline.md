# Architecture: Doc intelligence pipeline (mock)

End-to-end system for curated resources, LLM audits, heuristic ranking, and conflict detection on creator docs (avatar hub as pilot).

---

## System context

```mermaid
flowchart TB
  subgraph sources [Sources]
    DOCS[Doc CMS / Git]
    YT[YouTube API + editorial registry]
    CHANGELOG[Studio / tool changelogs]
  end

  subgraph ingest [Ingest]
    CRAWL[Doc crawler + chunker]
    EMB[Embedding index]
    GRAPH[Doc link graph]
  end

  subgraph intelligence [Intelligence]
    LLM_AUDIT[LLM friction auditor]
    NOVICE[Novice journey simulator]
    CONFLICT[Conflict + gap detector]
    RANK[Heuristic ranker]
  end

  subgraph outputs [Outputs]
    REGISTRY[(video-registry.json)]
    AUDIT[(doc-audit-findings.json)]
    UI[Docs UI: CuratedLearningPath]
  end

  DOCS --> CRAWL --> EMB
  DOCS --> GRAPH
  YT --> REGISTRY
  CHANGELOG --> GRAPH
  CRAWL --> LLM_AUDIT
  CRAWL --> NOVICE
  GRAPH --> CONFLICT
  EMB --> RANK
  REGISTRY --> RANK
  LLM_AUDIT --> AUDIT
  NOVICE --> AUDIT
  CONFLICT --> AUDIT
  RANK --> UI
  AUDIT --> UI
```

---

## 1. Video registry (approved collection)

**Ownership:** Editorial + automated verification.

```text
onVideoSubmit(candidate):
  require officialChannel OR partnerAllowlist
  fetch youtube.metadata(publishedAt, duration, captions)
  tags = LLM.suggestTags(transcript, docAnchors)
  keywords = expand(tags) + manualOverrides
  status = "active"

onToolMilestone(tool, date):
  for v in registry where v.toolMilestones mentions tool:
    if v.lastVerifiedAt < date:
      flag v for human review
      optionally set status = "deprecated" + supersededBy

surface(docPath, persona, difficulty):
  candidates = registry.where(docAnchors contains docPath)
  return ranker.score(candidates, persona, difficulty)
```

---

## 2. LLM doc audit (friction + revisions)

**Cadence:** Nightly on changed paths + weekly full avatar tree.

```text
function auditDocPage(pageChunk, linkGraph, styleGuide):
  prompt = """
    You are a technical editor for Roblox creator docs.
    Identify: unclear steps, missing prerequisites, jargon without definition,
    broken mental models, and propose concrete revisions (patch-style).
    Cite exact headings. Severity: critical|high|medium|low.
  """
  findings = LLM.generate(prompt, pageChunk, linkGraph)

  for f in findings:
    f.confidence = calibrate(f)
    if f.type == "proposed_revision":
      queueEditorialPR(f)  // human-in-the-loop

  return findings
```

**Guardrails:**

- Human approval before publish of doc changes
- Golden-set pages for regression on prompt changes
- No auto-rewrite of policy/legal pages without legal review flag

---

## 3. "Dumb user" / novice friction audit

Treat reader as **zero prior Roblox vocabulary**.

```text
function simulateNoviceJourney(persona, goal, startPath):
  state = { knowledge: {}, frustration: 0 }
  page = load(startPath)

  loop maxSteps 12:
    action = LLM.chooseNextAction(persona, goal, page, state)
    // e.g. click "Make 3D layered clothing" vs "Create 3D accessory"
    nextPage = resolve(action, linkGraph)
    friction = LLM.assessFriction(action, expectedPathForGoal)
    if friction.high: record finding(type=novice_dropoff)
    if state.frustration > threshold: break abandoned
    page = nextPage

  return journeyTrace + findings
```

**Personas (avatar pilot):**

- `first-hat-ugc`, `classic-shirt-2d`, `layered-hoodie`, `marketplace-rejected-recovery`

---

## 4. Heuristic resource ranker

> **Hub search:** Curated search bar, index sources, and MVP ranking for findability are documented in [search.md](./search.md).

Score resources (docs, videos, samples) for a **slot** on a page.

```text
function score(resource, context):
  // context: { docPath, persona, toolVersions, userLocale }

  topic = cosineSim(embed(resource), embed(context.section))
  recency = exp(-lambda * ageDays(resource.lastVerifiedAt))
  milestone = milestoneBoost(resource, context.toolVersions)
  official = resource.official ? 1.0 : 0.6
  deprecated = resource.status == "deprecated" ? 0 : 1

  return w1*topic + w2*recency + w3*milestone + w4*official * deprecated

function milestoneBoost(resource, currentTools):
  if resource.tiedToToolMilestone and tool.updatedSince(resource.lastVerifiedAt):
    return -0.5  // demote until re-verified
  return 0
```

**UI grouping:** Under tool-update timeline, cluster stale resources:

```text
Timeline: Studio 2024.2 → Layered import change
  ├─ [Verified] Cage conversion video (2024-11)
  └─ [Stale?] Pre-2024 cage blog link → show warning badge
```

---

## 5. Gap & conflict detection

**Graph build:** Nodes = doc paths; edges = links + shared topics.

```text
function detectConflicts(graph):
  conflicts = []

  // Duplicate paths
  for canonical in canonicalPathMap:
    for alias in aliases(canonical):
      if contentHash(alias) != contentHash(canonical):
        conflicts.push({ type: "duplicate_tree", paths: [alias, canonical] })

  // Contradiction heuristics
  for topic in ["rigid vs layered", "fee percentages", "poly limits"]:
    claims = extractClaims(graph.nodes, topic)
    if contradictory(claims):
      conflicts.push({ type: "conflicting_claim", topic, nodes: claims.sources })

  // Orphan / missing
  for requiredTopic in avatarCurriculum:
    if not graph.reachable("/docs/avatar", requiredTopic):
      gaps.push({ type: "missing_topic", topic: requiredTopic })

  return conflicts + gaps
```

---

## 6. Docs UI integration (mock components)

- `CuratedLearningPath` — persona tabs, ordered steps, video cards with metadata
- `AvatarDocsAugmentation` — drop-in sections: Recommended, Approved videos, Audit banner (internal), Stale timeline

**API shape (mock):**

```http
GET /api/v1/docs/resources?path=/docs/avatar&persona=first-time-ugc
GET /api/v1/docs/audits/latest?scope=/docs/avatar
```

---

## Operational metrics

| Metric | Target |
|--------|--------|
| Video registry coverage (avatar hub slots) | 100% slots have ≥1 active video |
| Median doc page verified age | < 90 days for high-traffic |
| Novice journey success rate (sim) | +20% vs baseline |
| Conflict time-to-resolution | < 14 days for high severity |

---

## Security & compliance

- YouTube embeds only from allowlisted channels
- LLM audits run on internal copy; no user PII
- Deprecation messages must link to replacement official content
