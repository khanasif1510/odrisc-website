"use client";

import { useEffect, useRef, useState } from "react";
import {
  m,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  StoryFrameVisual,
  matrixFrames,
  ScrollingStoryFrames,
} from "@/components/patient/connected-pregnancy-journey";
import styles from "@/components/provider/provider.module.css";

const topics = [
  [
    "Maternal Velocity",
    "Track the rate of maternal weight change across pregnancy to understand progression between successive recorded measurements.",
  ],
  [
    "Fetal Velocity",
    "Assess the rate of estimated fetal weight change between ultrasound scans to understand the pace of growth.",
  ],
  [
    "Percentile Shift",
    "Follow changes in fetal weight percentile across successive scans to identify shifts in relative growth position.",
  ],
  [
    "Growth Difference",
    "Compare estimated fetal weight gain against reference median growth over the same interval to understand differences in progression.",
  ],
] as const;

export function MatrixStory() {
  const ref = useRef<HTMLElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [pinned, setPinned] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ["start 95%", "start 15%"] });
  const approach = useSpring(entry, { damping: 26, mass: 0.3, stiffness: 82 });
  const scale = useTransform(approach, [0, 1], [0.9, 1]);
  const borderRadius = useTransform(approach, [0, 1], ["37.4px", "0px"]);
  useEffect(() => {
    const query = matchMedia("(min-height: 621px) and (prefers-reduced-motion: no-preference)");
    const compact = matchMedia("(max-width: 1000px)");
    const update = () => {
      setPinned(query.matches);
      setMobile(compact.matches);
    };
    update();
    query.addEventListener("change", update);
    compact.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      compact.removeEventListener("change", update);
    };
  }, []);
  // Match the incoming image's transition window in ScrollingStoryLayer.
  const step = useTransform(scrollYProgress, [0.125, 0.255, 0.375, 0.505, 0.625, 0.755], [0, 1, 1, 2, 2, 3]);
  const track = useRef<HTMLDivElement>(null);
  const offsets = useMotionValue<number[]>([]);
  useEffect(() => {
    const row = track.current;
    if (!row) {return;}
    const labels = Array.from(row.children);
    const observer = new ResizeObserver(() => {
      const gap = parseFloat(getComputedStyle(row).columnGap);
      let start = 0;
      offsets.set(labels.map(label => {
        const offset = start;
        start += parseFloat(getComputedStyle(label).width) + gap;
        return offset;
      }));
    });
    labels.forEach(label => observer.observe(label));
    return () => observer.disconnect();
  }, [pinned, offsets]);
  const x = useTransform(() => {
    const position = step.get();
    const starts = offsets.get();
    const index = Math.floor(position);
    const from = starts[index] ?? 0;
    const to = starts[index + 1] ?? from;
    return -from - (to - from) * (position - index);
  });
  const opacity = useTransform(step, value => Math.abs(1 - 2 * (value % 1)));
  useMotionValueEvent(step, "change", value => setScrollIndex(Math.round(value)));

  return (
    <section id="maternal-fetal-matrix" ref={ref} className={styles.matrixStory}>
      {!pinned ? (
        <div className={styles.matrixStatic}>
          <h3>Bringing Two Trajectories into One Timeline</h3>
          {topics.map(([title, description], index) => (
            <div key={title} className={styles.matrixPanel}>
              <div className={styles.matrixImage}>
                <StoryFrameVisual frame={matrixFrames[index]} mobile={mobile} />
              </div>
              <div className={styles.matrixCopy}>
                <span className={styles.matrixLabel}>{title}</span>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <m.div className={styles.matrixPanel} style={{ scale, borderRadius }}>
          <m.div
            className={styles.matrixImage}
            style={{
              borderTopRightRadius: borderRadius,
              borderBottomRightRadius: borderRadius,
              ...{ "--matrix-step": step },
            }}
          >
            <ScrollingStoryFrames frames={matrixFrames} mobile={mobile} progress={scrollYProgress} />
          </m.div>
          <div className={styles.matrixCopy}>
            <h3>Bringing Two Trajectories into One Timeline</h3>
            <div className={styles.matrixWindow}>
              <m.div ref={track} className={styles.matrixButtons} role="group" aria-label="Matrix measures"
                style={{ x }}
              >
                {topics.map(([title], index) => (
                  <span key={title} className={styles.matrixLabel} aria-current={scrollIndex === index ? "step" : undefined}>
                    {title}
                  </span>
                ))}
              </m.div>
            </div>
            <m.p aria-live="polite" style={{ opacity }}>
              {topics[scrollIndex][1]}
            </m.p>
          </div>
        </m.div>
      )}
    </section>
  );
}
