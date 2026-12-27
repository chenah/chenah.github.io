"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useMotionPreferences } from "@/components/Providers";
import styles from "./Risograph.module.css";

type CityKey = "all" | "cq" | "hk" | "gz";

interface CityMeta {
  key: CityKey;
  label: string;
  zh?: string;
  caption: string;
}

const CITIES: CityMeta[] = [
  {
    key: "all",
    label: "All",
    caption: "Chongqing → Hong Kong → Guangzhou",
  },
  {
    key: "cq",
    label: "CQ",
    zh: "重庆",
    caption: "Chongqing · 2017–2021 · Mountain city, monorail & Southwest Univ.",
  },
  {
    key: "hk",
    label: "HK",
    zh: "香港",
    caption: "Hong Kong · 2022–2026 · Victoria Harbour, Star Ferry & PolyU",
  },
  {
    key: "gz",
    label: "GZ",
    zh: "广州",
    caption: "Guangzhou · 2026–Now · Canton Tower, Pearl River & SCUT PhD",
  },
];

const CYCLE_ORDER: CityKey[] = ["all", "cq", "hk", "gz"];

/**
 * Architectural Bauhaus × Risograph Kinetic Panorama uniting CHEN Guang's three cities:
 *  - Chongqing (重庆): terraced mountain city, Hongyadong arches, Yangtze cableway & gliding monorail
 *  - Hong Kong (香港): I. M. Pei's geometric Bank of China Tower, IFC skyline & bobbing Star Ferry
 *  - Guangzhou (广州): parametric Canton Tower (小蛮腰) lattice with vermilion beacon & Pearl River arch bridge
 */
export function ThreeCitiesEmblem() {
  const { motionPaused } = useMotionPreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCity, setActiveCity] = useState<CityKey>("all");

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 22, mass: 0.8 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 22, mass: 0.8 });

  const skyX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const skyY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const midX = useTransform(smoothX, [-1, 1], [8, -8]);
  const midY = useTransform(smoothY, [-1, 1], [5, -5]);
  const waterX = useTransform(smoothX, [-1, 1], [-11, 11]);
  const waterY = useTransform(smoothY, [-1, 1], [-4, 4]);

  useEffect(() => {
    if (motionPaused) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / 380));
      const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / 380));
      rawX.set(nx);
      rawY.set(ny);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [motionPaused, rawX, rawY]);

  const currentMeta = CITIES.find((c) => c.key === activeCity) ?? CITIES[0];

  function opacityFor(city: "cq" | "hk" | "gz") {
    return activeCity === "all" || activeCity === city ? 1 : 0.28;
  }

  function scaleFor(city: "cq" | "hk" | "gz") {
    return activeCity === city ? 1.03 : 1;
  }

  function cycleCity() {
    setActiveCity((prev) => CYCLE_ORDER[(CYCLE_ORDER.indexOf(prev) + 1) % CYCLE_ORDER.length]);
  }

  return (
    <div ref={containerRef} className={styles.cityEmblemWrap}>
      <button
        type="button"
        className={styles.cityArtBtn}
        onClick={cycleCity}
        aria-label={`Three cities Bauhaus artwork showing ${currentMeta.caption}. Click to spotlight Chongqing, Hong Kong, or Guangzhou.`}
        title="Click to spotlight Chongqing · Hong Kong · Guangzhou"
      >
        <svg viewBox="0 0 430 430" className={styles.citySvg} fill="none" aria-hidden="true">
          <defs>
            <clipPath id="three-cities-aperture">
              <circle cx="215" cy="220" r="168" />
            </clipPath>
          </defs>

          {/* Outer Bauhaus architectural compass ring & cardinal ticks */}
          <circle
            cx="215"
            cy="220"
            r="181"
            stroke="var(--ink)"
            strokeWidth="1.2"
            strokeOpacity="0.22"
            strokeDasharray="4 8"
          />
          <line x1="215" y1="30" x2="215" y2="41" stroke="var(--ink)" strokeWidth="1.5" strokeOpacity="0.45" />
          <line x1="215" y1="399" x2="215" y2="410" stroke="var(--ink)" strokeWidth="1.5" strokeOpacity="0.45" />
          <line x1="25" y1="220" x2="36" y2="220" stroke="var(--ink)" strokeWidth="1.5" strokeOpacity="0.45" />
          <line x1="394" y1="220" x2="405" y2="220" stroke="var(--ink)" strokeWidth="1.5" strokeOpacity="0.45" />

          {/* Soft cream interior backing */}
          <circle cx="215" cy="220" r="168" fill="var(--paper)" />

          {/* ── CLIPPED THREE-CITY BAUHAUS PANORAMA ── */}
          <g clipPath="url(#three-cities-aperture)">
            {/* Sky Layer: Warm Bauhaus Risograph Sun + Soft Mountain/Harbour Clouds */}
            <motion.g style={motionPaused ? undefined : { x: skyX, y: skyY }}>
              {/* Risograph misregistered dual sun (ochre + vermilion rim) */}
              <circle cx="316" cy="138" r="34" fill="var(--bauhaus-gold)" fillOpacity="0.54" />
              <circle cx="322" cy="134" r="34" stroke="var(--ink)" strokeWidth="1.5" strokeOpacity="0.38" />
              <circle cx="310" cy="130" r="11" fill="var(--bauhaus-red)" fillOpacity="0.88" />

              {/* Soft lavender geometric mist behind Chongqing peaks */}
              <path
                d="M36 226 C78 190, 126 198, 174 218 C210 232, 242 220, 274 210 L274 300 L36 300 Z"
                fill="var(--hover)"
                fillOpacity="0.35"
              />
              {/* Delicate Bauhaus horizontal sky lines */}
              <path
                d="M72 126 H134 M96 138 H148"
                stroke="var(--ink)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.28"
              />
            </motion.g>

            {/* ── CITY 1 (LEFT): CHONGQING 重庆 — Mountains, Hongyadong, Cableway & Monorail ── */}
            <motion.g
              style={{
                ...(motionPaused ? {} : { x: midX, y: midY }),
                transformOrigin: "118px 250px",
              }}
              animate={{
                opacity: opacityFor("cq"),
                scale: scaleFor("cq"),
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Layered Bauhaus mountain peaks (山城) */}
              <path
                d="M34 294 L84 170 L132 224 L158 188 L194 294 Z"
                fill="var(--hover)"
                fillOpacity="0.48"
                stroke="var(--ink)"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <path
                d="M52 294 L98 206 L142 252 L176 294 Z"
                fill="var(--paper)"
                stroke="var(--ink)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* Yangtze River Cableway (长江索道) */}
              <line
                x1="56"
                y1="176"
                x2="164"
                y2="146"
                stroke="var(--ink)"
                strokeWidth="1.4"
                strokeOpacity="0.72"
              />
              <motion.g
                animate={
                  motionPaused
                    ? undefined
                    : {
                        x: [0, 34, 0],
                        y: [0, -9.5, 0],
                      }
                }
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <line x1="94" y1="166" x2="94" y2="173" stroke="var(--ink)" strokeWidth="1.6" />
                <rect
                  x="86"
                  y="173"
                  width="16"
                  height="10"
                  rx="2.5"
                  fill="var(--bauhaus-red)"
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
                <rect x="89" y="175.5" width="4" height="3.5" rx="0.8" fill="var(--paper)" />
                <rect x="95" y="175.5" width="4" height="3.5" rx="0.8" fill="var(--paper)" />
              </motion.g>

              {/* Hongyadong Tiered Stilted Facade (洪崖洞吊脚楼) */}
              <g>
                {/* Upper eave & tier */}
                <path d="M68 228 L128 228 L124 234 L72 234 Z" fill="var(--ink)" />
                <rect x="75" y="234" width="46" height="16" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
                <rect x="82" y="238" width="7" height="8" rx="1.5" fill="var(--bauhaus-gold)" />
                <rect x="95" y="238" width="7" height="8" rx="1.5" fill="var(--bauhaus-gold)" />
                <rect x="108" y="238" width="7" height="8" rx="1.5" fill="var(--bauhaus-gold)" />

                {/* Lower wide stilted tier */}
                <path d="M60 250 L136 250 L132 256 L64 256 Z" fill="var(--ink)" />
                <rect x="66" y="256" width="64" height="38" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.9" />
                {/* Arched stilted openings */}
                <path d="M74 294 V276 A6 6 0 0 1 86 276 V294" fill="var(--bauhaus-gold)" fillOpacity="0.65" stroke="var(--ink)" strokeWidth="1.5" />
                <path d="M92 294 V276 A6 6 0 0 1 104 276 V294" fill="var(--bauhaus-gold)" fillOpacity="0.65" stroke="var(--ink)" strokeWidth="1.5" />
                <path d="M110 294 V276 A6 6 0 0 1 122 276 V294" fill="var(--bauhaus-gold)" fillOpacity="0.65" stroke="var(--ink)" strokeWidth="1.5" />
              </g>

              {/* Elevated Curved Monorail Viaduct (山城轻轨) */}
              <path
                d="M42 264 Q104 248, 166 266"
                stroke="var(--ink)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <line x1="78" y1="258" x2="78" y2="294" stroke="var(--ink)" strokeWidth="2" />
              <line x1="138" y1="260" x2="138" y2="294" stroke="var(--ink)" strokeWidth="2" />
              {/* Gliding Monorail Car */}
              <motion.g
                animate={
                  motionPaused
                    ? undefined
                    : {
                        x: [-22, 34, -22],
                        y: [4, -2, 4],
                      }
                }
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x="86"
                  y="246"
                  width="34"
                  height="11"
                  rx="5.5"
                  fill="var(--ink)"
                  stroke="var(--paper)"
                  strokeWidth="1.2"
                />
                <rect x="92" y="249" width="6" height="4" rx="1" fill="var(--paper)" />
                <rect x="100" y="249" width="6" height="4" rx="1" fill="var(--paper)" />
                <rect x="108" y="249" width="6" height="4" rx="1" fill="var(--bauhaus-gold)" />
              </motion.g>
            </motion.g>

            {/* ── CITY 2 (CENTER): HONG KONG 香港 — Bank of China Geometric Tower & IFC ── */}
            <motion.g
              style={{
                ...(motionPaused ? {} : { x: midX, y: midY }),
                transformOrigin: "208px 220px",
              }}
              animate={{
                opacity: opacityFor("hk"),
                scale: scaleFor("hk"),
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Two IFC Tower (国际金融中心) */}
              <path
                d="M156 294 V134 L161 128 V122 H177 V128 L182 134 V294 Z"
                fill="var(--paper)"
                stroke="var(--ink)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line x1="165" y1="132" x2="165" y2="294" stroke="var(--ink)" strokeWidth="1.2" strokeOpacity="0.45" />
              <line x1="173" y1="132" x2="173" y2="294" stroke="var(--ink)" strokeWidth="1.2" strokeOpacity="0.45" />
              <path d="M156 174 H182 M156 218 H182 M156 258 H182" stroke="var(--ink)" strokeWidth="1.15" strokeOpacity="0.35" />

              {/* Bank of China Tower (中银大厦 — Iconic Bauhaus Triangular Facets!) */}
              <g>
                {/* Lower base prism */}
                <rect x="188" y="196" width="46" height="98" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.1" />
                {/* Mid-left prism */}
                <path d="M188 196 V142 L211 164 V196 Z" fill="var(--hover)" fillOpacity="0.62" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
                {/* Mid-right prism */}
                <path d="M211 196 V120 L234 142 V196 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
                {/* Upper sharp apex prism */}
                <path d="M211 120 L211 76 L234 102 V142 Z" fill="var(--hover)" fillOpacity="0.78" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
                {/* Signature I. M. Pei X-brace structural triangles */}
                <path
                  d="M188 294 L234 246 M234 294 L188 246 M188 246 L234 196 M234 246 L188 196 M188 196 L211 164 M211 196 L234 142 M211 142 L234 102"
                  stroke="var(--ink)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                {/* Vertical central spine */}
                <line x1="211" y1="76" x2="211" y2="294" stroke="var(--ink)" strokeWidth="1.9" />
              </g>

              {/* Harbour skyline filler tower */}
              <rect x="238" y="188" width="22" height="106" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.9" />
              <path d="M243 202 H255 M243 216 H255 M243 230 H255 M243 244 H255 M243 258 H255" stroke="var(--ink)" strokeWidth="1.3" strokeOpacity="0.5" />
            </motion.g>

            {/* ── CITY 3 (RIGHT): GUANGZHOU 广州 — Canton Tower (小蛮腰) & Pearl River Arch Bridge ── */}
            <motion.g
              style={{
                ...(motionPaused ? {} : { x: midX, y: midY }),
                transformOrigin: "306px 220px",
              }}
              animate={{
                opacity: opacityFor("gz"),
                scale: scaleFor("gz"),
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Pearl River Shell-Arch Bridge (猎德大桥 / 珠江桥) */}
              <path
                d="M254 294 Q326 226, 384 294"
                stroke="var(--ink)"
                strokeWidth="2.4"
                fill="var(--bauhaus-gold)"
                fillOpacity="0.22"
              />
              <path
                d="M286 294 L318 258 M306 294 L328 258 M326 294 L338 260 M346 294 L348 266"
                stroke="var(--ink)"
                strokeWidth="1.25"
                strokeOpacity="0.65"
              />

              {/* Canton Tower Hyperboloid Body (广州塔 · 小蛮腰) */}
              <path
                d="M292 104 C298 158, 297 196, 281 294 H331 C315 196, 314 158, 320 104 Z"
                fill="var(--paper)"
                stroke="var(--ink)"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              {/* Soft vermilion glow band at the waist */}
              <path
                d="M296 172 C297 184, 296 196, 294 206 H318 C316 196, 315 184, 316 172 Z"
                fill="var(--bauhaus-red)"
                fillOpacity="0.18"
              />
              {/* Parametric diagonal lattice mesh */}
              <path
                d="M294 122 L318 122 M296 146 L316 146 M297 174 L315 174 M294 204 L318 204 M289 236 L323 236 M285 268 L327 268"
                stroke="var(--ink)"
                strokeWidth="1.35"
                strokeOpacity="0.6"
              />
              <path
                d="M293 106 L328 292 M301 106 L316 292 M319 106 L284 292 M311 106 L296 292"
                stroke="var(--ink)"
                strokeWidth="1.35"
                strokeOpacity="0.72"
              />
              {/* Observation crown ring */}
              <ellipse cx="306" cy="104" rx="15" ry="4" fill="var(--bauhaus-gold)" stroke="var(--ink)" strokeWidth="1.8" />
            </motion.g>

            {/* ── FOREGROUND RIVER & HARBOUR (Uniting Yangtze, Victoria Harbour & Pearl River) ── */}
            <motion.g style={motionPaused ? undefined : { x: waterX, y: waterY }}>
              {/* Water wash */}
              <rect x="30" y="294" width="370" height="106" fill="var(--ink)" fillOpacity="0.065" />
              {/* Horizon shoreline */}
              <line x1="36" y1="294" x2="394" y2="294" stroke="var(--ink)" strokeWidth="2.2" />

              {/* Rhythmic cobalt waves */}
              <path
                d="M52 314 Q92 307, 132 314 T212 314 T292 314 T372 314"
                stroke="var(--ink)"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeOpacity="0.55"
              />
              <path
                d="M74 338 Q114 331, 154 338 T234 338 T314 338 T384 338"
                stroke="var(--ink)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
              <path
                d="M108 360 Q158 354, 208 360 T308 360"
                stroke="var(--ink)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />

              {/* Hong Kong Star Ferry (天星小轮) gently bobbing on the water */}
              <motion.g
                style={{ transformOrigin: "212px 322px" }}
                animate={{
                  opacity: opacityFor("hk"),
                  y: motionPaused ? 0 : [0, -2.8, 0],
                  rotate: motionPaused ? 0 : [-1.4, 1.4, -1.4],
                }}
                transition={{
                  opacity: { duration: 0.35 },
                  y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                {/* Upper cabin & roof */}
                <rect x="184" y="304" width="56" height="12" rx="2.5" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
                <rect x="196" y="297" width="32" height="7" rx="2" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
                {/* Classic porthole windows */}
                <circle cx="194" cy="310" r="2.1" fill="var(--ink)" />
                <circle cx="204" cy="310" r="2.1" fill="var(--ink)" />
                <circle cx="214" cy="310" r="2.1" fill="var(--ink)" />
                <circle cx="224" cy="310" r="2.1" fill="var(--ink)" />
                <circle cx="232" cy="310" r="2.1" fill="var(--ink)" />
                {/* Hull + Bauhaus vermilion waterline stripe */}
                <path
                  d="M174 316 H250 L242 329 H182 Z"
                  fill="var(--ink)"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M180 321 H244" stroke="var(--bauhaus-red)" strokeWidth="2.8" strokeLinecap="round" />
              </motion.g>
            </motion.g>
          </g>

          {/* Crisp main Bauhaus aperture ring */}
          <circle cx="215" cy="220" r="168" stroke="var(--ink)" strokeWidth="2.5" />

          {/* ── UNCLIPPED SKYLINE SPIRES BREAKING THE RIM FOR 3D PLAYFUL DEPTH ── */}
          {/* Hong Kong BoC twin spires */}
          <motion.g
            style={motionPaused ? undefined : { x: midX, y: midY }}
            animate={{ opacity: opacityFor("hk") }}
            transition={{ duration: 0.35 }}
          >
            <line x1="211" y1="78" x2="211" y2="42" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
            <line x1="221" y1="88" x2="221" y2="54" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="211" cy="40" r="2.6" fill="var(--ink)" />
          </motion.g>

          {/* Guangzhou Canton Tower mast & pulsing Bauhaus vermilion beacon */}
          <motion.g
            style={motionPaused ? undefined : { x: midX, y: midY }}
            animate={{ opacity: opacityFor("gz") }}
            transition={{ duration: 0.35 }}
          >
            <line x1="306" y1="100" x2="306" y2="36" stroke="var(--ink)" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="300" y1="68" x2="312" y2="68" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
            <motion.circle
              cx="306"
              cy="34"
              r="9.5"
              stroke="var(--bauhaus-red)"
              strokeWidth="1.5"
              animate={motionPaused ? { opacity: 0.35 } : { scale: [1, 1.55, 1], opacity: [0.55, 0, 0.55] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
              style={{ transformOrigin: "306px 34px" }}
            />
            <circle cx="306" cy="34" r="5.5" fill="var(--bauhaus-red)" stroke="var(--ink)" strokeWidth="1.7" />
          </motion.g>

          {/* Clean circular Chinese seal monogram (陈光) perched subtly on the outer rim */}
          <g>
            <circle cx="352" cy="346" r="23" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x="352"
              y="352"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="13.5"
              fontWeight="700"
              style={{ fontFamily: "var(--font-cjk)", letterSpacing: "0.06em" }}
            >
              陈光
            </text>
          </g>
        </svg>
      </button>

      {/* Interactive City Switcher Pills (重庆 · 香港 · 广州) */}
      <div className={styles.cityControls}>
        <div className={styles.cityPills} role="tablist" aria-label="Spotlight a city in the artwork">
          {CITIES.map((city) => {
            const active = activeCity === city.key;
            return (
              <button
                key={city.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.cityPill} ${active ? styles.cityPillActive : ""}`}
                onClick={() => setActiveCity(city.key)}
              >
                {city.zh ? (
                  <>
                    <span lang="zh">{city.zh}</span>
                    <span className={styles.cityPillEn}>{city.label}</span>
                  </>
                ) : (
                  <span>{city.label}</span>
                )}
              </button>
            );
          })}
        </div>
        <p className={styles.cityCaption}>{currentMeta.caption}</p>
      </div>
    </div>
  );
}
