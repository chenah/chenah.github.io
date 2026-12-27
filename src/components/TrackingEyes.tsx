"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "@/components/Providers";

/**
 * Expressive risograph-blue eyes that smoothly follow the pointer,
 * blink naturally, and lift their eyebrows when hovered or clicked.
 */
export function TrackingEyes({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { motionPaused } = useMotionPreferences();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  const [surprised, setSurprised] = useState(false);

  useEffect(() => {
    if (motionPaused) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 260);
      setOffset({
        x: Math.cos(angle) * 6.5 * dist,
        y: Math.sin(angle) * 5.2 * dist,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [motionPaused]);

  useEffect(() => {
    if (motionPaused) return;
    let timeout = 0;
    let openTimer = 0;
    const scheduleBlink = () => {
      const wait = 2600 + Math.random() * 3400;
      timeout = window.setTimeout(() => {
        setBlinking(true);
        openTimer = window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 125);
      }, wait);
    };
    scheduleBlink();
    return () => {
      clearTimeout(timeout);
      clearTimeout(openTimer);
    };
  }, [motionPaused]);

  const pupilTransform = motionPaused
    ? undefined
    : `translate(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px)`;

  return (
    <button
      type="button"
      className={className}
      aria-label="Playful eyes — click to surprise"
      onPointerEnter={() => !motionPaused && setSurprised(true)}
      onPointerLeave={() => setSurprised(false)}
      onClick={() => {
        if (motionPaused) return;
        setSurprised(true);
        setBlinking(true);
        window.setTimeout(() => setBlinking(false), 120);
        window.setTimeout(() => setSurprised(false), 650);
      }}
      style={{
        background: "transparent",
        border: 0,
        padding: 0,
        display: "inline-block",
        cursor: "pointer",
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 128 84"
        width="104"
        height="68"
        fill="none"
        aria-hidden="true"
        style={{ overflow: "visible", display: "block" }}
      >
        {/* Eyebrows */}
        <g
          style={{
            transform: surprised ? "translateY(-6px)" : "translateY(0)",
            transition: "transform 0.25s cubic-bezier(0.22, 1.4, 0.36, 1)",
          }}
        >
          <path
            d="M14 14C22 7 35 6 43 10"
            stroke="var(--ink)"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M82 10C92 6 105 8 113 15"
            stroke="var(--ink)"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </g>

        {/* Left & Right Eyes */}
        <g
          style={{
            transformOrigin: "64px 48px",
            transform: blinking ? "scaleY(0.08)" : "scaleY(1)",
            transition: "transform 95ms ease-in",
          }}
        >
          <g transform="rotate(-7 36 48)">
            <ellipse
              cx="36"
              cy="48"
              rx="21"
              ry="28"
              fill="var(--paper)"
              stroke="var(--ink)"
              strokeWidth="5.4"
            />
            <g
              style={{
                transform: pupilTransform,
                transition: "transform 0.32s cubic-bezier(0.2, 0.7, 0.2, 1)",
              }}
            >
              <line
                x1="38"
                y1="39"
                x2="36"
                y2="55"
                stroke="var(--ink)"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g transform="rotate(-5 90 47)">
            <ellipse
              cx="90"
              cy="47"
              rx="21"
              ry="28"
              fill="var(--paper)"
              stroke="var(--ink)"
              strokeWidth="5.4"
            />
            <g
              style={{
                transform: pupilTransform,
                transition: "transform 0.32s cubic-bezier(0.2, 0.7, 0.2, 1)",
              }}
            >
              <line
                x1="92"
                y1="38"
                x2="90"
                y2="54"
                stroke="var(--ink)"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </button>
  );
}
