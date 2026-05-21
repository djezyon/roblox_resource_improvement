# Research: Create avatar items (`/docs/avatar`)

**URL:** https://create.roblox.com/docs/avatar  
**Title:** Create avatar items | Documentation - Roblox Creator Hub  
**Captured:** 2026-05-21

---

## Page structure (top → bottom)

| Section | H-level | Content type | Primary CTAs |
|---------|---------|--------------|--------------|
| **Hero** | H1 | Value prop + avatar/Marketplace context | Watch overview (YouTube), Visit Marketplace |
| **Turn your creativity into virtual assets** | — | Three parallel “starter” cards | Learn more / Guides / Get Blender / Get Studio |
| ↳ Design a 2D classic shirt | H3 | 2D entry path | `classic-clothing.md` |
| ↳ Create a 3D accessory | H3 | Rigid accessory path | `accessories.md`, Blender, Studio setup |
| ↳ Make 3D layered clothing | H3 | Layered clothing path | `layered-clothing.md`, Blender, Studio |
| **What's new?** | — | Video spotlight row | See all videos (YouTube playlist) |
| ↳ Make your own shoes | H3 | Video card (title only in fetch; embed on live page) | — |
| ↳ Convert body cages and clothing cages | H3 | Video card | — |
| ↳ Intro to UGC | H3 | 3-part series | Part 2 Modeling, Part 3 Texturing (embed links) |
| **All the tools you need, for free** | — | Tool hub cards | Blender, Studio, Creator Hub, Marketplace |
| **Dive deeper into avatars** | — | Advanced topics grid | Fees, policies, complex items, homestore, in-experience |

**Chrome:** Learn nav, Search, Sign in, language, Feedback, Edit (×2), social share, footer (Terms, Privacy, Support).

---

## Topic map (implicit learning paths)

The page assumes creators self-select a track but does **not** label difficulty or prerequisites:

```
                    [Hero: overview video]
                              |
        +---------------------+---------------------+
        |                     |                     |
   2D classic shirt    3D rigid accessory    3D layered clothing
        |                     |                     |
   image editor          Blender + Studio      Blender + Studio
        |                     |                     |
        +-----------> Marketplace publish <---------+
                              |
              Fees / Policy / Homestore / In-experience (advanced)
```

**Gap:** No single “start here if you’ve never…” path; three equal-weight cards with no ordering.

---

## Video & external resources today

| Resource | Type | Discovery model | Metadata on page |
|----------|------|-----------------|------------------|
| Watch overview | YouTube `vIiVbFiDbBE` | Hero CTA | None (date, topic, freshness) |
| See all videos | Playlist `PLMneGxZNs3ZYZ5cJ1IPeaO1Eyd4ejY1Lz` | What's new footer | None |
| Make your own shoes | In-page video card | What's new | Title + blurb only |
| Convert body cages… | In-page video card | What's new | Title + blurb only |
| Intro to UGC | 3-part series | Part 2/3 linked as embeds | Series hint; Part 1 not linked in fetch |
| Get Blender / Studio | External tools | Repeated in multiple sections | Duplicated links |
| Creator Hub | External app | Tools section | — |
| Marketplace / catalog | External | Hero + tools | — |

**Pain point (feedback #1–2):** Creators are pushed to YouTube playlist or open search; no Roblox-approved registry with publish date, tags, keywords, or deprecation when tools change.

**Pain point (findability):** No **unified search** across external learning resources — videos live on YouTube, docs on Creator Hub, topics in playlists. Creators cannot search "cage conversion" or "first hat" and get a single ranked list of **approved** videos + official doc links. Hub chrome has a global doc search, but it does not index curated YouTube or persona-specific topic bundles.

---

## Linked doc ecosystem (hub-and-spoke)

Heavy cross-linking to:

- **Art pipeline:** `classic-clothing`, `accessories`, `layered-clothing`, `blender`, `accessory-fitting-tool`, `avatar-setup`, `characters`, `facial-animation`
- **Marketplace:** publish, policy, fees, FAQs, homestore, moderation, IP
- **Advanced:** in-experience creation

Child page example (`/docs/en-us/art/accessories.md`): dense reference (components, workflows, resource table) — better for lookup than onboarding.

---

## Pain points (observed + inferred)

### Navigation & cognitive load

1. **Three equal entry cards** without “recommended first step” or persona (2D-only vs 3D UGC seller).
2. **Duplicate tool links** (Blender/Studio appear 3+ times) — helpful for convenience, noisy for “what do I need installed once?”
3. **“What's new?” ≠ “Start here”** — latest videos may not match a newbie’s first task (e.g. shoes before first hat).
4. **“Learn more” / “Guides and tutorials”** generic labels repeated; weak scanability.

### Video / learning

5. No **curated learning path** tied to doc sections (2D → rigid → layered → publish).
6. No **validity signals** (official vs community, tested on current Studio build).
7. **UGC series incomplete in IA** — Part 2/3 linked; Part 1 not obvious from static fetch.
8. Playlist link dumps user into **unfiltered YouTube UX** (recommended sidebar = random discovery).

### Freshness & trust

9. No **published/updated dates** on hub cards or videos.
10. No **deprecation** when workflows change (cage conversion, AFT, skinning tools).
11. **“What's new?”** conflates marketing freshness with doc accuracy.

### Doc quality (cross-page)

12. **Path inconsistency:** accessories overview links `accessories/layered-clothing.md` in one place and hub uses `art/accessories/layered-clothing.md` — risk of duplicate/stale trees (see sample audit).
13. **Rigid vs layered** distinction exists in child docs but hub cards don’t surface “attach vs deform” decision guide.
14. **Marketplace policy** linked from many sections — no single “before you publish” checklist on hub.

### Platform gaps (novice / “dumb user”)

15. Assumes user knows **UGC**, **cages**, **AFT** without glossary on hub.
16. No **failure recovery** links (moderation rejected, wrong scale, import errors).
17. **In-experience creation** buried in advanced grid — easy to miss that it’s “advanced developers only.”

---

## What works well

- Clear **hero** and Marketplace value proposition.
- **Tool cards** (Blender, Studio, Creator Hub) give concrete next steps.
- **What's new** acknowledges video-first learners.
- **Dive deeper** covers money, policy, and complexity in one band.

---

## Mock opportunity summary

| Feedback | Current state | Mock direction |
|----------|---------------|----------------|
| YouTube suggested | Playlist + hero video | Persona-based “Recommended for you” |
| Approved collection | Ad hoc cards | `video-registry` with tags, dates, deprecation |
| LLM doc audit | Manual editorial | Automated friction + revision proposals |
| Dumb-user audit | Implicit in copy | Journey-based failure points |
| **Resource findability / search** | Playlist + scattered links | Curated hub search over registry + docs + topics |
| Heuristic surfacing | Static sections | Rank by topic, date, tool milestone |
| Gap/conflict detection | None visible | Cross-doc graph + conflict rules |

See `audits/sample-avatar-audit.json` and `ROADMAP.md` for implementation phasing.
