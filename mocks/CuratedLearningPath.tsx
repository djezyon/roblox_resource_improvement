/**
 * Mock: Curated Learning Path with Roblox-approved YouTube cards.
 * Self-contained React — inline styles, no external UI lib required.
 */
import React, { useMemo, useState } from "react";
import registry from "../data/video-registry.sample.json";

type Video = (typeof registry.videos)[number];
type Persona = "first-time-ugc" | "2d-creator" | "3d-modeler" | "all";

const PERSONAS: { id: Persona; label: string; description: string }[] = [
  {
    id: "first-time-ugc",
    label: "New to UGC",
    description: "Never published — start with overview and fundamentals.",
  },
  {
    id: "2d-creator",
    label: "2D classic clothing",
    description: "Image-editor shirts/pants before 3D.",
  },
  {
    id: "3d-modeler",
    label: "3D accessories",
    description: "Blender + Studio path for rigid and layered items.",
  },
  { id: "all", label: "All approved", description: "Full registry for this page." },
];

function youtubeThumb(id: string) {
  if (id.startsWith("PLACEHOLDER") || id.startsWith("LEGACY")) {
    return null;
  }
  return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function VideoCard({ video }: { video: Video }) {
  const thumb = youtubeThumb(video.externalId);
  const isDeprecated = video.status === "deprecated" || video.status === "superseded";

  return (
    <article
      style={{
        border: "1px solid #333",
        borderRadius: 8,
        overflow: "hidden",
        background: "#1a1a1a",
        opacity: isDeprecated ? 0.75 : 1,
      }}
    >
      <div
        style={{
          height: 120,
          background: thumb ? `url(${thumb}) center/cover` : "#2a2a2a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#888",
          fontSize: 12,
        }}
      >
        {!thumb && "Video preview"}
      </div>
      <div style={{ padding: 12 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
          {video.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              style={{
                fontSize: 10,
                padding: "2px 6px",
                borderRadius: 4,
                background: "#333",
                color: "#ccc",
              }}
            >
              {t}
            </span>
          ))}
          {isDeprecated && (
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
        <h4 style={{ margin: "0 0 4px", fontSize: 14, color: "#fff" }}>{video.title}</h4>
        <p style={{ margin: 0, fontSize: 11, color: "#999" }}>
          Published {formatDate(video.publishedAt)}
          {video.lastVerifiedAt && ` · Verified ${formatDate(video.lastVerifiedAt)}`}
        </p>
        {video.deprecatedAt && (
          <p style={{ margin: "4px 0 0", fontSize: 11, color: "#c96" }}>
            Deprecated {formatDate(video.deprecatedAt)}: {video.deprecationReason}
          </p>
        )}
        <p style={{ margin: "6px 0 0", fontSize: 10, color: "#666" }}>
          Keywords: {video.keywords.join(", ")}
        </p>
        {!isDeprecated && (
          <a
            href={`https://www.youtube.com/watch?v=${video.externalId}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              marginTop: 8,
              fontSize: 12,
              color: "#6cf",
            }}
          >
            Watch on YouTube →
          </a>
        )}
      </div>
    </article>
  );
}

export function CuratedLearningPath({ docPath = "/docs/avatar" }: { docPath?: string }) {
  const [persona, setPersona] = useState<Persona>("first-time-ugc");

  const filtered = useMemo(() => {
    let list = registry.videos.filter(
      (v) => v.docAnchors.includes(docPath) && v.status !== "archived"
    );
    if (persona !== "all") {
      list = list.filter((v) => v.personas?.includes(persona));
    }
    return list.sort((a, b) => {
      if (a.seriesId && b.seriesId && a.seriesId === b.seriesId) {
        return (a.seriesPart ?? 0) - (b.seriesPart ?? 0);
      }
      return a.publishedAt.localeCompare(b.publishedAt);
    });
  }, [docPath, persona]);

  const orderedPath = useMemo(() => {
    if (persona === "first-time-ugc") {
      return [
        "Watch overview",
        "UGC series (Parts 1–3)",
        "Rigid modeling (Part 2)",
        "Publish checklist (docs)",
      ];
    }
    if (persona === "3d-modeler") {
      return ["UGC Part 2–3", "Rigid tutorial", "Layered / shoes (advanced)"];
    }
    return ["Classic 2D docs", "Optional community videos (approved)"];
  }, [persona]);

  return (
    <section
      style={{
        fontFamily: "system-ui, sans-serif",
        color: "#e0e0e0",
        background: "#111",
        padding: 24,
        borderRadius: 12,
        border: "1px solid #2a2a2a",
      }}
    >
      <header style={{ marginBottom: 16 }}>
        <p style={{ margin: 0, fontSize: 11, color: "#6cf", textTransform: "uppercase" }}>
          Roblox-approved · Mock
        </p>
        <h2 style={{ margin: "4px 0", fontSize: 20 }}>Curated learning path</h2>
        <p style={{ margin: 0, fontSize: 13, color: "#999" }}>
          Suggested videos and order — use hub search above for videos, docs, and topics. Metadata:
          published, tags, keywords, deprecation.
        </p>
      </header>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPersona(p.id)}
            style={{
              padding: "8px 12px",
              borderRadius: 6,
              border: persona === p.id ? "1px solid #6cf" : "1px solid #444",
              background: persona === p.id ? "#1a2a3a" : "#222",
              color: "#fff",
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <ol
        style={{
          margin: "0 0 16px",
          paddingLeft: 20,
          fontSize: 13,
          color: "#aaa",
        }}
      >
        {orderedPath.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {filtered.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: "#888" }}>No approved videos for this persona on {docPath}.</p>
      )}
    </section>
  );
}

export default CuratedLearningPath;
