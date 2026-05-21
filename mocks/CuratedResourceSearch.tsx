/**
 * Mock: Curated hub search — Roblox-approved videos, docs, topics only.
 */
import React, { useMemo, useState } from "react";
import {
  searchCuratedResources,
  type DifficultyFilter,
  type PersonaFilter,
  type SearchHit,
  type SortMode,
} from "./searchUtils";

function formatDate(iso?: string) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function typeBadge(type: SearchHit["type"]) {
  const styles: Record<SearchHit["type"], { bg: string; label: string }> = {
    video: { bg: "#3a2a4a", label: "Video" },
    doc: { bg: "#2a3a3a", label: "Doc" },
    topic: { bg: "#2a2a4a", label: "Topic" },
  };
  const s = styles[type];
  return (
    <span
      style={{
        fontSize: 10,
        padding: "2px 6px",
        borderRadius: 4,
        background: s.bg,
        color: "#ddd",
      }}
    >
      {s.label}
    </span>
  );
}

function ResultCard({ hit }: { hit: SearchHit }) {
  const pub = formatDate(hit.publishedAt);
  const verified = formatDate(hit.lastVerifiedAt);

  return (
    <article
      style={{
        padding: 12,
        border: "1px solid #333",
        borderRadius: 8,
        background: hit.deprecated ? "#1a1515" : "#161616",
        opacity: hit.deprecated ? 0.85 : 1,
      }}
    >
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {typeBadge(hit.type)}
        {hit.difficulty && (
          <span style={{ fontSize: 10, color: "#888" }}>{hit.difficulty}</span>
        )}
        {hit.deprecated && (
          <span
            style={{
              fontSize: 10,
              padding: "2px 6px",
              borderRadius: 4,
              background: "#5c2a2a",
              color: "#ffb4b4",
            }}
          >
            Deprecated
          </span>
        )}
      </div>
      <h4 style={{ margin: "8px 0 4px", fontSize: 14 }}>
        {hit.href ? (
          <a href={hit.href} style={{ color: "#6cf", textDecoration: "none" }}>
            {hit.title}
          </a>
        ) : (
          hit.title
        )}
      </h4>
      <p style={{ margin: 0, fontSize: 12, color: "#aaa", lineHeight: 1.4 }}>{hit.snippet}</p>
      {(pub || verified) && (
        <p style={{ margin: "6px 0 0", fontSize: 11, color: "#777" }}>
          {pub && <>Published {pub}</>}
          {pub && verified && " · "}
          {verified && <>Verified {verified}</>}
        </p>
      )}
      {hit.deprecated && hit.deprecationReason && (
        <p style={{ margin: "6px 0 0", fontSize: 11, color: "#c96" }}>
          {hit.deprecationReason}
          {hit.supersededBy && ` · See: ${hit.supersededBy}`}
        </p>
      )}
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 8 }}>
        {hit.tags.slice(0, 5).map((t) => (
          <span
            key={t}
            style={{
              fontSize: 10,
              padding: "2px 6px",
              borderRadius: 4,
              background: "#2a2a2a",
              color: "#bbb",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

function ResultGroup({ title, hits }: { title: string; hits: SearchHit[] }) {
  if (hits.length === 0) return null;
  return (
    <section style={{ marginBottom: 20 }}>
      <h3 style={{ fontSize: 14, margin: "0 0 10px", color: "#6cf" }}>
        {title} <span style={{ color: "#666", fontWeight: 400 }}>({hits.length})</span>
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {hits.map((h) => (
          <ResultCard key={`${h.type}-${h.id}`} hit={h} />
        ))}
      </div>
    </section>
  );
}

export function CuratedResourceSearch({ docPath = "/docs/avatar" }: { docPath?: string }) {
  const [query, setQuery] = useState("");
  const [persona, setPersona] = useState<PersonaFilter>("all");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [includeDeprecated, setIncludeDeprecated] = useState(false);
  const [sort, setSort] = useState<SortMode>("relevance");

  const active = query.trim().length >= 2;

  const results = useMemo(() => {
    if (!active) {
      return { videos: [], docs: [], topics: [], total: 0 };
    }
    return searchCuratedResources({
      query,
      persona,
      difficulty,
      includeDeprecated,
      sort,
      docPath,
    });
  }, [query, persona, difficulty, includeDeprecated, sort, docPath, active]);

  const selectStyle: React.CSSProperties = {
    fontSize: 11,
    padding: "6px 8px",
    borderRadius: 4,
    border: "1px solid #444",
    background: "#1a1a1a",
    color: "#ddd",
  };

  return (
    <section
      style={{
        marginBottom: 28,
        padding: 20,
        borderRadius: 10,
        border: "1px solid #2a3a4a",
        background: "linear-gradient(180deg, #141a22 0%, #111 100%)",
      }}
    >
      <header style={{ marginBottom: 12 }}>
        <p style={{ margin: 0, fontSize: 11, color: "#6cf", textTransform: "uppercase" }}>
          Resource findability · Mock
        </p>
        <h2 style={{ margin: "4px 0", fontSize: 20 }}>Search curated resources</h2>
        <p style={{ margin: 0, fontSize: 13, color: "#999" }}>
          Roblox-approved videos and official docs only — not open web search.
        </p>
      </header>

      <div style={{ position: "relative", marginBottom: 12 }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search videos, docs, tags, keywords…"
          aria-label="Search curated avatar resources"
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "14px 16px 14px 40px",
            fontSize: 15,
            borderRadius: 8,
            border: "1px solid #3a5a7a",
            background: "#0a0f14",
            color: "#fff",
            outline: "none",
          }}
        />
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#6cf",
            fontSize: 16,
          }}
          aria-hidden
        >
          ⌕
        </span>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          alignItems: "center",
          marginBottom: 12,
          fontSize: 11,
          color: "#888",
        }}
      >
        <label>
          Persona{" "}
          <select
            value={persona}
            onChange={(e) => setPersona(e.target.value as PersonaFilter)}
            style={selectStyle}
          >
            <option value="all">All</option>
            <option value="first-time-ugc">New to UGC</option>
            <option value="2d-creator">2D creator</option>
            <option value="3d-modeler">3D modeler</option>
          </select>
        </label>
        <label>
          Difficulty{" "}
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyFilter)}
            style={selectStyle}
          >
            <option value="all">All</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>
        <label>
          Sort{" "}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            style={selectStyle}
          >
            <option value="relevance">Relevance</option>
            <option value="date">Date (verified)</option>
          </select>
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="checkbox"
            checked={includeDeprecated}
            onChange={(e) => setIncludeDeprecated(e.target.checked)}
          />
          Include deprecated
        </label>
        <span style={{ marginLeft: "auto", fontStyle: "italic" }}>
          Approved registry only
        </span>
      </div>

      {!active && (
        <p style={{ margin: 0, fontSize: 13, color: "#777" }}>
          Type at least 2 characters to search videos, docs, and topics. Try{" "}
          <button
            type="button"
            onClick={() => setQuery("cage")}
            style={{
              background: "none",
              border: "none",
              color: "#6cf",
              cursor: "pointer",
              padding: 0,
              fontSize: 13,
              textDecoration: "underline",
            }}
          >
            cage
          </button>
          ,{" "}
          <button
            type="button"
            onClick={() => setQuery("ugc")}
            style={{
              background: "none",
              border: "none",
              color: "#6cf",
              cursor: "pointer",
              padding: 0,
              fontSize: 13,
              textDecoration: "underline",
            }}
          >
            ugc
          </button>
          , or{" "}
          <button
            type="button"
            onClick={() => setQuery("marketplace")}
            style={{
              background: "none",
              border: "none",
              color: "#6cf",
              cursor: "pointer",
              padding: 0,
              fontSize: 13,
              textDecoration: "underline",
            }}
          >
            marketplace
          </button>
          .
        </p>
      )}

      {active && results.total === 0 && (
        <div
          style={{
            padding: 20,
            textAlign: "center",
            border: "1px dashed #444",
            borderRadius: 8,
            background: "#141414",
          }}
        >
          <p style={{ margin: 0, fontSize: 14, color: "#ccc" }}>No approved matches</p>
          <p style={{ margin: "8px 0 0", fontSize: 12, color: "#888" }}>
            This search covers the Roblox-curated registry and hub-linked docs — not YouTube or
            the open web. Widen filters or try tags like layered, rigid, or publish.
          </p>
        </div>
      )}

      {active && results.total > 0 && (
        <div style={{ marginTop: 8 }}>
          <p style={{ fontSize: 12, color: "#666", marginBottom: 12 }}>
            {results.total} result{results.total !== 1 ? "s" : ""} · sorted by {sort}
          </p>
          <ResultGroup title="Videos" hits={results.videos} />
          <ResultGroup title="Docs" hits={results.docs} />
          <ResultGroup title="Topics" hits={results.topics} />
        </div>
      )}
    </section>
  );
}

export default CuratedResourceSearch;
