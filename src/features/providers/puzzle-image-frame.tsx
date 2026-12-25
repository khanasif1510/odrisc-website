"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { RisingHeading } from "@/components/rising-heading";
import { StartReviewLink } from "./start-review-link";
import { providerRoutes } from "@/content/providers/site";
import { roundedOutline } from "./puzzle-outline";
import styles from "./puzzle-image-frame.module.css";

// SVG user units are CSS pixels, with 96 pixels per inch.
const tileSize = (6 * 96) / 2.54;

// The lower edge stays in place while the upper tiles assemble.
const lowerOutline = `
  M0 -.25 H1 V.91 Q1 .95 .965 .95 H.84 Q.805 .95 .805 .91
  V.83 Q.805 .79 .77 .79 H.705 Q.67 .79 .67 .83
  V.96 Q.67 1 .635 1 H.45 Q.415 1 .415 .96
  V.92 Q.415 .88 .38 .88 H.31 Q.275 .88 .275 .92
  V.935 Q.275 .975 .24 .975 H.035 Q0 .975 0 .935 Z
`;

function revealPath(width: number, height: number, progress: number) {
  if (!width || !height) {
    return "M0 0Z";
  }
  const base = height / 2;
  // A centred 160dvh frame has 30dvh of clearance above and below the viewport.
  const side = Math.min(tileSize, width / 2, height * 0.15);
  const columns = Math.floor(width / side);
  const left = (width - columns * side) / 2;
  const rows = Math.ceil(base / side);
  const radius = side * 0.2;
  const xs = Array.from({ length: columns + 1 }, (_, i) => left + i * side);
  xs[0] = 0;
  xs[columns] = width;
  const spans = Array.from({ length: columns }, (): [number, number][] => [[base, height]]);
  const first = Math.floor(columns * 0.32);
  const offsets = Array.from({ length: columns }, (_, column) => {
    const centre = (column + 0.5) / columns;
    if (column === first || (centre >= 0.18 && centre < 0.49)) {
      return 0;
    }
    if (centre < 0.18) {
      return side * 0.48;
    }
    if (centre >= 0.72 && centre < 0.89) {
      return side * 0.24;
    }
    return side * (centre < 0.72 ? 0.8 : 0.62);
  });
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const index = row * columns + column;
      const y = row * side + offsets[column];
      // Merge short strips at the midpoint into the tile directly above.
      if (y >= base || (row > 0 && base - y < side / 2)) {
        continue;
      }
      const scatter = ((column * 7 + row * 11) % 17) / 17;
      const firstStart = 0.025;
      const delay = index === first ? 0 : 0.045 + (row * side) / (2 * height) + scatter * 0.19;
      const bottom = base - (y + side) < side / 2 ? base : (row + 1) * side + offsets[column];
      // Finish tiles behind the heading before the text scrolls into view.
      const start = firstStart + delay * 0.75;
      const revealAt = bottom > height * 0.35 ? Math.min(start, 0.18 + scatter * 0.03) : start;
      if (progress < revealAt) {
        continue;
      }

      spans[column].push([y, bottom]);
    }
  }
  return roundedOutline(xs, spans, radius);
}

const heading = "Know what supports the view";

export function PuzzleImageFrame() {
  const frame = useRef<HTMLDivElement>(null);
  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.width && contentRect.height) {
        setSize({ width: contentRect.width, height: contentRect.height });
      }
    });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);
  const clipId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const reducedMotion = useReducedMotion();
  const reveal = useTransform(scrollYProgress, (value) =>
    revealPath(width, height, reducedMotion ? 1 : value),
  );
  return (
    <div className={styles.track}>
      <div ref={frame} className={styles.frame}>
        <svg aria-hidden="true" width="0" height="0" className={styles.definitions}>
          <defs>
            <clipPath id={`${clipId}-outline`} clipPathUnits="objectBoundingBox">
              <path d={lowerOutline} transform="translate(0 .2) scale(1 .8)" />
            </clipPath>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <m.path d={reveal} />
            </clipPath>
          </defs>
        </svg>
        <div className={styles.outline} style={{ clipPath: `url(#${clipId}-outline)` }}>
          <div className={styles.surface} style={{ clipPath: `url(#${clipId})` }}>
            <div className={styles.copy}>
              <p>
                Transparent clinical evidence, traceable calculations and clinician-led
                decision-making.
              </p>
              <RisingHeading progress={scrollYProgress}>{heading}</RisingHeading>
              <StartReviewLink
                className={styles.approach}
                href={providerRoutes.approach}
                label="Read the clinical approach"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
