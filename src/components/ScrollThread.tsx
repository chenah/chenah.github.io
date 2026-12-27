"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "@/components/Providers";

interface ThreadGeom {
  width: number;
  height: number;
  path: string;
}

/**
 * Single continuous cobalt ink thread flowing across the page.
 * Dynamically anchors to live DOM landmarks (Hero headline, Bauhaus sculpture,
 * Research Story, MoMA paper title circle, tally marks, figure pile, and Say Hi)
 * while staying cleanly clear of top navigation links and mobile copy.
 */
export function ScrollThread() {
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGGElement>(null);
  const { motionPaused } = useMotionPreferences();
  const [geom, setGeom] = useState<ThreadGeom>({ width: 1440, height: 3200, path: "" });

  useEffect(() => {
    const computePath = () => {
      const root = document.getElementById("main-content");
      if (!root) return;
      const rootRect = root.getBoundingClientRect();
      const scrollY = window.scrollY;
      const w = Math.max(320, root.clientWidth);
      const h = Math.max(1200, root.scrollHeight + 160);
      const compact = w < 820;

      const rel = (selector: string) => {
        const el = document.querySelector<HTMLElement>(selector);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          left: r.left - rootRect.left,
          right: r.right - rootRect.left,
          top: r.top + scrollY - (rootRect.top + scrollY),
          bottom: r.bottom + scrollY - (rootRect.top + scrollY),
          cx: r.left - rootRect.left + r.width / 2,
          cy: r.top + scrollY - (rootRect.top + scrollY) + r.height / 2,
          w: r.width,
          h: r.height,
        };
      };

      const lead = rel('[data-thread="hero-lead"]');
      const portrait = rel('[data-thread="hero-portrait"]');
      const story = rel('[data-thread="story-heading"]');
      const moma = rel('[data-thread="moma-name"]');
      const tally = rel('[data-thread="tally-anchor"]');
      const pile = rel('[data-thread="pile-anchor"]');
      const sayHi = rel('[data-thread="say-hi"]');

      const parts: string[] = [];

      // 1. Enter cleanly along the far-right outer margin (well clear of top nav links!)
      //    then glide smoothly beneath "Hi, I'm Guang."
      if (lead) {
        const enterX = compact ? w - 14 : Math.max(w - 28, lead.right + 110);
        const underY = lead.bottom + 14;
        const leftX = Math.max(20, lead.left - 16);
        parts.push(
          `M ${enterX.toFixed(0)} -10`,
          `C ${(enterX + 4).toFixed(0)} ${(underY * 0.56).toFixed(0)}, ${(enterX - 6).toFixed(0)} ${(underY - 24).toFixed(0)}, ${(Math.min(enterX - 18, lead.right + 12)).toFixed(0)} ${underY.toFixed(0)}`,
          `C ${((lead.right + leftX) * 0.52).toFixed(0)} ${(underY + 8).toFixed(0)}, ${(leftX + 44).toFixed(0)} ${(underY - 2).toFixed(0)}, ${leftX.toFixed(0)} ${(underY - 2).toFixed(0)}`,
        );

        // On desktop, glide in a single smooth curve from under the headline toward the Bauhaus sculpture
        if (portrait && !compact) {
          const px = portrait.right - 14;
          const py = portrait.top + portrait.h * 0.52;
          parts.push(
            `C ${(leftX - 48).toFixed(0)} ${(underY + 4).toFixed(0)}, ${(px + 54).toFixed(0)} ${(py - 28).toFixed(0)}, ${px.toFixed(0)} ${py.toFixed(0)}`,
          );
        } else if (compact) {
          // On mobile, hug the far-left 6px margin smoothly clear of intro text and pill buttons
          const belowHeroY = portrait ? portrait.top - 12 : underY + 290;
          parts.push(
            `C 6 ${(underY + 6).toFixed(0)}, 6 ${(underY + 120).toFixed(0)}, 6 ${belowHeroY.toFixed(0)}`,
          );
        }
      } else {
        parts.push(`M ${(w - 24).toFixed(0)} -10`);
      }

      // 2. Meander gracefully across to the Research Focus heading
      if (story) {
        const rightEdge = compact ? w - 16 : Math.min(w - 32, story.right + 120);
        const aboveY = story.top - 48;
        const underStoryY = story.bottom + 10;
        parts.push(
          `C ${(w * 0.14).toFixed(0)} ${(aboveY - 36).toFixed(0)}, ${(w * 0.56).toFixed(0)} ${(aboveY - 10).toFixed(0)}, ${rightEdge.toFixed(0)} ${(aboveY + 14).toFixed(0)}`,
          `C ${(rightEdge + 22).toFixed(0)} ${(story.cy).toFixed(0)}, ${(rightEdge + 8).toFixed(0)} ${(underStoryY + 6).toFixed(0)}, ${(story.left - 8).toFixed(0)} ${(underStoryY + 2).toFixed(0)}`,
        );
      }

      // 3. Flow into Papers & Systems and playfully circle "MoMA"
      if (moma) {
        const cx = moma.left + Math.min(moma.w * 0.48, 128);
        const cy = moma.cy;
        const rx = Math.min(Math.max(moma.w * 0.56, 56), 146);
        const ry = Math.max(moma.h * 0.82, 22);
        const approachX = Math.max(20, moma.left - 54);
        parts.push(
          `C ${(w * 0.08).toFixed(0)} ${(cy - 110).toFixed(0)}, ${(approachX - 24).toFixed(0)} ${(cy - 26).toFixed(0)}, ${(cx - rx).toFixed(0)} ${(cy + 3).toFixed(0)}`,
          `C ${(cx - rx - 8).toFixed(0)} ${(cy - ry - 4).toFixed(0)}, ${(cx + rx + 10).toFixed(0)} ${(cy - ry - 3).toFixed(0)}, ${(cx + rx + 4).toFixed(0)} ${(cy + 2).toFixed(0)}`,
          `C ${(cx + rx + 2).toFixed(0)} ${(cy + ry + 6).toFixed(0)}, ${(cx - rx - 4).toFixed(0)} ${(cy + ry + 5).toFixed(0)}, ${(cx - rx - 14).toFixed(0)} ${(cy - 2).toFixed(0)}`,
        );
      }

      // 4. Glide down left margin, sweep under the Tally marks, and curve out right
      if (tally) {
        const leftMargin = compact ? 16 : Math.max(36, tally.left - 96);
        const rightSweep = compact ? w - 16 : Math.min(w - 38, tally.right + 165);
        parts.push(
          `C ${(leftMargin - 16).toFixed(0)} ${(tally.top - 70).toFixed(0)}, ${(leftMargin + 20).toFixed(0)} ${(tally.bottom + 10).toFixed(0)}, ${(tally.left - 8).toFixed(0)} ${(tally.bottom + 6).toFixed(0)}`,
          `C ${(tally.cx).toFixed(0)} ${(tally.bottom + 14).toFixed(0)}, ${(tally.right + 18).toFixed(0)} ${(tally.bottom + 4).toFixed(0)}, ${(tally.right + 28).toFixed(0)} ${(tally.cy + 4).toFixed(0)}`,
          `C ${rightSweep.toFixed(0)} ${(tally.cy - 22).toFixed(0)}, ${(rightSweep + 20).toFixed(0)} ${(tally.bottom + 82).toFixed(0)}, ${(w * 0.88).toFixed(0)} ${(tally.bottom + 146).toFixed(0)}`,
        );
      }

      // 5. Frame the Research Desk pile and wind down toward Say Hi
      if (pile && sayHi) {
        parts.push(
          `C ${(w * 0.96).toFixed(0)} ${(pile.top + pile.h * 0.3).toFixed(0)}, ${(w * 0.94).toFixed(0)} ${(pile.bottom - 80).toFixed(0)}, ${(w * 0.78).toFixed(0)} ${(pile.bottom + 36).toFixed(0)}`,
          `C ${(w * 0.56).toFixed(0)} ${(sayHi.top - 68).toFixed(0)}, ${(w * 0.28).toFixed(0)} ${(sayHi.top - 42).toFixed(0)}, ${(sayHi.cx - 88).toFixed(0)} ${(sayHi.top - 12).toFixed(0)}`,
        );
      }

      setGeom({ width: w, height: h, path: parts.join(" ") });
    };

    const raf = requestAnimationFrame(computePath);
    const resizeObs = new ResizeObserver(() => requestAnimationFrame(computePath));
    const root = document.getElementById("main-content");
    if (root) resizeObs.observe(root);
    window.addEventListener("resize", computePath, { passive: true });
    const delayed = window.setTimeout(computePath, 600);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(delayed);
      resizeObs.disconnect();
      window.removeEventListener("resize", computePath);
    };
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    const tipEl = tipRef.current;
    if (!pathEl || !geom.path) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    pathEl.style.strokeDasharray = `${totalLen}`;

    if (motionPaused) {
      pathEl.style.strokeDashoffset = "0";
      if (tipEl) tipEl.style.opacity = "0";
      return;
    }

    let currentLen = Math.min(totalLen, totalLen * 0.16);
    let targetLen = currentLen;
    let rafId = 0;

    const computeTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const mapped = 0.15 + progress * 0.85;
      targetLen = totalLen * mapped;
    };

    const tick = () => {
      currentLen += (targetLen - currentLen) * 0.12;
      const clamped = Math.max(0, Math.min(totalLen, currentLen));
      pathEl.style.strokeDashoffset = `${totalLen - clamped}`;
      if (tipEl) {
        const pt = pathEl.getPointAtLength(clamped);
        tipEl.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        tipEl.style.opacity = clamped > 12 && clamped < totalLen - 4 ? "1" : "0";
      }
      if (Math.abs(targetLen - currentLen) > 0.6) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      computeTarget();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    computeTarget();
    currentLen = 0;
    rafId = requestAnimationFrame(tick);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [geom, motionPaused]);

  if (!geom.path) return null;

  return (
    <svg
      aria-hidden="true"
      width={geom.width}
      height={geom.height}
      viewBox={`0 0 ${geom.width} ${geom.height}`}
      fill="none"
      style={{
        position: "absolute",
        inset: "0 auto auto 0",
        width: "100%",
        height: `${geom.height}px`,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "visible",
      }}
    >
      <path
        ref={pathRef}
        d={geom.path}
        stroke="var(--line)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g ref={tipRef} style={{ opacity: 0, transition: "opacity 0.25s" }}>
        <circle r="5" fill="var(--ink)" />
        <circle r="8.5" stroke="var(--ink)" strokeWidth="1.4" strokeOpacity="0.45" />
      </g>
    </svg>
  );
}
