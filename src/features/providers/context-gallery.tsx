"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "@/components/provider/lookup-dashboard.module.css";

const groups = [
  {
    label: "Maternal Health",
    frames: [
      {
        label: "History",
        file: "history-desktop-v3.webp",
        mobile: "history-mobile-v3.webp",
        description: "Review relevant medical and obstetric history informing pregnancy care.",
      },
      {
        label: "Weight",
        file: "weight-desktop-v3.webp",
        mobile: "weight-mobile-v3.webp",
        description: "Track maternal weight changes throughout the course of pregnancy.",
      },
      {
        label: "Observations",
        file: "observations-desktop-v3.webp",
        mobile: "observations-mobile-v3.webp",
        description: "Review maternal health observations recorded during the current pregnancy.",
      },
    ],
  },
  {
    label: "Fetal Growth",
    frames: [
      {
        label: "Dating",
        file: "dating-desktop.webp",
        mobile: "dating-mobile.webp",
        description: "Establish a consistent gestational timeline for fetal growth assessment.",
      },
      {
        label: "Biometry",
        file: "measurements-desktop.webp",
        mobile: "measurements-mobile.webp",
        description:
          "Examine individual ultrasound measurements contributing to estimated fetal weight.",
      },
      {
        label: "Trajectory",
        file: "trajectory-desktop.webp",
        mobile: "trajectory-mobile.webp",
        description: "Track changes in fetal growth across successive ultrasound examinations.",
      },
    ],
  },
] as const;

const galleryFrames = groups.flatMap(({ frames }, category) =>
  frames.map((frame, index) => ({ ...frame, category, index })),
);

export function ContextGallery() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const group = groups[groupIndex];
  return (
    <div className={styles.gallery}>
      <div className={styles.galleryGroups} role="group" aria-label="Observation category">
        {groups.map(({ label }, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={groupIndex === index}
            onClick={() => {
              if (index !== groupIndex) {
                setGroupIndex(index);
                setSelected(0);
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.galleryWindow} role="group" aria-label={group.label}>
        {galleryFrames.map((frame) => {
          const { label, file, category, index } = frame;
          const active = category === groupIndex && index === selected;
          const position = (index - selected + group.frames.length) % group.frames.length;
          return (
            <button
              type="button"
              key={label}
              className={styles.galleryFrame}
              data-center={active}
              data-inactive-group={category !== groupIndex}
              style={{ order: position === 2 ? -1 : position }}
              aria-label={label}
              aria-pressed={active}
              onClick={() => setSelected(index)}
            >
              <picture>
                <source
                  media={
                    file === "weight-desktop-v3.webp"
                      ? "(max-width: 760px) and (max-aspect-ratio: 59/100)"
                      : "(max-width: 760px)"
                  }
                  srcSet={`/media/provider-photos/maternal/${frame.mobile}`}
                />
                <Image
                  fill
                  sizes="(max-width: 760px) 93vw, 63vw"
                  src={`/media/provider-photos/maternal/${file}`}
                  alt=""
                />
              </picture>
            </button>
          );
        })}
      </div>
      <div className="journey-intro">
        <h3 className={`journey-intro-summary ${styles.galleryHeading}`}>
          The Maternal-Fetal Connection
        </h3>
      </div>
      <div className={styles.galleryTopics} role="group" aria-label={group.label + " frames"}>
        {group.frames.map(({ label }, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className={styles.galleryDescription} aria-live="polite" aria-atomic="true">
        <span key={group.frames[selected].label}>{group.frames[selected].description}</span>
      </p>
    </div>
  );
}
