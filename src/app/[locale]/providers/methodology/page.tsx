import { ClosingHeading } from "@/components/rising-heading";
import { StartReviewLink } from "@/features/providers/start-review-link";
import {
  ConnectedGrowth,
  CustomisedGrowthReference,
  FetalCirculation,
  FetalGrowthTrajectory,
  GestationalWeightDynamics,
  IntervalGrowthDynamics,
  PregnancyDating,
  StatisticalGrowthAssessment,
  UltrasoundBiometry,
  WhoStandardisedReference,
} from "@/features/providers/pregnancy-dating";
import { ClinicalEvidence } from "@/features/providers/clinical-evidence";
import { ApproachPuzzle } from "@/features/providers/approach-puzzle";
import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "@/components/provider/provider.module.css";
import { providerRoutes } from "@/content/providers/site";
import { ProviderShell, providerLocale } from "../_components/provider-shell";

export const metadata: Metadata = {
  title: "Clinical approach and evidence | ODRISC",
  robots: { index: false, follow: false },
};

export default async function MethodologyPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const locale = await providerLocale(params);
  const image = { alt: "", fill: true, sizes: "100vw", loading: "eager" } as const;
  const { props: team } = getImageProps({
    ...image,
    src: "/media/clinical-approach-desktop-blush.webp",
  });
  return (
    <ProviderShell locale={locale} homepage>
      <ApproachPuzzle
        photo={
          <picture>
            <img {...team} alt="" fetchPriority="high" />
          </picture>
        }
      >
        <h1 id="approach-heading">Understand the evidence behind each assessment</h1>
        <p>
          ODRISC is being developed to support clinical review through documented observations,
          published growth references and transparent calculations.
        </p>
        <a className={styles.approachDemo} href={providerRoutes.demo}>
          Request a Demo <ArrowUpRight aria-hidden="true" size={20} />
        </a>
      </ApproachPuzzle>
      <ClinicalEvidence
        dating={<PregnancyDating />}
        biometry={<UltrasoundBiometry />}
        trajectory={<FetalGrowthTrajectory />}
        assessment={<StatisticalGrowthAssessment />}
        interval={<IntervalGrowthDynamics />}
        reference={<WhoStandardisedReference />}
        customised={<CustomisedGrowthReference />}
        weight={<GestationalWeightDynamics />}
        connected={<ConnectedGrowth />}
        circulation={<FetalCirculation />}
      >
        <section
          id="clinical-support"
          className={`${styles.experiencesSection} ${styles.approachClosing}`}
          aria-label="Clinical assessment support"
        >
          <div className={styles.practiceDemo}>
            <p>
              Diagnosis, interpretation and management remain the responsibility of the treating
              clinician
            </p>
            <ClosingHeading>Designed to support clinical assessment</ClosingHeading>
            <StartReviewLink label="Request a Demo" href={providerRoutes.demo} />
          </div>
        </section>
      </ClinicalEvidence>
    </ProviderShell>
  );
}
