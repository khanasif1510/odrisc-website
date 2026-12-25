import { Minus, Plus } from "lucide-react";
import styles from "./pregnancy-dating.module.css";

const datingTopics = [
  [
    "Dating begins with the evidence",
    "Available conception records, menstrual history and early ultrasound findings are evaluated according to their reliability and applicability to the individual pregnancy.",
  ],
  [
    "Embryo age makes a difference",
    "For assisted pregnancies, the documented embryo transfer date and developmental age establish the gestational timeline using the corresponding assisted reproduction dating calculation.",
  ],
  [
    "When pregnancy dates disagree",
    "Differences between reliable menstrual dating and early ultrasound findings are examined against gestation-specific discrepancy criteria, identifying situations requiring clinical review.",
  ],
  [
    "One timeline throughout pregnancy",
    "Every subsequent examination is positioned using the established dating anchor and exact elapsed days, maintaining consistency across fetal growth and maternal assessments.",
  ],
];

function ClinicalDetail({ title, answer }: { title: string; answer: string }) {
  return (
    <details>
      <summary>
        <Plus className={styles.plus} size={20} aria-hidden="true" />
        <Minus className={styles.minus} size={20} aria-hidden="true" />
        {title}
      </summary>
      <p>{answer}</p>
    </details>
  );
}

function ClinicalSection({
  id,
  label,
  prefix,
  heading,
  description,
  rationale,
  topics,
  footer,
  tone = "dusty",
}: {
  id: string;
  label: string;
  prefix?: string;
  heading: string;
  description: string;
  rationale: string;
  topics: string[][];
  footer?: string;
  tone?: "light" | "dusty";
}) {
  return (
    <section className={styles.dating} aria-labelledby={id} data-tone={tone}>
      <span>
        {prefix && <span className={styles.referencePrefix}>{prefix} </span>}
        {label}
      </span>
      <h2 id={id}>{heading}</h2>
      <p>{description}</p>
      <ClinicalDetail title="The clinical rationale" answer={rationale} />
      <div className={styles.topics}>
        {topics.map(([title, answer]) => (
          <ClinicalDetail key={title} title={title} answer={answer} />
        ))}
      </div>
      {footer && (
        <footer>
          <strong>{footer}</strong>
        </footer>
      )}
    </section>
  );
}

export function PregnancyDating() {
  return (
    <ClinicalSection
      id="dating-title"
      label="PREGNANCY DATING"
      heading="Every growth assessment begins with time"
      description="A few days can change where a fetal measurement sits on a growth chart. ODRISC reconciles pregnancy dating information using assisted conception records, menstrual history and early ultrasound findings to establish a consistent gestational timeline for subsequent assessments."
      rationale="The dating approach reflects the principles established by ACOG, AIUM and SMFM. Once the appropriate dating reference is established, subsequent changes in fetal size are assessed against that timeline rather than automatically redefining gestational age."
      topics={datingTopics}
      footer="GOLDEN GESTATIONAL AGE ANCHOR"
    />
  );
}

export function UltrasoundBiometry() {
  return (
    <ClinicalSection
      id="biometry-title"
      tone="light"
      label="ULTRASOUND BIOMETRY"
      heading="Understanding the measurements behind fetal weight"
      description="An estimated fetal weight represents the relationship between several anatomical measurements. ODRISC organises individual biometric observations alongside reported weight estimates, helping you examine the measurements, estimation method and underlying information contributing to each ultrasound assessment."
      rationale="Published fetal weight estimation equations, including those developed by Hadlock and colleagues, use different combinations of fetal measurements. Identifying the estimation method helps clinicians understand whether successive estimates are methodologically comparable."
      topics={[
        [
          "Four measurements, individual significance",
          "Head circumference, abdominal circumference, biparietal diameter and femur length remain individually accessible alongside the estimated fetal weight recorded during each examination.",
        ],
        [
          "The formula behind the estimate",
          "Where identifiable, the weight estimation formula establishes which biometric inputs contributed to the calculation and whether the necessary measurements are available.",
        ],
        [
          "Reported and calculated independently",
          "Ultrasound-reported weight estimates retain their original identity, allowing independently calculated estimates to be distinguished without overwriting the source examination.",
        ],
        [
          "Comparable measurements across examinations",
          "Measurement units, estimation methods and source information provide the basis for identifying differences that may influence comparisons between successive ultrasound examinations.",
        ],
      ]}
      footer="Fetal Biometry & Weight Estimation"
    />
  );
}

export function FetalGrowthTrajectory() {
  return (
    <ClinicalSection
      id="trajectory-title"
      footer="LONGITUDINAL FETAL GROWTH"
      label="FETAL GROWTH TRAJECTORY"
      heading="One scan captures size. Together, they reveal growth"
      description="An ultrasound examination describes fetal size at a particular moment. ODRISC connects successive estimated fetal weights along the established pregnancy timeline, allowing you to examine how the growth trajectory develops against published gestational age specific references."
      rationale="ISUOG distinguishes fetal size from fetal growth, which requires observations over time. Longitudinal assessment allows clinicians to examine the direction of growth, changes in relative size and the relationship between successive examinations."
      topics={[
        [
          "Every examination connected",
          "Successive ultrasound observations are organised chronologically for the selected fetus, maintaining the relationship between examination date, gestational age and estimated fetal weight.",
        ],
        [
          "Growth follows a common timeline",
          "Each measurement is positioned using the established gestational age anchor, preventing differences in reported biometric age from independently shifting the growth timeline.",
        ],
        [
          "Published curves provide perspective",
          "Reference curves place individual weight estimates within the distribution of fetal size at corresponding gestational ages, providing context for longitudinal assessment.",
        ],
        [
          "Return to any measurement",
          "Each plotted observation retains its connection to the underlying examination, allowing you to revisit the measurement contributing to a particular point on the curve.",
        ],
      ]}
    />
  );
}

export function StatisticalGrowthAssessment() {
  return (
    <ClinicalSection
      id="statistical-growth-title"
      tone="light"
      label="STATISTICAL GROWTH ASSESSMENT"
      heading="Beyond grams, understand relative fetal size"
      description="The same estimated weight can represent different growth positions at different gestational ages. ODRISC examines each measurement against its applicable reference distribution, expressing relative fetal size through supported centiles, percentile ranges and standardised scores where available."
      rationale="Growth references differ in their populations, statistical construction and available measurements. Maintaining the identity of each reference helps clinicians understand why percentile positions may differ and prevents unsupported numerical precision from influencing interpretation."
      topics={[
        [
          "Where the measurement belongs",
          "Each eligible fetal weight estimate is compared with the applicable gestational age specific reference values to establish its relative position within the distribution.",
        ],
        [
          "Precision supported by the reference",
          "When published tables support only a percentile range, ODRISC preserves that range instead of presenting an unsupported exact numerical percentile.",
        ],
        [
          "Standardised distance from the reference",
          "Where an approved statistical distribution supports Z-scores, the measurement can be expressed as a standardised position within the corresponding reference population.",
        ],
        [
          "The reference remains identifiable",
          "Each comparison retains its reference identity and applicable gestational range, helping clinicians understand which population and methodology underpin the displayed result.",
        ],
      ]}
      footer="Centile & Z-Score Analysis"
    />
  );
}

export function IntervalGrowthDynamics() {
  return (
    <ClinicalSection
      id="interval-growth-title"
      label="INTERVAL GROWTH DYNAMICS"
      heading="Growth is also a question of pace"
      description="A gain of 500 grams over three weeks tells a different story from the same gain over five. ODRISC calculates the rate of change between successive weight estimates and compares it with reference growth across the corresponding gestational interval."
      rationale="Fetal growth is not constant throughout pregnancy. Considering gestational age, elapsed time and ultrasound estimation uncertainty helps clinicians examine differences in growth progression more meaningfully than comparing weight changes alone. The approach incorporates WHO reference values while recognising ISUOG's guidance on measurement uncertainty and appropriate intervals between growth assessments."
      topics={[
        [
          "Every day influences the calculation",
          "The exact number of days between two selected ultrasound examinations establishes the interval, avoiding inaccuracies introduced by rounding gestational ages to completed weeks.",
        ],
        [
          "From weight change to velocity",
          "ODRISC calculates the difference between successive estimated fetal weights and expresses the average rate of change in grams per day or week.",
        ],
        [
          "Growth at the corresponding gestation",
          "WHO median reference weights at both examination dates establish the reference weight difference across the same gestational interval.",
        ],
        [
          "See how the rates differ",
          "The observed and reference changes are presented together, revealing the direction and magnitude of their difference for further clinical interpretation.",
        ],
      ]}
      footer="GROWTH VELOCITY ANALYSIS"
    />
  );
}

export function WhoStandardisedReference() {
  return (
    <ClinicalSection
      id="who-reference-title"
      tone="light"
      prefix="WHO"
      label="STANDARDISED REFERENCE"
      heading="A consistent benchmark throughout pregnancy"
      description="The WHO Fetal Growth Charts describe fetal size across gestation using multinational longitudinal ultrasound data. ODRISC uses the published reference to establish a consistent comparison between the recorded weight and the reference distribution at each examination."
      rationale="A standardised population reference provides a common basis for comparing fetal measurements across pregnancy. It also allows clinicians to examine how far an observation lies from selected reference boundaries without assuming an individually predetermined growth target."
      topics={[
        [
          "A benchmark at 40 weeks",
          "The published WHO median estimated fetal weight at 40 weeks establishes the standardised term benchmark used within the reference assessment.",
        ],
        [
          "Expected weight at today's gestation",
          "The corresponding WHO median weight is identified at the examination's gestational age, providing a reference for comparing the recorded fetal weight estimate.",
        ],
        [
          "Position and distance combined",
          "The measurement's supported percentile position is presented alongside its signed difference in grams from the selected published reference threshold.",
        ],
        [
          "Reference growth between examinations",
          "WHO median weights at successive gestational ages establish the reference interval change, allowing comparison with the observed difference between ultrasound estimates.",
        ],
      ]}
      footer="Term Weight & Growth References"
    />
  );
}

export function CustomisedGrowthReference() {
  return (
    <ClinicalSection
      id="customised-growth-title"
      prefix="ODRISC"
      label="CUSTOMISED REFERENCE"
      heading="Exploring a more individual growth reference."
      description="Pregnancies differ in their maternal characteristics and underlying growth patterns. ODRISC is developing an independent customised growth methodology to explore how selected maternal and pregnancy characteristics could inform fetal weight comparisons throughout gestation."
      rationale="Population references provide a common benchmark. The proposed ODRISC methodology investigates whether an independently developed and externally validated model can provide additional individual context while preserving the distinction between physiological variation and potential growth abnormalities."
      topics={[
        [
          "Individual characteristics considered",
          "The proposed model will evaluate eligible characteristics such as maternal height, pre-pregnancy weight, parity and fetal sex within an appropriately validated population model.",
        ],
        [
          "A customised term reference",
          "An independent term-weight model is being designed to estimate a pregnancy-specific reference at 40 weeks using scientifically established and verified coefficients.",
        ],
        [
          "A distribution across gestation",
          "A separate longitudinal model is proposed to describe expected fetal weight distributions across pregnancy, supporting gestational age specific comparisons where scientifically validated.",
        ],
        [
          "Individualised reference distances",
          "The planned methodology will examine the distance between observed fetal weight and supported customised percentile boundaries, subject to model eligibility and validation.",
        ],
      ]}
      footer="TERM WEIGHT & GROWTH REFERENCES"
    />
  );
}

export function GestationalWeightDynamics() {
  return (
    <ClinicalSection
      id="gestational-weight-title"
      tone="light"
      label="GESTATIONAL WEIGHT DYNAMICS"
      heading="Maternal health continues between appointments."
      description="A single clinic measurement cannot describe how maternal weight has changed between visits. ODRISC organises patient-recorded weight observations across pregnancy, helping you examine the direction, consistency and pace of weight change within the context of pre-pregnancy BMI."
      rationale="The Institute of Medicine's gestational weight gain recommendations provide BMI-specific guidance for assessing pregnancy weight gain. Reviewing repeated observations alongside these recommendations provides additional context for discussions around maternal nutrition, activity and ongoing antenatal care."
      topics={[
        [
          "A baseline before pregnancy",
          "Documented maternal height and pre-pregnancy weight establish the BMI category used to identify the applicable gestational weight gain reference.",
        ],
        [
          "Measurements between clinical visits",
          "Patient-recorded weight observations retain their dates and standardised units, extending the available maternal weight history beyond individual antenatal appointments.",
        ],
        [
          "Trends beyond daily fluctuations",
          "Repeated weight observations help distinguish short-term fluctuations from the broader direction of maternal weight change throughout the monitoring period.",
        ],
        [
          "Weight gain in clinical context",
          "The recorded trajectory can be reviewed alongside applicable BMI-specific guidance, supporting conversations about nutritional intake, physical activity and individual pregnancy circumstances.",
        ],
      ]}
      footer="Maternal Weight Intelligence"
    />
  );
}

export function ConnectedGrowth() {
  return (
    <ClinicalSection
      id="connected-growth-title"
      label="CONNECTED GROWTH"
      heading="Two changing trajectories. One pregnancy"
      description="Maternal weight is recorded between appointments. Fetal growth is estimated during ultrasound examinations. The ODRISC Maternal–Fetal Matrix is being developed to bring these differently timed observations together, helping you examine their respective changes across corresponding periods of pregnancy."
      rationale="Maternal weight gain and fetal growth are related through complex physiological processes. Reviewing their trajectories together can provide additional clinical context, helping clinicians explore patterns and questions without assuming that changes in one directly caused changes in the other."
      topics={[
        [
          "Maternal weight velocity",
          "Eligible maternal weight observations are matched to the relevant assessment period, allowing the average rate of maternal weight change to be expressed in kilograms per week.",
        ],
        [
          "Fetal growth velocity",
          "Selected ultrasound examinations establish the corresponding change in estimated fetal weight, calculated using the exact interval separating the two examinations.",
        ],
        [
          "Movement across percentiles",
          "Changes in fetal percentile position are examined alongside maternal weight trends, revealing how relative fetal size has evolved during the corresponding period.",
        ],
        [
          "Difference from reference growth",
          "Observed fetal weight change is compared with the change along the applicable reference curve, adding another dimension to the combined clinical review.",
        ],
      ]}
      footer="MATERNAL–FETAL MATRIX"
    />
  );
}

export function FetalCirculation() {
  return (
    <ClinicalSection
      id="fetal-circulation-title"
      tone="light"
      label="FETAL CIRCULATION"
      heading="Beyond growth, examine the circulation"
      description="Fetal measurements describe size and growth over time. Doppler examinations provide additional information about maternal, placental and fetal circulation. ODRISC's proposed methodology brings these observations alongside growth assessments while preserving the identity of each vascular measurement and clinical framework."
      rationale="International clinical frameworks use combinations of fetal size, growth progression and Doppler findings to inform assessment. ODRISC's planned approach separates recorded observations, reference calculations and individual guideline criteria so clinicians can examine the evidence supporting each interpretation. ISUOG's Doppler guidance provides a published foundation for understanding acquisition and interpretation of the relevant vascular measurements."
      topics={[
        [
          "Circulation across individual vessels",
          "Umbilical, middle cerebral, uterine artery and ductus venosus observations are organised according to the vessel examined and the documented ultrasound findings.",
        ],
        [
          "Ratios from compatible measurements",
          "Compatible umbilical and middle cerebral artery pulsatility indices provide the numerical inputs for calculating cerebroplacental and umbilicocerebral ratios.",
        ],
        [
          "References matched to each vessel",
          "The proposed reference engine will apply an eligible vessel-specific reference according to gestational age, measurement type and the underlying published methodology.",
        ],
        [
          "Clinical frameworks kept distinct",
          "Diagnostic criteria, staging protocols and surveillance guidance will remain individually identifiable, allowing clinicians to understand which framework supports a particular assessment.",
        ],
      ]}
      footer="Doppler & Fetal Growth Assessment"
    />
  );
}
