"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, X } from "lucide-react";
import { featuredProject, projects } from "@/lib/content";
import { useMotionPreferences } from "@/components/Providers";
import styles from "./Risograph.module.css";

interface DeskPrint {
  id: string;
  label: string;
  venue: string;
  title: string;
  caption: string;
  src: string;
  link: string;
  rotate: number;
}

const deskPrints: DeskPrint[] = [
  {
    id: "moma-fig1",
    label: "MoMA · Fig. 1",
    venue: "arXiv ’26 · Co-first",
    title: featuredProject.title,
    caption:
      "One-shot 8× video KV cache compression: MoMA adapts token weighting to unseen questions while selection and mean merge miss key visual cues.",
    src: "/figures/moma-overview.png",
    link: featuredProject.link,
    rotate: -4.1,
  },
  {
    id: "chi-audio",
    label: "Audio Moderator",
    venue: "ACM CHI ’26",
    title: projects[0].title,
    caption: projects[0].desc,
    src: projects[0].figure,
    link: projects[0].link,
    rotate: 2.8,
  },
  {
    id: "besc-coding",
    label: "LLM Coding",
    venue: "BESC ’25 · First",
    title: projects[1].title,
    caption: projects[1].desc,
    src: projects[1].figure,
    link: projects[1].link,
    rotate: -2.6,
  },
  {
    id: "moma-fig2",
    label: "MoMA · Method",
    venue: "arXiv ’26 · 4×–8× KV",
    title: featuredProject.title,
    caption:
      "Query-anchored moment merging pipeline: group visual keys, compress around calibrated query center m, and read out dynamically for new query q.",
    src: "/figures/moma-method.png",
    link: featuredProject.link,
    rotate: 4.3,
  },
  {
    id: "chb-vr",
    label: "Collaborative VR",
    venue: "CHB ’25 · 46 cites",
    title: projects[2].title,
    caption: projects[2].desc,
    src: projects[2].figure,
    link: projects[2].link,
    rotate: -4.8,
  },
  {
    id: "arxiv-math",
    label: "AI Math Roles",
    venue: "arXiv ’25",
    title: projects[3].title,
    caption: projects[3].desc,
    src: projects[3].figure,
    link: projects[3].link,
    rotate: 3.2,
  },
];

interface DragState {
  dx: number;
  dy: number;
  z: number;
}

function subscribeCompact(callback: () => void) {
  const mq = window.matchMedia("(max-width: 819px), (pointer: coarse)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getCompactSnapshot() {
  return window.matchMedia("(max-width: 819px), (pointer: coarse)").matches;
}

/** Playful draggable cobalt line-art sticker: Canton Tower (Guangzhou) */
function CantonSticker() {
  return (
    <svg viewBox="0 0 86 124" width="68" height="98" fill="none" aria-hidden="true">
      <path
        d="M43 10 V30 M32 32 C38 58, 36 82, 22 110 H64 C50 82, 48 58, 54 32 Z"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M34 44 L52 44 M36 62 L50 62 M34 80 L52 80 M28 96 L58 96 M36 32 L54 108 M50 32 L32 108"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeOpacity="0.7"
      />
      <path d="M12 116 Q43 110, 74 116" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Playful draggable cobalt line-art sticker: Star Ferry (Hong Kong) */
function FerrySticker() {
  return (
    <svg viewBox="0 0 120 74" width="96" height="60" fill="none" aria-hidden="true">
      <path
        d="M16 44 H104 L94 58 H26 Z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M30 44 V30 H90 V44 M44 30 V18 H76 V30"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="37" r="2.5" fill="var(--ink)" />
      <circle cx="60" cy="37" r="2.5" fill="var(--ink)" />
      <circle cx="76" cy="37" r="2.5" fill="var(--ink)" />
      <path
        d="M8 65 Q34 59, 60 65 T112 65"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Projects() {
  const { motionPaused } = useMotionPreferences();
  const isTouchOrCompact = useSyncExternalStore(subscribeCompact, getCompactSnapshot, () => false);
  const [offsets, setOffsets] = useState<Record<string, DragState>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const topZRef = useRef(10);
  const dragMeta = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const hasMovedAny = Object.values(offsets).some((o) => Math.abs(o.dx) > 4 || Math.abs(o.dy) > 4);

  function startDrag(event: PointerEvent<HTMLElement>, id: string) {
    // Only drag with a fine mouse pointer on desktop — keep mobile touch scrolling 100% native!
    if (isTouchOrCompact || event.pointerType !== "mouse" || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    topZRef.current += 1;
    const prev = offsets[id] ?? { dx: 0, dy: 0, z: topZRef.current };
    dragMeta.current = {
      id,
      startX: event.clientX,
      startY: event.clientY,
      origX: prev.dx,
      origY: prev.dy,
      moved: false,
    };
    setDraggingId(id);
    setOffsets((curr) => ({ ...curr, [id]: { ...prev, z: topZRef.current } }));
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const meta = dragMeta.current;
    if (!meta) return;
    const dx = event.clientX - meta.startX;
    const dy = event.clientY - meta.startY;
    if (Math.hypot(dx, dy) > 5) meta.moved = true;
    setOffsets((curr) => ({
      ...curr,
      [meta.id]: {
        dx: meta.origX + dx,
        dy: meta.origY + dy,
        z: curr[meta.id]?.z ?? topZRef.current,
      },
    }));
  }

  function endDrag(event: PointerEvent<HTMLElement>, printIndex?: number) {
    const meta = dragMeta.current;
    if (!meta) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const wasClick = !meta.moved;
    dragMeta.current = null;
    setDraggingId(null);
    if (wasClick && typeof printIndex === "number") {
      setLightboxIdx(printIndex);
    }
  }

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const stepLightbox = useCallback((delta: number) => {
    setLightboxIdx((curr) =>
      curr === null ? null : (curr + delta + deskPrints.length) % deskPrints.length,
    );
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, closeLightbox, stepLightbox]);

  const activePrint = lightboxIdx !== null ? deskPrints[lightboxIdx] : null;

  return (
    <section id="projects" aria-labelledby="projects-title" className={styles.pileSection}>
      <div className={styles.pileHeader}>
        <h2 id="projects-title" className={styles.sectionTitleCenter}>
          Figures from my papers
        </h2>
        <p className={styles.pileHint}>
          {isTouchOrCompact
            ? "Tap any figure for a closer look."
            : "Drag them around, or click one for a closer look."}
          {!isTouchOrCompact && hasMovedAny && (
            <button
              type="button"
              className={styles.resetPileBtn}
              onClick={() => setOffsets({})}
            >
              <RotateCcw size={13} aria-hidden="true" /> Tidy up
            </button>
          )}
        </p>
      </div>

      <div className={styles.pileCanvas} data-thread="pile-anchor">
        {/* Draggable playful Canton Tower sticker (desktop) */}
        <div
          className={`${styles.sticker} ${styles.stickerTopRight} ${draggingId === "sticker-gz" ? styles.stickerDragging : ""}`}
          role="img"
          aria-label="Draggable Guangzhou Canton Tower sticker"
          title="Guangzhou · SCUT (drag me!)"
          onPointerDown={(e) => startDrag(e, "sticker-gz")}
          onPointerMove={moveDrag}
          onPointerUp={(e) => endDrag(e)}
          onPointerCancel={(e) => endDrag(e)}
          style={{
            transform: `translate3d(${offsets["sticker-gz"]?.dx ?? 0}px, ${offsets["sticker-gz"]?.dy ?? 0}px, 0) rotate(7deg)`,
            zIndex: offsets["sticker-gz"]?.z ?? 4,
          }}
        >
          <CantonSticker />
        </div>

        {/* Draggable playful Star Ferry sticker (desktop) */}
        <div
          className={`${styles.sticker} ${styles.stickerBottomLeft} ${draggingId === "sticker-hk" ? styles.stickerDragging : ""}`}
          role="img"
          aria-label="Draggable Hong Kong Star Ferry sticker"
          title="Hong Kong · PolyU (drag me!)"
          onPointerDown={(e) => startDrag(e, "sticker-hk")}
          onPointerMove={moveDrag}
          onPointerUp={(e) => endDrag(e)}
          onPointerCancel={(e) => endDrag(e)}
          style={{
            transform: `translate3d(${offsets["sticker-hk"]?.dx ?? 0}px, ${offsets["sticker-hk"]?.dy ?? 0}px, 0) rotate(-6deg)`,
            zIndex: offsets["sticker-hk"]?.z ?? 4,
          }}
        >
          <FerrySticker />
        </div>

        {/* Tactile scattered pile on desktop; clean, un-rotated native-scroll gallery on mobile */}
        <div className={styles.pileGrid}>
          {deskPrints.map((item, idx) => {
            const state = offsets[item.id];
            const isDragging = draggingId === item.id;
            const dx = isTouchOrCompact ? 0 : (state?.dx ?? 0);
            const dy = isTouchOrCompact ? 0 : (state?.dy ?? 0);
            const rot = motionPaused || isTouchOrCompact ? 0 : item.rotate;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.printCard} ${isDragging ? styles.printDragging : ""}`}
                aria-label={`${item.label} (${item.venue}) — ${isTouchOrCompact ? "tap to enlarge" : "drag to move or click to enlarge"}`}
                onPointerDown={(e) => startDrag(e, item.id)}
                onPointerMove={moveDrag}
                onPointerUp={(e) => endDrag(e, idx)}
                onPointerCancel={(e) => endDrag(e)}
                onClick={() => {
                  if (isTouchOrCompact) setLightboxIdx(idx);
                }}
                style={{
                  transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg)`,
                  zIndex: state?.z ?? idx + 1,
                }}
              >
                <span className={styles.printImgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={`${item.label} — ${item.title}`}
                    draggable={false}
                    loading="lazy"
                    className={styles.printImg}
                  />
                </span>
                <span className={styles.printFooter}>
                  <span className={styles.printLabel}>{item.label}</span>
                  <span className={styles.printVenue}>{item.venue}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Springy Cream-Scrim Lightbox with scroll isolation */}
      {activePrint && lightboxIdx !== null && (
        <div
          className={styles.lightbox}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={activePrint.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className={styles.lightboxTop}>
            <span className={styles.lightboxCount}>
              {lightboxIdx + 1} / {deskPrints.length}
            </span>
            <div className={styles.lightboxNav}>
              <button
                type="button"
                className={styles.circleBtn}
                onClick={() => stepLightbox(-1)}
                aria-label="Previous figure"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.circleBtn}
                onClick={() => stepLightbox(1)}
                aria-label="Next figure"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.circleBtn}
                onClick={closeLightbox}
                aria-label="Close figure preview"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={styles.lightboxBody}>
            <div className={styles.lightboxPrint}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activePrint.src} alt={activePrint.title} className={styles.lightboxImg} />
            </div>
            <div className={styles.lightboxCaptionBox}>
              <h3>{activePrint.title}</h3>
              <p>{activePrint.caption}</p>
              <a
                href={activePrint.link}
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
