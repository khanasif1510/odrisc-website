"use client";

import { m, type MotionStyle, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "@/components/provider/provider.module.css";

export function PlatformHero({ children, photo }: { children: ReactNode; photo: ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start start", "end end"],
  });
  const remaining = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const copyProgress = useTransform(scrollYProgress, [0, 0.48], [0, 1]);
  const smoothCopyProgress = useSpring(copyProgress, {
    damping: 28,
    mass: 0.35,
    stiffness: 75,
  });
  const rise = useTransform(smoothCopyProgress, [0, 1], ["0vh", "-80vh"]);
  const opacity = useTransform(smoothCopyProgress, [0, 0.9, 1], [1, 1, 0]);

  return (
    <section ref={stage} className={styles.hero} aria-label="Clinical platform">
      <div className={styles.heroGrid}>
        <m.div
          className={styles.heroCopy}
          style={{ "--rise": rise, "--copy-opacity": opacity } as MotionStyle}
        >
          {children}
        </m.div>
        <m.div className={styles.heroImage} style={{ "--remaining": remaining } as MotionStyle}>
          {photo}
        </m.div>
      </div>
    </section>
  );
}
