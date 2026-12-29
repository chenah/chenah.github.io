"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { contact, featuredProject } from "@/lib/content";
import styles from "./Risograph.module.css";

const RESEARCH_THREADS = [
  {
    num: "01",
    title: "Efficient Video & Multimodal LLMs",
    desc: "One-shot, reusable video KV-cache compression so multimodal assistants answer unseen questions accurately under tight memory budgets.",
    tag: "MoMA · arXiv ’26",
  },
  {
    num: "02",
    title: "Agentic AI for UX & Research",
    desc: "Designing and validating voice-based UX moderators and structured LLM qualitative coding workflows through randomized controlled trials.",
    tag: "ACM CHI ’26 · BESC ’25",
  },
  {
    num: "03",
    title: "Collaborative VR & Learning AI",
    desc: "Studying eye-tracked attention, teleportation cues, physiological arousal, and learner preferences for AI roles in collaborative virtual and math environments.",
    tag: "OzCHI ’26 · CHB ’25",
  },
] as const;

export function About() {
  const figs = featuredProject.figures ?? [
    {
      label: "Fig. 1 · Overview",
      src: featuredProject.figure,
      alt: featuredProject.title,
      caption: featuredProject.desc,
    },
  ];
  const [figIdx, setFigIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const currentFig = figs[figIdx] ?? figs[0];

  useEffect(() => {
    if (!zoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed]);

  return (
    <section id="story" aria-labelledby="story-title" className={styles.storySection}>
      {/* Left: Featured Latest Paper (MoMA) with real switchable figures & verified metrics */}
      <div className={styles.featuredCol}>
        <div className={styles.featuredHeader}>
          <span className={styles.featuredKicker}>Latest preprint · Dec 2026 · Co-first author</span>
          <div className={styles.figSwitchRow} role="tablist" aria-label="Switch MoMA paper figure">
            {figs.map((fig, idx) => (
              <button
                key={fig.label}
                type="button"
                role="tab"
                aria-selected={idx === figIdx}
                onClick={() => setFigIdx(idx)}
                className={`${styles.figSwitchBtn} ${idx === figIdx ? styles.figSwitchBtnActive : ""}`}
              >
                {fig.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.featuredFrame}>
          <button
            type="button"
            className={styles.featuredImgBtn}
            onClick={() => setZoomed(true)}
            aria-label={`Enlarge ${currentFig.label} of MoMA`}
          >
            <span className={styles.featuredImgBox}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentFig.src}
                alt={currentFig.alt}
                className={styles.featuredImg}
                loading="lazy"
              />
            </span>
          </button>
          <div className={styles.featuredCaptionRow}>
            <div className={styles.featuredCaptionTop}>
              <span className={styles.featuredName}>MoMA · arXiv:2612.24377</span>
              <button
                type="button"
                className={styles.featuredZoomBtn}
                onClick={() => setZoomed(true)}
                aria-label={`Zoom ${currentFig.label} of MoMA`}
              >
                <Maximize2 size={11} aria-hidden="true" /> Zoom
              </button>
            </div>
            <p className={styles.featuredCaption}>{currentFig.caption}</p>
          </div>
        </div>

        {featuredProject.metrics && (
          <dl className={styles.featuredMetrics}>
            {featuredProject.metrics.map((metric) => (
              <div key={metric.label} className={styles.featuredMetricCell}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* Right: Crystal-Clear, Scannable Research Focus */}
      <div className={styles.storyCopy}>
        <h2 id="story-title" className={styles.sectionTitle} data-thread="story-heading">
          Research focus
        </h2>
        <p className={styles.storyLead}>
          At SCUT’s Human-Centered AI Lab, my PhD work bridges{" "}
          <strong>efficient multimodal AI systems</strong> and{" "}
          <strong>empirical human–AI interaction</strong>.
        </p>

        <ol className={styles.threadList}>
          {RESEARCH_THREADS.map((item) => (
            <li key={item.num} className={styles.threadItem}>
              <span className={styles.threadNum}>{item.num}</span>
              <div className={styles.threadBody}>
                <div className={styles.threadTop}>
                  <h3 className={styles.threadTitle}>{item.title}</h3>
                  <span className={styles.threadTag}>{item.tag}</span>
                </div>
                <p className={styles.threadDesc}>{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.storyPills}>
          <a
            href={featuredProject.link}
            target="_blank"
            rel="noopener noreferrer"
            className="riso-btn riso-btn-sm"
          >
            Read MoMA <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href={contact.lab}
            target="_blank"
            rel="noopener noreferrer"
            className="riso-btn riso-btn-sm"
          >
            SCUT HCC Lab <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      {zoomed && (
        <div
          className={styles.lightbox}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={`MoMA ${currentFig.label}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomed(false);
          }}
        >
          <div className={styles.lightboxTop}>
            <span className={styles.lightboxCount}>MoMA · {currentFig.label}</span>
            <button
              type="button"
              className={styles.circleBtn}
              onClick={() => setZoomed(false)}
              aria-label="Close figure preview"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.lightboxBody}>
            <div className={styles.lightboxPrint}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={currentFig.src} alt={currentFig.alt} className={styles.lightboxImg} />
            </div>
            <div className={styles.lightboxCaptionBox}>
              <h3>{featuredProject.title}</h3>
              <p>{currentFig.caption}</p>
              <a
                href={featuredProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="riso-btn riso-btn-sm"
              >
                Read paper <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
