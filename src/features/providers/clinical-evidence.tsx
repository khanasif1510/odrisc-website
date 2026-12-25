"use client";

import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./clinical-evidence.module.css";

const growthTopics = [
  "Pregnancy Dating",
  "Fetal Biometry",
  "Growth Trajectory",
  "Growth Distribution",
  "Growth Velocity",
];
const assessmentTopics = [
  "Reference Weight",
  "Maternal Weight",
  "Maternal–Fetal Matrix",
  "Doppler Assessment",
];

function useRise(progress: MotionValue<number>, index: number) {
  const start = index * 0.1;
  const leave = 1 + index * 0.22;
  const range = [start, start + 0.38, leave, leave + 0.34];
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [44, 0, 0, -44]);
  return { opacity, y };
}

function useSectionExit(startAtMidpoint = false) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: startAtMidpoint ? ["center start", "center -24%"] : ["end 33.33%", "end 9.33%"],
  });
  return { ref, progress: scrollYProgress };
}

export function ClinicalEvidence({
  dating,
  biometry,
  trajectory,
  assessment,
  interval,
  reference,
  customised,
  weight,
  connected,
  circulation,
  children,
}: {
  dating: ReactNode;
  biometry: ReactNode;
  trajectory: ReactNode;
  assessment: ReactNode;
  interval: ReactNode;
  reference: ReactNode;
  customised: ReactNode;
  weight: ReactNode;
  connected: ReactNode;
  circulation: ReactNode;
  children: ReactNode;
}) {
  const copy = useRef<HTMLDivElement>(null);
  const { scrollYProgress: entry } = useScroll({
    target: copy,
    // The last stagger ends at 68% progress, just inside the lower third.
    offset: ["center end", "center 51%"],
  });
  // Keep the group centered for 13vh of scrolling.
  const { scrollYProgress: hold } = useScroll({
    target: copy,
    offset: ["center 50%", "center 37%"],
  });
  const y = useTransform(hold, [0, 1], ["0vh", "13vh"]);
  const { scrollYProgress: exit } = useScroll({
    target: copy,
    // Account for the 13vh translation so the visible center exits at 33.33%.
    offset: ["center 20.33%", "center -3.67%"],
  });
  const { ref: datingSection, progress: datingExit } = useSectionExit();
  const { ref: biometrySection, progress: biometryExit } = useSectionExit();
  const { ref: trajectorySection, progress: trajectoryExit } = useSectionExit();
  const { ref: assessmentSection, progress: assessmentExit } = useSectionExit();
  const { ref: intervalSection, progress: intervalExit } = useSectionExit();
  const { ref: referenceSection, progress: referenceExit } = useSectionExit();
  const { ref: customisedSection, progress: customisedExit } = useSectionExit();
  const { ref: weightSection, progress: weightExit } = useSectionExit();
  const { ref: connectedSection, progress: connectedExit } = useSectionExit();
  const { ref: circulationSection, progress: circulationExit } = useSectionExit(true);
  const phase = useTransform(
    () =>
      exit.get() +
      datingExit.get() +
      biometryExit.get() +
      trajectoryExit.get() +
      assessmentExit.get() +
      intervalExit.get() +
      referenceExit.get() +
      customisedExit.get() +
      weightExit.get() +
      connectedExit.get() +
      circulationExit.get(),
  );
  const backgroundColor = useTransform(
    phase,
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    [
      "#ffecee",
      "#ccbdbe",
      "#ffecee",
      "#ccbdbe",
      "#ffecee",
      "#ccbdbe",
      "#ffecee",
      "#ccbdbe",
      "#ffecee",
      "#ccbdbe",
      "#ffecee",
      "#ffffff",
    ],
  );
  const progress = useTransform(() => entry.get() + exit.get());
  const heading = useRise(progress, 0);
  const description = useRise(progress, 1);
  const growthRow = useRise(progress, 2);
  const assessmentRow = useRise(progress, 3);

  return (
    <m.div style={{ backgroundColor }}>
      <section className={styles.evidence} aria-labelledby="evidence-heading">
        <m.div ref={copy} className={styles.copy} style={{ y }}>
          <m.h2 id="evidence-heading" style={heading}>
            Built on established clinical evidence
          </m.h2>
          <m.p style={description}>
            ODRISC brings maternal observations, fetal measurements and published growth references
            together through transparent calculations, helping clinicians understand how pregnancy
            progresses and what informs each assessment.
          </m.p>
          <m.ul className={styles.mobileTopics} aria-label="Growth and assessment topics" style={growthRow}>
            {[...growthTopics, ...assessmentTopics].map((name) => (
              <li key={name}>{name}</li>
            ))}
          </m.ul>
          <m.ul aria-label="Growth topics" style={growthRow}>
            {growthTopics.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </m.ul>
          <m.ul aria-label="Assessment topics" style={assessmentRow}>
            {assessmentTopics.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </m.ul>
        </m.div>
      </section>
      <div ref={datingSection}>{dating}</div>
      <div ref={biometrySection}>{biometry}</div>
      <div ref={trajectorySection}>{trajectory}</div>
      <div ref={assessmentSection}>{assessment}</div>
      <div ref={intervalSection}>{interval}</div>
      <div ref={referenceSection}>{reference}</div>
      <div ref={customisedSection}>{customised}</div>
      <div ref={weightSection}>{weight}</div>
      <div ref={connectedSection}>{connected}</div>
      <div ref={circulationSection}>{circulation}</div>
      {children}
    </m.div>
  );
}
