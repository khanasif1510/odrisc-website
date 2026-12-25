import type { ReactNode } from "react";
import styles from "@/components/provider/provider.module.css";

export function FeatureStack({
  title,
  description,
  fetal = false,
  children,
}: {
  title: string;
  description: string;
  fetal?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={fetal ? "pregnancy-in-view" : "maternal-intelligence"}
      className={styles.featureGroup}
      data-fetal={fetal || undefined}
    >
      <header className={styles.experiencesIntro}>
        <h2>{title}</h2>
        <p>{description}</p>
      </header>
      <div id={fetal ? "pregnancy-dating" : undefined} className={styles.featureList}>
        {children}
      </div>
    </div>
  );
}
