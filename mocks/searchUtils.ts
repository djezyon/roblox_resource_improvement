/**
 * Client-side curated search for avatar hub mock.
 * Indexes approved videos + mock doc links — not open web.
 */
import registry from "../data/video-registry.sample.json";
import searchIndex from "../data/search-index.sample.json";

export type SearchResultType = "video" | "doc" | "topic";
export type PersonaFilter =
  | "all"
  | "first-time-ugc"
  | "2d-creator"
  | "3d-modeler"
  | "marketplace-seller"
  | "technical-artist";
export type DifficultyFilter = "all" | "beginner" | "intermediate" | "advanced";
export type SortMode = "relevance" | "date";

export type VideoRecord = (typeof registry.videos)[number];

export type DocRecord = {
  id: string;
  title: string;
  path: string;
  type: "doc";
  tags: string[];
  keywords: string[];
  personas?: string[];
  difficulty?: string;
  publishedAt?: string;
  lastVerifiedAt?: string;
  snippet: string;
};

export type TopicRecord = {
  id: string;
  title: string;
  type: "topic";
  tags: string[];
  keywords: string[];
  relatedPaths: string[];
  snippet: string;
};

export type SearchHit = {
  id: string;
  title: string;
  type: SearchResultType;
  tags: string[];
  keywords: string[];
  snippet: string;
  relevance: number;
  publishedAt?: string;
  lastVerifiedAt?: string;
  deprecated?: boolean;
  deprecationReason?: string;
  supersededBy?: string;
  href?: string;
  personas?: string[];
  difficulty?: string;
};

export type SearchFilters = {
  query: string;
  persona: PersonaFilter;
  difficulty: DifficultyFilter;
  includeDeprecated: boolean;
  sort: SortMode;
  docPath?: string;
};

const MOCK_DOCS: DocRecord[] = [
  {
    id: "doc-classic-clothing",
    title: "Design a 2D classic shirt",
    path: "/docs/en-us/art/classic-clothing.md",
    type: "doc",
    tags: ["2d", "classic", "shirt"],
    keywords: ["image editor", "template", "classic clothing"],
    personas: ["2d-creator"],
    difficulty: "beginner",
    publishedAt: "2024-01-10",
    lastVerifiedAt: "2026-05-01",
    snippet: "Create and upload classic shirts and pants using an image editor.",
  },
  {
    id: "doc-rigid-accessory",
    title: "Create a 3D rigid accessory",
    path: "/docs/en-us/art/accessories.md",
    type: "doc",
    tags: ["3d", "rigid", "blender", "studio"],
    keywords: ["hat", "prop", "attach point", "meshpart"],
    personas: ["3d-modeler"],
    difficulty: "intermediate",
    publishedAt: "2024-06-01",
    lastVerifiedAt: "2026-05-15",
    snippet: "Hats and props that attach to a point — they do not wrap the body.",
  },
  {
    id: "doc-layered-clothing",
    title: "Make 3D layered clothing",
    path: "/docs/en-us/art/accessories/layered-clothing.md",
    type: "doc",
    tags: ["layered", "cages", "deform"],
    keywords: ["shoes", "wrap", "body cage", "clothing cage"],
    personas: ["3d-modeler", "technical-artist"],
    difficulty: "advanced",
    publishedAt: "2024-09-01",
    lastVerifiedAt: "2026-04-20",
    snippet: "Clothing that stretches and layers on the avatar — shirts, pants, shoes.",
  },
  {
    id: "doc-marketplace-policy",
    title: "Marketplace policy",
    path: "/docs/en-us/marketplace/marketplace-policy.md",
    type: "doc",
    tags: ["marketplace", "policy", "publish"],
    keywords: ["ugc", "moderation", "rules", "upload"],
    personas: ["first-time-ugc", "marketplace-seller"],
    difficulty: "beginner",
    publishedAt: "2025-02-01",
    lastVerifiedAt: "2026-05-10",
    snippet: "Requirements and rules before listing avatar items on Marketplace.",
  },
  {
    id: "doc-publish",
    title: "Publish to Marketplace",
    path: "/docs/en-us/marketplace/publish-to-marketplace.md",
    type: "doc",
    tags: ["marketplace", "publish", "upload"],
    keywords: ["listing", "creator store", "fees"],
    personas: ["first-time-ugc", "marketplace-seller"],
    difficulty: "beginner",
    publishedAt: "2025-03-15",
    lastVerifiedAt: "2026-05-18",
    snippet: "Step-by-step publish flow after your item meets specifications.",
  },
  {
    id: "doc-aft",
    title: "Accessory Fitting Tool",
    path: "/docs/en-us/art/accessories/accessory-fitting-tool.md",
    type: "doc",
    tags: ["studio", "aft", "rigid"],
    keywords: ["fitting", "attachment", "preview"],
    personas: ["3d-modeler"],
    difficulty: "intermediate",
    publishedAt: "2023-08-01",
    lastVerifiedAt: "2026-03-01",
    snippet: "Studio-native fitting for rigid accessories — preferred after 2023 milestone.",
  },
];

const MOCK_TOPICS: TopicRecord[] = searchIndex.topics;

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function haystack(parts: (string | undefined)[]): string {
  return parts.filter(Boolean).join(" ").toLowerCase();
}

function scoreMatch(tokens: string[], text: string, title: string): number {
  if (tokens.length === 0) return 0;
  let score = 0;
  for (const t of tokens) {
    if (title.toLowerCase().includes(t)) score += 4;
    if (text.includes(t)) score += 2;
    if (text.split(t).length > 2) score += 1;
  }
  return score;
}

function videoHaystack(v: VideoRecord): string {
  const extra = [
    ...(v.searchKeywords ?? []),
    ...(v.keywords ?? []),
    ...(v.tags ?? []),
    v.description,
    ...(v.personas ?? []),
    v.difficulty,
    ...(v.docUrls ?? []),
    ...(v.externalDocs?.map((d) => `${d.title} ${d.url}`) ?? []),
  ];
  return haystack([v.title, ...extra]);
}

function isDeprecated(v: VideoRecord): boolean {
  return v.status === "deprecated" || v.status === "superseded";
}

function videoToHit(v: VideoRecord, relevance: number): SearchHit {
  const dep = isDeprecated(v);
  return {
    id: v.id,
    title: v.title,
    type: "video",
    tags: v.tags,
    keywords: v.searchKeywords ?? v.keywords,
    snippet: v.description ?? v.deprecationReason ?? `YouTube · ${v.tags.slice(0, 3).join(", ")}`,
    relevance,
    publishedAt: v.publishedAt,
    lastVerifiedAt: v.lastVerifiedAt,
    deprecated: dep,
    deprecationReason: v.deprecationReason,
    supersededBy: v.supersededBy,
    href:
      v.externalId && !v.externalId.startsWith("PLACEHOLDER") && !v.externalId.startsWith("LEGACY")
        ? `https://www.youtube.com/watch?v=${v.externalId}`
        : undefined,
    personas: v.personas,
    difficulty: v.difficulty,
  };
}

function docToHit(d: DocRecord, relevance: number): SearchHit {
  return {
    id: d.id,
    title: d.title,
    type: "doc",
    tags: d.tags,
    keywords: d.keywords,
    snippet: d.snippet,
    relevance,
    publishedAt: d.publishedAt,
    lastVerifiedAt: d.lastVerifiedAt,
    href: d.path,
    personas: d.personas,
    difficulty: d.difficulty,
  };
}

function topicToHit(t: TopicRecord, relevance: number): SearchHit {
  return {
    id: t.id,
    title: t.title,
    type: "topic",
    tags: t.tags,
    keywords: t.keywords,
    snippet: t.snippet,
    relevance,
    href: t.relatedPaths[0],
  };
}

function passesPersona(
  personas: string[] | undefined,
  filter: PersonaFilter
): boolean {
  if (filter === "all") return true;
  if (!personas?.length) return true;
  return personas.includes(filter);
}

function passesDifficulty(
  difficulty: string | undefined,
  filter: DifficultyFilter
): boolean {
  if (filter === "all") return true;
  if (!difficulty) return true;
  return difficulty === filter;
}

export function searchCuratedResources(filters: SearchFilters): {
  videos: SearchHit[];
  docs: SearchHit[];
  topics: SearchHit[];
  total: number;
} {
  const tokens = tokenize(filters.query);
  const docPath = filters.docPath ?? "/docs/avatar";

  let videos = registry.videos.filter((v) => v.docAnchors.includes(docPath));
  if (!filters.includeDeprecated) {
    videos = videos.filter((v) => v.status !== "archived" && !isDeprecated(v));
  } else {
    videos = videos.filter((v) => v.status !== "archived");
  }

  const scoredVideos: SearchHit[] = [];
  for (const v of videos) {
    if (!passesPersona(v.personas, filters.persona)) continue;
    if (!passesDifficulty(v.difficulty, filters.difficulty)) continue;
    const text = videoHaystack(v);
    const rel =
      tokens.length === 0 ? 1 : scoreMatch(tokens, text, v.title);
    if (tokens.length === 0 || rel > 0) {
      scoredVideos.push(videoToHit(v, rel + (v.lastVerifiedAt ? 0.5 : 0)));
    }
  }

  const scoredDocs: SearchHit[] = [];
  for (const d of MOCK_DOCS) {
    if (!passesPersona(d.personas, filters.persona)) continue;
    if (!passesDifficulty(d.difficulty as DifficultyFilter | undefined, filters.difficulty))
      continue;
    const text = haystack([d.title, d.snippet, ...d.tags, ...d.keywords, d.path]);
    const rel = tokens.length === 0 ? 1 : scoreMatch(tokens, text, d.title);
    if (tokens.length === 0 || rel > 0) {
      scoredDocs.push(docToHit(d, rel));
    }
  }

  const scoredTopics: SearchHit[] = [];
  for (const t of MOCK_TOPICS) {
    const text = haystack([t.title, t.snippet, ...t.tags, ...t.keywords, ...t.relatedPaths]);
    const rel = tokens.length === 0 ? 0.5 : scoreMatch(tokens, text, t.title);
    if (tokens.length === 0 || rel > 0) {
      scoredTopics.push(topicToHit(t, rel));
    }
  }

  const sortFn = (a: SearchHit, b: SearchHit) => {
    if (filters.sort === "date") {
      const da = a.lastVerifiedAt ?? a.publishedAt ?? "";
      const db = b.lastVerifiedAt ?? b.publishedAt ?? "";
      return db.localeCompare(da);
    }
    return b.relevance - a.relevance;
  };

  scoredVideos.sort(sortFn);
  scoredDocs.sort(sortFn);
  scoredTopics.sort(sortFn);

  return {
    videos: scoredVideos,
    docs: scoredDocs,
    topics: scoredTopics,
    total: scoredVideos.length + scoredDocs.length + scoredTopics.length,
  };
}

export { MOCK_DOCS, MOCK_TOPICS };
