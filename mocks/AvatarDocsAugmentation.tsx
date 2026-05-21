/**
 * Mock: Full-page augmentation wireframe for /docs/avatar.
 * Shows how curated video, checklist, milestone timeline, and audit banner fit.
 */
import React, { useState } from "react";
import { CuratedLearningPath } from "./CuratedLearningPath";
import { CuratedResourceSearch } from "./CuratedResourceSearch";
import audit from "../audits/sample-avatar-audit.json";

const PATH_CHOICES = [
  {
    id: "2d",
    title: "2D classic shirt",
    time: "~30 min",
    tools: ["Image editor"],
    href: "/docs/en-us/art/classic-clothing.md",
  },
  {
    id: "rigid",
    title: "3D rigid accessory",
    time: "~2–4 hrs",
    tools: ["Blender", "Studio"],
    blurb: "Attaches to a point — hats, props, weapons. Does not wrap the body.",
    href: "/docs/en-us/art/accessories.md",
  },
  {
    id: "layered",
    title: "3D layered clothing",
    time: "~8+ hrs",
    tools: ["Blender", "Studio", "cages"],
    blurb: "Stretches and layers on the avatar — shirts, pants, shoes.",
    href: "/docs/en-us/art/accessories/layered-clothing.md",
  },
];

const CHECKLIST = [
  { step: 1, label: "Read Marketplace policy", path: "/docs/en-us/marketplace/marketplace-policy.md" },
  { step: 2, label: "Meet accessory/clothing specifications", path: "/docs/en-us/art/accessories/specifications.md" },
  { step: 3, label: "Upload via publish guide", path: "/docs/en-us/marketplace/publish-to-marketplace.md" },
  { step: 4, label: "If rejected → moderation guide", path: "/docs/en-us/marketplace/moderation.md" },
];

export function AvatarDocsAugmentation() {
  const [showInternalAudit, setShowInternalAudit] = useState(false);
  const highFindings = audit.findings.filter((f) => f.severity === "high" || f.severity === "critical");

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        background: "#0d0d0d",
        color: "#e8e8e8",
        minHeight: "100vh",
      }}
    >
      {/* Simulated hero */}
      <header
        style={{
          padding: "32px 24px",
          borderBottom: "1px solid #222",
          background: "linear-gradient(180deg, #1a1a2e 0%, #0d0d0d 100%)",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 28 }}>Create avatar items</h1>
        <p style={{ color: "#aaa", maxWidth: 560 }}>
          Mock augmentation — original:{" "}
          <a href="https://create.roblox.com/docs/avatar" style={{ color: "#6cf" }}>
            create.roblox.com/docs/avatar
          </a>
        </p>
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <span style={{ padding: "6px 10px", background: "#222", borderRadius: 4, fontSize: 12 }}>
            ▶ Watch overview (registry)
          </span>
          <span style={{ padding: "6px 10px", background: "#222", borderRadius: 4, fontSize: 12 }}>
            Visit Marketplace
          </span>
        </div>
      </header>

      <main style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
        {/* NEW: Curated search — resource findability */}
        <CuratedResourceSearch docPath="/docs/avatar" />

        {/* NEW: Choose your path */}
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>Choose your path</h2>
          <p style={{ fontSize: 13, color: "#888", marginBottom: 12 }}>
            Replaces three equal cards with guided decision + time estimate.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {PATH_CHOICES.map((p) => (
              <a
                key={p.id}
                href={p.href}
                style={{
                  padding: 16,
                  border: "1px solid #333",
                  borderRadius: 8,
                  textDecoration: "none",
                  color: "inherit",
                  background: "#161616",
                }}
              >
                <strong>{p.title}</strong>
                <div style={{ fontSize: 11, color: "#6cf", marginTop: 4 }}>{p.time}</div>
                {p.blurb && (
                  <p style={{ fontSize: 12, color: "#999", margin: "8px 0" }}>{p.blurb}</p>
                )}
                <div style={{ fontSize: 11, color: "#666" }}>Tools: {p.tools?.join(", ")}</div>
              </a>
            ))}
          </div>
        </section>

        {/* NEW: Curated learning (replaces unfiltered What's new) */}
        <CuratedLearningPath />

        {/* NEW: Before you upload */}
        <section
          style={{
            marginTop: 32,
            padding: 16,
            border: "1px solid #2a3a2a",
            borderRadius: 8,
            background: "#121816",
          }}
        >
          <h2 style={{ fontSize: 18, marginBottom: 12 }}>Before you upload</h2>
          <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
            {CHECKLIST.map((c) => (
              <li key={c.step} style={{ marginBottom: 8, fontSize: 14 }}>
                <span style={{ color: "#6cf", marginRight: 8 }}>{c.step}.</span>
                <a href={c.path} style={{ color: "#ddd" }}>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* NEW: Tool milestone timeline */}
        <section style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>Tool updates & doc freshness</h2>
          <p style={{ fontSize: 13, color: "#888" }}>
            Group resources under milestones — stale content flagged when verified before tool change.
          </p>
          <div style={{ borderLeft: "2px solid #333", paddingLeft: 16, marginTop: 12 }}>
            {audit.toolMilestones.map((m) => (
              <div key={m.tool} style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: "#6cf" }}>{m.changeDate}</div>
                <strong>{m.tool}</strong>
                <span
                  style={{
                    marginLeft: 8,
                    fontSize: 10,
                    padding: "2px 6px",
                    borderRadius: 4,
                    background: m.staleRisk === "high" ? "#4a3030" : "#333",
                  }}
                >
                  stale risk: {m.staleRisk}
                </span>
                <ul style={{ fontSize: 11, color: "#777", margin: "4px 0 0" }}>
                  {m.affectedPaths.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Placeholder: original sections collapsed */}
        <section style={{ marginTop: 32, opacity: 0.5 }}>
          <h2 style={{ fontSize: 16 }}>… existing: All the tools you need …</h2>
          <h2 style={{ fontSize: 16 }}>… existing: Dive deeper into avatars …</h2>
        </section>

        {/* Internal: audit banner */}
        <footer style={{ marginTop: 40, paddingTop: 16, borderTop: "1px solid #222" }}>
          <button
            type="button"
            onClick={() => setShowInternalAudit(!showInternalAudit)}
            style={{
              fontSize: 11,
              background: "#222",
              border: "1px solid #444",
              color: "#888",
              padding: "6px 10px",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {showInternalAudit ? "Hide" : "Show"} internal audit panel (mock)
          </button>
          {showInternalAudit && (
            <div style={{ marginTop: 12, fontSize: 12, background: "#1a1515", padding: 12, borderRadius: 6 }}>
              <strong>LLM audit — {highFindings.length} high/critical findings</strong>
              <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
                {highFindings.map((f) => (
                  <li key={f.id} style={{ marginBottom: 4 }}>
                    [{f.id}] {f.title} — <em>{f.path}</em>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </footer>
      </main>
    </div>
  );
}

export default AvatarDocsAugmentation;
