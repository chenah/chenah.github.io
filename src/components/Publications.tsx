"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy } from "lucide-react";
import { contact, publications, scholarProfile } from "@/lib/content";
import styles from "./Risograph.module.css";

const shortNames: Record<string, string> = {
  "moma-2026": "MoMA",
  "ozchi-2026-teleport": "VR Teleport Visualisations",
  "chi-2026-audio": "Agentic Audio Moderator",
  "besc-2025-coding": "LLM Qualitative Coding",
  "arxiv-2025-math": "AI Roles in Math",
  "chb-2025-avatar": "Avatar-Mediated VR",
  "fvr-2025-arousal": "Arousal in VR Narratives",
  "sete-2024-edumetaverse": "Edu-Metaverse Learning",
};

const shortSummary: Record<string, string> = {
  "moma-2026": "Query-anchored moment merging for reusable 4×–8× video KV caches.",
  "ozchi-2026-teleport":
    "Information-centred comparison of VR teleport visualisations for observer reacquisition under interference.",
  "chi-2026-audio": "RCT comparing an agentic voice moderator vs. humans in think-aloud UX testing.",
  "besc-2025-coding": "Theory-informed vs. example-driven LLM prompting for educational coding.",
  "arxiv-2025-math": "How students pick AI roles (tutor, tool, collaborator, peer) in math modelling.",
  "chb-2025-avatar": "Eye-tracked attention allocation & social perception in collaborative VR.",
  "fvr-2025-arousal": "Biological signals and arousal effects on VR narrative performance.",
  "sete-2024-edumetaverse": "Learners' anxiety, perception, and behaviour in collaborative Edu-Metaverse.",
};

const records = [...publications].sort((a, b) => b.year - a.year);
const topicFilters = ["All", "Multimodal AI", "Agentic AI & HCI", "AI in Education", "Virtual Reality"] as const;

/** Hand-drawn 8 tally marks (one 5-bundle + 3 strokes) celebrating 8 published papers. */
function TallyMarks() {
  return (
    <svg viewBox="0 0 198 44" width="176" height="40" fill="none" aria-hidden="true" className={styles.tallySvg}>
      {/* Bundle of 5 */}
      <path d="M18 8 L16 36" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M32 7 L31 37" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M46 8 L45 36" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M60 7 L59 37" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 31 C28 24, 52 17, 72 10" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Plus 3 strokes = 8 papers */}
      <path d="M104 8 L102 36" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M119 7 L118 37" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M134 8 L133 36" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      {/* Subtle Bauhaus vermilion focal dot */}
      <circle cx="164" cy="22" r="4.5" fill="var(--bauhaus-red)" stroke="var(--ink)" strokeWidth="1.8" />
    </svg>
  );
}

export function Publications() {
  const [topic, setTopic] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openBibId, setOpenBibId] = useState<string | null>(null);

  const visible = records.filter((p) => topic === "All" || p.topic === topic);

  async function copyBibtex(id: string, bibtex: string) {
    try {
      await navigator.clipboard.writeText(bibtex);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = bibtex;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
  }

  return (
    <section id="publications" aria-labelledby="publications-heading" className={styles.thingsSection}>
      <h2 id="publications-heading" className={styles.sectionTitleCenter}>
        Papers &amp; systems
      </h2>

      <div className={styles.filterPills} role="group" aria-label="Filter papers by research area">
        {topicFilters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={topic === item}
            onClick={() => setTopic(item)}
            className={`${styles.filterPill} ${topic === item ? styles.filterPillActive : ""}`}
          >
            {item === "All" ? `All (${records.length})` : item}
          </button>
        ))}
      </div>

      <ul className={styles.rows}>
        {visible.map((paper) => {
          const isMoma = paper.id === "moma-2026";
          const isCopied = copiedId === paper.id;
          const isBibOpen = openBibId === paper.id;
          return (
            <li key={paper.id} className={styles.rowItem}>
              <div className={styles.rowMain}>
                <a
                  href={paper.link ?? contact.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.rowLink}
                >
                  <span
                    className={styles.rowName}
                    data-thread={isMoma ? "moma-name" : undefined}
                  >
                    {shortNames[paper.id] ?? paper.title}
                  </span>
                  <span className={styles.rowDesc}>
                    <span className={styles.rowSummary}>
                      {shortSummary[paper.id] ?? paper.title}
                    </span>
                    <span className={styles.rowMeta}>
                      <span>{paper.venue} · {paper.year}</span>
                      {paper.role && <span className={styles.rolePill}>{paper.role}</span>}
                      {paper.citations && (
                        <span className={styles.citePill}>
                          {paper.citations} {paper.citations === 1 ? "cite" : "cites"}
                        </span>
                      )}
                    </span>
                  </span>
                  <ArrowUpRight className={styles.rowArrow} size={20} aria-hidden="true" />
                </a>

                <div className={styles.rowExtras}>
                  <button
                    type="button"
                    className={`${styles.bibMini} ${isCopied ? styles.bibMiniActive : ""}`}
                    onClick={() => copyBibtex(paper.id, paper.bibtex)}
                    aria-label={`Copy BibTeX for ${paper.title}`}
                  >
                    {isCopied ? (
                      <>
                        <Check size={12} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" /> BibTeX
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className={styles.bibMini}
                    aria-expanded={isBibOpen}
                    onClick={() => setOpenBibId(isBibOpen ? null : paper.id)}
                  >
                    <Code2 size={12} aria-hidden="true" /> {isBibOpen ? "Hide" : "Cite"}
                  </button>
                </div>
              </div>

              {isBibOpen && (
                <pre className={styles.bibDrawer}>
                  <code>{paper.bibtex}</code>
                </pre>
              )}
            </li>
          );
        })}
      </ul>

      <div className={styles.tallyBlock}>
        <div className={styles.tallyAnchor} data-thread="tally-anchor">
          <TallyMarks />
        </div>
        <p className={styles.tallyNote}>
          {scholarProfile.publicationCount} papers, {scholarProfile.citations} citations, and an
          h-index of {scholarProfile.hIndex} — verified on Google Scholar ({scholarProfile.displayDate}).
        </p>
        <a
          href={contact.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.inlineLink}
        >
          See full Scholar profile →
        </a>
      </div>
    </section>
  );
}
