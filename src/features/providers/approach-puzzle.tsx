"use client";

import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform } from "motion/react";
import styles from "@/components/provider/provider.module.css";

// Scroll percentage when each square begins, before the horizontal mirror.
// Stagger the centre, bottom and outer edges independently so waves overlap.
const arrivals = [
  [null, null, null, null, null, null, null, 48],
  [null, null, null, 62, 55, 39, 29, 31],
  [null, null, null, 71, 21, 2, 69, 15],
  [32, null, 14, 6, 46, 58, 42, 64],
  [16, 23, 37, 24, 10, 50, 73, 34],
];

function ease(progress: number, start: number, duration: number) {
  const t = Math.min(1, Math.max(0, (progress - start) / duration));
  return t * t * (3 - 2 * t);
}

// A corner rounds out on an exposed square and curves inward where
// diagonal neighbours meet. Side neighbours close their seam locally.
function assembly(progress: number) {
  const sizes = arrivals.map(row => row.map(start =>
    start === null ? 0 : ease(progress * 100, start, 11),
  ));
  const paths: string[] = [];
  sizes.forEach((row, j) => row.forEach((size, i) => {
    if (!size) {
      return;
    }
    const x = 100 * i + 50;
    const y = 100 * j + 6;
    const half = 50 * size;
    const bleed = 26 * ease(size, 0.85, 0.15);
    const bottom = j === 4 ? bleed : 0;
    const side = i === 0 || i === 7 ? bleed : 0;
    const r = 26 * size;
    paths.push(`M${x - half + r - (i === 0 ? side : 0)} ${y - half} h${48 * size + side} q${r} 0 ${r} ${r}
      v${48 * size + bottom} q0 ${r} ${-r} ${r} h${-48 * size - side} q${-r} 0 ${-r} ${-r}
      v${-48 * size - bottom} q0 ${-r} ${r} ${-r}Z`);

    for (const dx of [-1, 1]) {
      for (const dy of [-1, 1]) {
        const across = row[i + dx] ?? 0;
        const vertical = sizes[j + dy]?.[i] ?? 0;
        const diagonal = sizes[j + dy]?.[i + dx] ?? 0;
        const join = ease(Math.min(size, Math.max(across, vertical, diagonal)), 0.55, 0.45);
        if (!join) {
          continue;
        }
        // Rotate the same clockwise patch into each of the four corners.
        const point = (u: number, v: number) =>
          dx === dy ? `${x + dx * u} ${y + dy * v}` : `${x + dx * v} ${y + dy * u}`;
        const inner = half - r;
        const tip = half - r * (1 - join) / 2;
        paths.push(`M${point(inner, inner)} L${point(half, inner)}
          Q${point(half, tip)} ${point(tip, tip)}
          Q${point(tip, half)} ${point(inner, half)}Z`);
        if (diagonal && dy === 1) {
          const curve = 26 * ease(Math.min(size, diagonal), 0.89, 0.11);
          paths.push(`M${point(50 - curve, 50)} L${point(50, 50 - curve)}
            Q${point(50, 50)} ${point(50 + curve, 50)}
            L${point(50, 50 + curve)} Q${point(50, 50)} ${point(50 - curve, 50)}Z`);
        }
      }
    }
  }));
  return paths.join(" ") || "M0 456";
}

export function ApproachPuzzle({ children, photo }: { children: ReactNode; photo: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const outline = useTransform(() => assembly(scrollYProgress.get()));
  const opacity = useTransform(() => 1 - ease(scrollYProgress.get(), 0.04, 0.33));
  const heroY = useTransform(() => -72 * (1 - opacity.get()));
  const visibility = useTransform(() => opacity.get() === 0 ? "hidden" as const : "visible" as const);
  const scale = useTransform(() => 1 + 0.085 * ease(scrollYProgress.get(), 0, 0.94));
  const baseY = useTransform(() => (1 - ease(scrollYProgress.get(), 0, 0.3)) * 100 + "%");
  const accentScale = useTransform(() => ease(scrollYProgress.get(), 0.8, 0.14));
  const titleOpacity = useTransform(() => ease(scrollYProgress.get(), 0.83, 0.08));
  const titleY = useTransform(() => 36 * (1 - titleOpacity.get()));
  const principlesOpacity = useTransform(() => ease(scrollYProgress.get(), 0.91, 0.08));
  const principlesY = useTransform(() => 36 * (1 - principlesOpacity.get()));

  return (
    <div className={styles.approachTrack} ref={track}>
      <div className={styles.approachStage}>
        <section className={styles.approachHero} aria-labelledby="approach-heading">
          <m.div className={styles.approachPhoto} style={{ scale }}>{photo}</m.div>
          <m.div className={styles.approachContent} style={{ opacity, y: heroY, visibility }}>
            {children}
          </m.div>
        </section>
        <div className={styles.approachPuzzle}>
          <m.div className={styles.approachPieces} style={{ y: baseY }} aria-hidden="true">
            <svg viewBox="0 0 800 456" preserveAspectRatio="none" aria-hidden="true">
              <g transform="translate(800 0) scale(-1 1)">
                <m.path fill="var(--coral-wash)" d={outline} />
                <m.path style={{ scale: accentScale, originX: 0.5, originY: 0.5 }} fill="var(--dusty-pink)" d="M126 156 H174
                  Q200 156 200 182 V230 Q200 256 226 256 H274 Q300 256 300 282
                  V330 Q300 356 274 356 H226 Q200 356 200 330 V282 Q200 256 174 256
                  H126 Q100 256 100 230 V182 Q100 156 126 156 Z" />
              </g>
            </svg>
          </m.div>
          <m.div className={styles.approachMessage} style={{ opacity: titleOpacity, y: titleY }}>
            <h2>
              <span>Clinical intelligence</span>{" "}
              <span>grounded in evidence and</span>{" "}
              <span>guided by your judgement.</span>
            </h2>
            <p>OUR CLINICAL SUPPORT</p>
          </m.div>
          <m.div className={styles.approachPrinciples} style={{ opacity: principlesOpacity, y: principlesY }}>
            {["Traceability", "Transparency", "Clinical Oversight"].map((label) => (
              <div className={styles.featureLabel} key={label}>
                <h3>{label}</h3>
              </div>
            ))}
          </m.div>
        </div>
      </div>
    </div>
  );
}
