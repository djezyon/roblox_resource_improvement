# Prioritized roadmap: Avatar docs intelligence

Phased delivery from mock → production-capable system. Estimates assume a small platform team (docs + tooling).

---

## Phase 0 — Mock & alignment (current)

**Duration:** 1–2 weeks  
**Goal:** Stakeholder sign-off on UX and data models.

| Deliverable | Status |
|-------------|--------|
| Research summary | ✅ `research/avatar-docs-research.md` |
| Video registry schema + sample data | ✅ `schemas/`, `data/` |
| Sample LLM audit output | ✅ `audits/sample-avatar-audit.json` |
| React UI mocks (incl. search) | ✅ `mocks/` |
| Pipeline + search architecture | ✅ `architecture/pipeline.md`, `architecture/search.md` |
| Search index sample | ✅ `data/search-index.sample.json` |

**Exit criteria:** Product/docs agree on hub changes (curated path vs what's new) and registry fields.

---

## Phase 1 — MVP: Curated learning + search on hub

**Duration:** 4–6 weeks  
**Impact:** Highest user-visible win — **resource findability** (search) + curated paths (#1, #2).

| # | Work item | Notes |
|---|-----------|--------|
| 1.1 | Ship **Roblox-approved video registry** (JSON in repo or CMS) | Start with 8–12 videos on `/docs/avatar`; `searchKeywords`, `docUrls` |
| 1.2 | **Hub search bar** (`CuratedResourceSearch`) | Client/API search over videos, docs, topics — approved only |
| 1.3 | Build **search index** from registry + hub doc paths + topic bundles | `search-index.json`; heuristic ranker MVP |
| 1.4 | **CuratedLearningPath** component on hub | Personas: first-time UGC, 2D, 3D rigid, layered |
| 1.5 | Video card metadata UI | Published date, tags, difficulty, deprecated badge |
| 1.6 | Replace raw playlist CTA with **filtered playlist** | Same IDs, registry-driven order |
| 1.7 | Editorial workflow | Quarterly review + `lastVerifiedAt` |

**Dependencies:** YouTube oEmbed/API for dates; editorial owner.

**Not in MVP:** Full LLM pipeline, auto-deprecation.

---

## Phase 2 — Heuristic surfacing + milestones

**Duration:** 6–8 weeks  
**Impact:** Feedback #5 (stale signals).

| # | Work item | Notes |
|---|-----------|--------|
| 2.1 | Doc + video **embedding index** per section | Upgrade hub search from lexical to semantic |
| 2.2 | **Ranker** for search + “Recommended resources” slots | Topic + recency + milestone + official boost |
| 2.3 | **Tool milestone timeline** component | Feed from Studio release notes |
| 2.4 | Stale badges when `lastVerifiedAt` < milestone date | Link to updated doc/video |
| 2.5 | Extend registry to **official doc pages** (not only video) | Unified resource type |

---

## Phase 3 — LLM doc audit (internal → semi-auto)

**Duration:** 8–10 weeks  
**Impact:** Feedback #3, #4.

| # | Work item | Notes |
|---|-----------|--------|
| 3.1 | Crawler + chunker for avatar doc subtree | Nightly diff-only |
| 3.2 | **Friction auditor** prompt + findings schema | Human review queue |
| 3.3 | **Novice journey simulator** (3–5 personas) | Export to `doc-audit-findings` |
| 3.4 | Editorial dashboard | Filter by severity, path, type |
| 3.5 | Optional: auto-PR suggestions for low-risk copy fixes | Style-guide-bound |

**Guardrails:** No auto-publish; policy pages excluded from auto-edit.

---

## Phase 4 — Gap & conflict detection at scale

**Duration:** 6–8 weeks  
**Impact:** Feedback #6.

| # | Work item | Notes |
|---|-----------|--------|
| 4.1 | **Link graph** + canonical path rules | Fix layered-clothing duplicate trees |
| 4.2 | Contradiction rules for fees, specs, rigid/layered | Start rule-based, add LLM claims |
| 4.3 | **Missing topic** curriculum map vs graph reachability | Avatar publish checklist |
| 4.4 | CI check: broken links + alias drift | Block merge on critical conflicts |
| 4.5 | Cross-locale parity (if applicable) | Secondary |

---

## Phase 5 — Full system

**Duration:** ongoing  
**Impact:** Operational excellence.

- Personalization: signed-in creator history → persona default
- A/B test curated path vs legacy hub
- Auto-deprecation hooks from Studio changelog webhooks
- Creator-facing “report outdated” → triage queue
- Expand beyond avatar to full art/marketplace trees

---

## Highest-impact quick wins (do first)

1. **Ordered “Start here” path** on `/docs/avatar` — reorder content, not just videos (1–2 days editorial).
2. **Video cards with published + verified dates** — use registry sample fields (1 week with CMS).
3. **Rigid vs layered decision blurb** on hub cards — reduces wrong-path dropoff (copy-only).
4. **Canonical URL fix** for layered clothing paths — run link audit (engineering 2–3 days).
5. **“Before you upload” checklist** module — links existing policy/spec/publish docs (3–5 days).

---

## Risk register

| Risk | Mitigation |
|------|------------|
| Registry goes stale | `lastVerifiedAt` + milestone demotion |
| LLM false positives | Human review; confidence thresholds |
| YouTube outside Roblox control | Prefer official channel; embed nocookie |
| Scope creep to all docs | Pilot avatar hub only through Phase 3 |
