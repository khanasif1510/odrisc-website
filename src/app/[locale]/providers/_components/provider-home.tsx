import { StartReviewLink } from "@/features/providers/start-review-link";
import discussion from "@/features/providers/discussion-questions.module.css";
import { MatrixStory } from "@/features/providers/matrix-story";
import { ClosingHeading } from "@/components/rising-heading";
import { FeatureStack } from "@/features/providers/maternal-features";
import { PlatformHero } from "@/features/providers/platform-hero";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "@/components/provider/provider.module.css";
import { providerRoutes, providerStatus } from "@/content/providers/site";

const reviewSteps = [
  [
    "How is the pregnancy timeline established?",
    "Establish a consistent gestational age baseline using documented pregnancy dating information and supporting clinical evidence.",
  ],
  [
    "How are clinical records organised?",
    "Bring maternal history, ultrasound measurements and relevant clinical observations together within a structured pregnancy timeline.",
  ],
  [
    "How is fetal growth assessed?",
    "Review estimated fetal weight across successive scans against established growth references to understand individual growth trajectories.",
  ],
  [
    "How is the pace of growth evaluated?",
    "Compare estimated fetal weight changes between ultrasound examinations, accounting for the actual interval between successive scans.",
  ],
  [
    "How is maternal health connected to fetal growth?",
    "Review maternal weight progression alongside fetal growth trends to understand both trajectories within the same pregnancy timeline.",
  ],
  [
    "How are clinical findings interpreted?",
    "Examine recorded observations, calculated results and supporting clinical references to inform your independent assessment and clinical judgement.",
  ],
  [
    "How are findings communicated to patients?",
    "Use visual growth trajectories and structured observations to explain pregnancy progression, address concerns and discuss appropriate next steps.",
  ],
] as const;

function ClinicalReview() {
  return (
    <section className={`${styles.clinicalReview} ${discussion.questions}`} aria-labelledby="clinical-review">
      <h2 id="clinical-review">From pregnancy records to clinical review</h2>
      {reviewSteps.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <i aria-hidden="true" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}

function MaternalFeature({
  title,
  category,
  image,
  mobileImage,
  mobileMaxWidth = 900,
  objectPosition,
  alt,
  children,
}: {
  title: string;
  category: string;
  image: string;
  mobileImage?: string;
  mobileMaxWidth?: number;
  objectPosition?: string;
  alt: string;
  children: React.ReactNode;
}) {
  return (
    <article>
      <header className={styles.featureLabel}>
        <h3>{title}</h3>
        <span>{category}</span>
      </header>
      <div className={styles.featureLayout}>
        <div className={styles.featureCopy}>{children}</div>
        <div className={styles.featureFrame}>
          <picture>
            {mobileImage && (
              <source media={`(max-width: ${mobileMaxWidth}px)`} srcSet={mobileImage} />
            )}
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 900px) 100vw, 54vw"
              style={{ objectPosition }}
            />
          </picture>
        </div>
      </div>
    </article>
  );
}

export function ProviderPlatformOverview() {
  return (
    <>
      <PlatformHero
        photo={
          <picture>
            <source media="(orientation: portrait)" srcSet="/media/platform-hero-mobile.webp" />
            <Image
              src="/media/platform-hero-desktop.webp"
              alt="A clinician and a pregnant woman reviewing an ultrasound and growth chart on a tablet"
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
        }
      >
        <span className={styles.kicker}>THE ODRISC PLATFORM</span>
        <h1>
          <span>Maternal health.</span> <span>Fetal health.</span>{" "}
          <span>One connected clinical view.</span>
        </h1>
        <p>
          ODRISC is a maternal–fetal intelligence platform designed to organise pregnancy
          information, follow maternal health and fetal growth across time, and support clinicians
          in reviewing the evolving pregnancy with greater context.
        </p>
        <div className={styles.actions}>
          <a className={`button-lift ${styles.primary}`} href="#maternal-intelligence">
            Maternal Intelligence <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className={`button-lift ${styles.secondary}`} href="#pregnancy-in-view">
            Fetal Growth Intelligence <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </PlatformHero>
      <section className={`${styles.section} ${styles.experiencesSection}`}>
        <FeatureStack
          title="Maternal Health Intelligence"
          description="Supporting maternal health between antenatal visits."
        >
          <MaternalFeature
            title="ODRISC RAS TEST"
            category="Metabolic Risk"
            image="/media/platform-ras-test-desktop.webp"
            mobileImage="/media/platform-ras-test-mobile.webp"
            objectPosition="50% 20%"
            alt="A pregnant woman using a tablet"
          >
            <h4>Understand gestational diabetes risk through individual maternal factors</h4>
            <p>
              Build a structured understanding of maternal risk factors, helping you discuss
              gestational diabetes risk, appropriate screening and preventive health measures
              with your patients.
            </p>
            <ul>
              <li>
                <strong>Identify individual risk factors</strong> through a structured assessment
                of relevant maternal health and pregnancy information.
              </li>
              <li>
                <strong>Understand the contributing factors</strong> behind the risk assessment
                to support more personalised conversations with your patients.
              </li>
              <li>
                <strong>Support informed preventive care</strong> through discussions about
                appropriate screening, nutrition, physical activity and ongoing maternal health.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC NUTRITION"
            category="Nutritional Health"
            image="/media/platform-nutrition-desktop.webp"
            mobileImage="/media/platform-nutrition-mobile.webp"
            objectPosition="50% 20%"
            alt="A pregnant woman preparing a fresh meal"
          >
            <h4>Personalised nutrition that adapts to every stage of pregnancy</h4>
            <p>
              Extend nutritional support beyond clinical consultations through individualised
              dietary guidance, helping patients translate pregnancy-specific nutritional
              requirements into sustainable everyday eating habits.
            </p>
            <ul>
              <li>
                <strong>Personalise nutritional guidance</strong> according to maternal health,
                dietary preferences, pregnancy stage and individual weight management goals.
              </li>
              <li>
                <strong>Connect patients with qualified dietitians</strong> who provide structured
                guidance and support throughout their pregnancy journey.
              </li>
              <li>
                <strong>Adapt nutritional plans over time</strong> to accommodate changing
                pregnancy requirements, patient preferences and clinical recommendations.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC ACTIVITY"
            category="Physical Wellbeing"
            image="/media/platform-activity-desktop.webp"
            mobileImage="/media/platform-activity-mobile.webp"
            alt="A pregnant woman stretching on an exercise mat"
          >
            <h4>Personalised movement that evolves with the changing pregnancy</h4>
            <p>
              Support appropriate physical activity throughout pregnancy with individualised
              exercise guidance developed by women&apos;s health physiotherapists around each
              patient&apos;s capabilities and clinical requirements.
            </p>
            <ul>
              <li>
                <strong>Tailor physical activity plans</strong> to pregnancy stage, existing
                fitness levels, individual capabilities and relevant clinical restrictions.
              </li>
              <li>
                <strong>Provide specialist physiotherapy support</strong> to help patients address
                practical challenges and maintain appropriate movement routines.
              </li>
              <li>
                <strong>Adapt activity recommendations</strong>{" "}
                as pregnancy progresses, accounting for changing physical requirements and the
                treating clinician&apos;s guidance.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC MONITOR"
            category="Gestational Weight Gain"
            image="/media/platform-monitor-desktop.webp"
            mobileImage="/media/platform-monitor-mobile.webp"
            alt="A pregnant woman standing on a scale"
          >
            <h4>See how maternal weight is changing between appointments</h4>
            <p>
              Bring individual weight measurements together into a meaningful trajectory, helping
              patients and healthcare professionals understand weight progression throughout
              pregnancy and identify changes requiring review.
            </p>
            <ul>
              <li>
                <strong>Establish an individual starting point</strong> using prepregnancy weight,
                body mass index and the relevant pregnancy stage.
              </li>
              <li>
                <strong>Follow weight changes over time</strong> against applicable gestational
                weight gain recommendations rather than relying on isolated measurements.
              </li>
              <li>
                <strong>Support timely nutritional and activity reviews</strong> when recorded
                weight trends indicate that additional professional guidance may be beneficial.
              </li>
            </ul>
          </MaternalFeature>
        </FeatureStack>
        <FeatureStack
          fetal
          title="Fetal Growth Intelligence"
          description="Understand how fetal growth evolves across pregnancy."
        >
          <MaternalFeature
            title="ODRISC PREGNANCY DATING"
            category="Gestational Age"
            image="/media/platform-pregnancy-dating-desktop.webp"
            mobileImage="/media/platform-pregnancy-dating-mobile.webp"
            objectPosition="50% 20%"
            alt="A pregnant woman holding an ultrasound print and pointing to a circled date on a calendar"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>One consistent pregnancy timeline for every subsequent assessment</h4>
            <p>
              Establish a documented gestational age baseline that connects successive ultrasound
              examinations, helping you interpret fetal measurements against a consistent
              pregnancy timeline.
            </p>
            <ul>
              <li>
                <strong>Establish the dating baseline</strong> using the accepted pregnancy dating
                information and its supporting clinical evidence.
              </li>
              <li>
                <strong>Align successive ultrasound examinations</strong> with the documented
                gestational age to maintain consistency across growth assessments.
              </li>
              <li>
                <strong>Preserve the original dating evidence</strong> while keeping authorised
                revisions identifiable and separate from subsequent growth findings.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC FETAL BIOMETRY"
            category="Fetal Size"
            image="/media/platform-fetal-biometry-hadlock-desktop.webp"
            mobileImage="/media/platform-fetal-biometry-hadlock-mobile.webp"
            objectPosition="50% 20%"
            alt="A doctor and a pregnant woman reviewing four ultrasound measurements and a Hadlock IV estimated fetal weight of 1,539 g"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>Understand fetal size through the measurements behind it</h4>
            <p>
              Bring individual ultrasound measurements together with estimated fetal weight,
              helping you review fetal size, measurement details and gestational age within one
              assessment.
            </p>
            <ul>
              <li>
                <strong>Review individual biometric measurements</strong> including head
                circumference, abdominal circumference, femur length and biparietal diameter
                where available.
              </li>
              <li>
                <strong>Understand the weight estimate</strong> through its documented calculation
                method, underlying measurements and original ultrasound report.
              </li>
              <li>
                <strong>Place fetal size in context</strong> using the established gestational age
                and an applicable fetal growth reference.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC LONGITUDINAL GROWTH"
            category="Growth Trajectory"
            image="/media/platform-longitudinal-growth-desktop.webp"
            mobileImage="/media/platform-longitudinal-growth-mobile.webp"
            objectPosition="50% 30%"
            alt="A doctor and a pregnant woman reviewing a growth curve and four ultrasound scans"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>See how fetal growth progresses across successive ultrasound scans</h4>
            <p>
              Connect estimated fetal weight measurements across pregnancy, helping you visualise
              growth progression, review changes in percentile position and understand the pattern
              behind individual assessments.
            </p>
            <ul>
              <li>
                <strong>Visualise the complete recorded growth trajectory</strong> by bringing
                successive fetal weight estimates onto a shared pregnancy timeline.
              </li>
              <li>
                <strong>Review changes in percentile position</strong> against the selected growth
                reference across different stages of pregnancy.
              </li>
              <li>
                <strong>Identify changes in growth patterns</strong> that may warrant closer
                evaluation alongside other maternal and fetal findings.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC GROWTH VELOCITY"
            category="Interval Growth"
            image="/media/platform-growth-velocity-desktop.webp"
            mobileImage="/media/platform-growth-velocity-mobile.webp"
            objectPosition="50% 30%"
            alt="A doctor showing a pregnant woman the change between two ultrasound scans"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>Understand the pace of fetal growth between ultrasound scans</h4>
            <p>
              Examine changes in estimated fetal weight between selected examinations, helping
              you understand the pace of growth and compare it with reference changes over the
              same interval.
            </p>
            <ul>
              <li>
                <strong>Quantify estimated interval growth</strong> using the difference in
                recorded fetal weights and the actual days between examinations.
              </li>
              <li>
                <strong>Compare observed changes with reference growth</strong> using the
                corresponding change along the selected median growth curve.
              </li>
              <li>
                <strong>Review differences across successive intervals</strong> while considering
                scan spacing, measurement uncertainty and the wider clinical picture.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC GROWTH REFERENCES"
            category="Expected Fetal Size"
            image="/media/platform-growth-references-desktop.webp"
            mobileImage="/media/platform-growth-references-mobile.webp"
            mobileMaxWidth={1150}
            alt="A doctor pointing out a measurement on a fetal growth chart to a pregnant woman"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>Understand fetal weight in relation to reference expectations</h4>
            <p>
              Review estimated fetal weight against a recognised growth reference, helping you
              understand its relative position, expected reference size and distance from relevant
              comparison thresholds.
            </p>
            <ul>
              <li>
                <strong>Establish a standardised term benchmark</strong> using the selected
                reference weight at forty weeks of gestation.
              </li>
              <li>
                <strong>Compare estimated and reference weights</strong> at the documented
                gestational age to understand differences in fetal size.
              </li>
              <li>
                <strong>Review percentile position and threshold distances</strong> to provide
                additional context when assessing smaller or larger fetal measurements.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC CONNECTED INTELLIGENCE"
            category="Maternal and Fetal Trends"
            image="/media/platform-connected-intelligence-desktop.webp"
            mobileImage="/media/platform-connected-intelligence-mobile.webp"
            mobileMaxWidth={1150}
            objectPosition="70% 25%"
            alt="A pregnant woman holding a smartphone and a chart showing maternal and fetal trends"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>Two changing trajectories brought together within one pregnancy timeline</h4>
            <p>
              Bring maternal weight progression and estimated fetal growth into a shared clinical
              view, helping you examine changes occurring across comparable periods of pregnancy.
            </p>
            <ul>
              <li>
                <strong>Compare maternal and fetal weight changes</strong> across corresponding
                time intervals while preserving their individual measurement scales.
              </li>
              <li>
                <strong>Review changes in fetal percentile position</strong> alongside maternal
                weight progression and other relevant pregnancy observations.
              </li>
              <li>
                <strong>Examine both trajectories together</strong> to inform clinical discussions
                without assuming a causal relationship between the observed changes.
              </li>
            </ul>
          </MaternalFeature>
          <MaternalFeature
            title="ODRISC DOPPLER ASSESSMENT"
            category="Guideline Lookup"
            image="/media/platform-doppler-assessment-desktop.webp"
            mobileImage="/media/platform-doppler-assessment-mobile.webp"
            mobileMaxWidth={1150}
            alt="A doctor and a pregnant woman reviewing a Doppler ultrasound and waveform"
          >
            <small>{providerStatus.intelligence}</small>
            <h4>Review blood flow findings alongside the fetal growth trajectory</h4>
            <p>
              Bring recorded Doppler observations together with fetal growth measurements and
              published clinical guidance, helping you examine additional findings within the
              wider pregnancy assessment.
            </p>
            <ul>
              <li>
                <strong>Review recorded Doppler measurements</strong> from relevant maternal and
                fetal vessels alongside their examination dates.
              </li>
              <li>
                <strong>Follow changes across successive examinations</strong> while keeping
                Doppler observations distinct from estimated fetal weight assessments.
              </li>
              <li>
                <strong>Consult relevant clinical frameworks</strong> to examine published
                definitions, assessment criteria and their applicability to the clinical findings.
              </li>
            </ul>
          </MaternalFeature>
        </FeatureStack>
        <h2 className="section-seven-talk-marker">
          <span className="section-seven-care-capsule" aria-hidden="true" />
          <span className="section-seven-care-label">The Maternal–Fetal Matrix</span>
          <span className="section-seven-care-line" aria-hidden="true" />
        </h2>
        <MatrixStory />
        <ClinicalReview />
        <div className={styles.practiceDemo}>
          <p>EXPLORE WHAT CONNECTED PREGNANCY CARE COULD LOOK LIKE IN YOUR PRACTICE</p>
          <ClosingHeading>Designed around your Consultation</ClosingHeading>
          <StartReviewLink label="Request a Demo" href={providerRoutes.demo} />
        </div>
      </section>
    </>
  );
}
