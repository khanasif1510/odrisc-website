"use client";

import { m, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import styles from "./rising-heading.module.css";

function RisingWord({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.25 + index * 0.02;
  const y = useTransform(progress, [start, start + 0.14], ["115%", "0%"], {
    ease: (t) => t * t * (3 - 2 * t),
  });
  return (
    <span className={styles.headingReveal}>
      <m.span style={{ y }}>{word}</m.span>
    </span>
  );
}

export function RisingHeading({
  children,
  progress,
  headingRef,
}: {
  children: string;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  progress: MotionValue<number>;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <h2 ref={headingRef} aria-label={children}>
      {reducedMotion
        ? children
        : children.split(" ").map((word, index) => (
            <span key={index} aria-hidden="true">
              {index > 0 && " "}
              <RisingWord word={word} index={index} progress={progress} />
            </span>
          ))}
    </h2>
  );
}

export function ClosingHeading({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  // Match the reveal window of the taller puzzle frame for a standalone heading.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 165%", "start -95%"] });
  return (
    <RisingHeading headingRef={ref} progress={scrollYProgress}>
      {children}
    </RisingHeading>
  );
}
