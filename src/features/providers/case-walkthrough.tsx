"use client";

import { providerRoutes } from "@/content/providers/site";
import Image from "next/image";
import {
  type MotionValue,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import { StartReviewLink } from "./start-review-link";
import styles from "./case-walkthrough.module.css";

// Each path follows the visible photo edge, leaving space for the visit caption.
const puzzleEdges = [
  "M0 32 Q0 0 32 0 L133 0 Q165 0 165 32 L165 62.5 Q165 94.5 197 94.5 L308 94.5 Q340 94.5 340 62.5 L340 32 Q340 0 372 0 L968 0 Q1000 0 1000 32 L1000 568 Q1000 600 968 600 L852 600 Q820 600 820 568 L820 499.7 Q820 467.7 788 467.7 L672 467.7 Q640 467.7 640 499.7 L640 568 Q640 600 608 600 L319 600 Q287 600 287 568 L287 344 Q287 312 255 312 L32 312 Q0 312 0 280 Z",
  "M277 32 Q277 0 309 0 L968 0 Q1000 0 1000 32 L1000 240 Q1000 272 968 272 L912.3 272 Q880.3 272 880.3 304 L880.3 383 Q880.3 415 912.3 415 L968 415 Q1000 415 1000 447 L1000 568 Q1000 600 968 600 L702 600 Q670 600 670 568 L670 522.8 Q670 490.8 638 490.8 L437 490.8 Q405 490.8 405 522.8 L405 568 Q405 600 373 600 L32 600 Q0 600 0 568 L0 320 Q0 288 32 288 L245 288 Q277 288 277 256 Z",
  "M0 32 Q0 0 32 0 L681 0 Q713 0 713 32 L713 256 Q713 288 745 288 L968 288 Q1000 288 1000 320 L1000 568 Q1000 600 968 600 L692 600 Q660 600 660 568 L660 506 Q660 474 628 474 L488 474 Q456 474 456 506 L456 568 Q456 600 424 600 L32 600 Q0 600 0 568 L0 398 Q0 366 32 366 L83.5 366 Q115.5 366 115.5 334 L115.5 250 Q115.5 218 83.5 218 L32 218 Q0 218 0 186 Z",
  "M0 32 Q0 0 32 0 L588 0 Q620 0 620 32 L620 75.1 Q620 107.1 652 107.1 L783 107.1 Q815 107.1 815 75.1 L815 32 Q815 0 847 0 L968 0 Q1000 0 1000 32 L1000 280 Q1000 312 968 312 L742 312 Q710 312 710 344 L710 568 Q710 600 678 600 L32 600 Q0 600 0 568 L0 472 Q0 440 32 440 L106.6 440 Q138.6 440 138.6 408 L138.6 326 Q138.6 294 106.6 294 L32 294 Q0 294 0 262 Z",
];

const visits = [
  {
    title: "Establish the timeline",
    lines: ["Review the documented", "pregnancy dating and", "the selected visits."],
    image: "s06-01-timeline-desktop.webp",
    mobileImage: "s06-01-timeline-mobile.webp",
  },
  {
    title: "Compare the scans",
    lines: ["See the recorded", "estimates and the time", "between them."],
    image: "s06-02-scans-desktop.webp",
    mobileImage: "s06-02-scans-mobile.webp",
  },
  {
    title: "Consider the context",
    lines: ["Bring available maternal", "and fetal observations", "into the review."],
    image: "s06-03-context-desktop.webp",
    mobileImage: "s06-03-context-mobile.webp",
  },
  {
    title: "Inspect the evidence",
    lines: ["Open the source records", "and identify information", "that still needs review."],
    image: "s06-04-evidence-desktop.webp",
    mobileImage: "s06-04-evidence-mobile.webp",
  },
];

function ProgressSegment({ position, index }: { position: MotionValue<number>; index: number }) {
  const fill = useTransform(position, [index, index + 1], [0, 1]);
  return (
    <div>
      <m.i style={{ scaleX: fill }} />
    </div>
  );
}

export function CaseWalkthrough() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const reduceMotion = useReducedMotion();
  const openingDistance = 9;
  const frameDistance = 50;
  const totalDistance = openingDistance + visits.length * frameDistance;
  const openingEnd = openingDistance / totalDistance;
  const framePosition = useTransform(
    scrollYProgress,
    (value) => (value * totalDistance - openingDistance) / frameDistance,
  );
  const endScale = 0.925;
  const scale = useTransform(scrollYProgress, [0, openingEnd], [1, endScale]);
  const frameProgress = useTransform(framePosition, (value) => {
    const position = Math.max(0, value);
    const frameIndex = Math.min(Math.floor(position), visits.length - 1);
    return Math.min(1, position - frameIndex);
  });
  const imageScale = useTransform(frameProgress, [0, 1], [1, 1 / endScale]);
  const captionY = useTransform(frameProgress, [0, 1], [0, -16]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(framePosition, "change", (value) =>
    setActive(Math.min(visits.length, 1 + Math.floor(value))),
  );
  return (
    <section id="case-walkthrough" className={styles.story} aria-labelledby="walkthrough-heading">
      <div
        className={styles.track}
        ref={track}
        style={{ minHeight: reduceMotion ? undefined : `${100 + totalDistance}svh` }}
      >
        <div className={styles.stage}>
          <header className={styles.opening} data-active={active === 0}>
            <m.div className={styles.openingContent} style={{ scale: reduceMotion ? 1 : scale }}>
              <h2 id="walkthrough-heading">
                ODRISC in a consultation
                <br />
                Walk through a follow-up appointment.
              </h2>
              <StartReviewLink label="See the Intelligence" href={`${providerRoutes.platform}#maternal-intelligence`} />
            </m.div>
          </header>

          <ol className={styles.scenes}>
            {visits.map((visit, index) => (
              <li key={visit.title} data-active={index + 1 === active}>
                <div
                  className={styles.picture}
                  style={{
                    maskImage: `url("data:image/svg+xml,${encodeURIComponent(
                      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="${puzzleEdges[index]}"/></svg>`,
                    )}")`,
                  }}
                >
                  <m.div className={styles.photo} style={{ scale: reduceMotion ? 1 : imageScale }}>
                    <picture>
                      {visit.mobileImage && (
                        <source
                          media="(max-width: 760px)"
                          srcSet={`/media/provider-photos/clinical/${visit.mobileImage}`}
                        />
                      )}
                      <Image
                        fill
                        src={`/media/provider-photos/clinical/${visit.image}`}
                        alt=""
                        sizes="(max-width: 700px) 90vw, 65vw"
                      />
                    </picture>
                  </m.div>
                </div>
                <m.div className={styles.caption} style={{ y: reduceMotion ? 0 : captionY }}>
                  <h3>{visit.title}</h3>
                  <div className={styles.description}>
                    {visit.lines.map((line) => (
                      <span key={line}>{line} </span>
                    ))}
                  </div>
                </m.div>
              </li>
            ))}
          </ol>
          <div className={styles.progress} data-active={active > 0} aria-hidden="true">
            {visits.map((visit, index) => (
              <ProgressSegment key={visit.title} position={framePosition} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
