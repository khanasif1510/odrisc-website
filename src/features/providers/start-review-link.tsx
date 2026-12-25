import { ArrowRight } from "lucide-react";
import Image from "next/image";
import styles from "@/components/provider/lookup-dashboard.module.css";

export function StartReviewLink({
  label,
  href = "#clinical-workspace",
  className = "",
}: {
  label: string;
  href?: string;
  className?: string;
}) {
  return (
    <a className={`section-seven-about-action ${styles.reviewLink} ${className}`} href={href}>
      <span className="section-seven-about-button">{label}</span>
      <span className="section-seven-about-icon" aria-hidden="true">
        <Image
          className="section-seven-about-icon-image"
          src="/brand/website-icon.svg"
          alt=""
          width={86}
          height={62}
        />
      </span>
      <ArrowRight className={styles.reviewArrow} size="1.25em" aria-hidden="true" />
    </a>
  );
}
