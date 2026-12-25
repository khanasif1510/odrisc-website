import { ScrollRevealFrame } from "@/components/why-odrisc-problem-frame";
import styles from "./discussion-questions.module.css";

const questions = [
  [
    "How is my baby growing compared to my previous scan?",
    "ODRISC brings together measurements from successive ultrasound scans, helping your clinician explain how your baby is growing, how the growth pattern has changed and what may require further clinical attention.",
  ],
  [
    "Is my baby's weight appropriate for my stage of pregnancy?",
    "Your clinician can compare your baby's estimated weight with established growth references for the same gestational age, helping you understand where your baby's current measurements fall within the reference range.",
  ],
  [
    "Why is my baby's growth pattern important beyond the current weight?",
    "A single measurement reflects your baby's estimated size at one moment. Reviewing multiple scans helps your clinician explain whether growth is progressing consistently or whether the pattern requires further assessment.",
  ],
  [
    "Is my baby growing at an appropriate pace between ultrasound scans?",
    "ODRISC calculates the estimated change in fetal weight between scans, helping your clinician explain the pace of growth and compare it with reference changes over the same period of pregnancy.",
  ],
  [
    "What does my baby's growth percentile actually mean?",
    "A growth percentile compares your baby's estimated size with a reference population at the same pregnancy stage. Your clinician can explain its significance alongside previous measurements and other clinical findings.",
  ],
  [
    "How does my weight gain relate to my baby's growth?",
    "ODRISC is designed to display maternal weight changes alongside fetal growth trends, helping your clinician discuss both patterns together and explain whether further nutritional support or clinical assessment is appropriate.",
  ],
  [
    "Why is establishing my correct pregnancy dating important for monitoring growth?",
    "Accurate pregnancy dating provides a consistent timeline for interpreting your baby's measurements. Your clinician can explain how gestational age influences growth comparisons and why maintaining a reliable dating baseline matters.",
  ],
  [
    "Does a smaller baby necessarily mean something is wrong?",
    "Some babies are naturally smaller, while others may require closer assessment. Your clinician can review growth patterns, previous measurements and additional clinical findings to explain what they mean for you.",
  ],
  [
    "Why might my clinician recommend additional scans or closer monitoring?",
    "Changes in growth patterns, maternal health or other clinical findings may warrant further assessment. Your clinician can use your pregnancy timeline to explain the reasons behind recommendations for additional monitoring.",
  ],
  [
    "What can I do between appointments to support my pregnancy?",
    "Your clinician can discuss appropriate nutrition, physical activity, weight monitoring and personalised support based on your pregnancy stage, individual health needs and the findings reviewed during your latest clinical consultation.",
  ],
];

export function DiscussionQuestions() {
  const title = "Make the findings easier to discuss";
  return (
    <div className={styles.frame}>
      <ScrollRevealFrame
        label={title}
        className={`${styles.panel} ${styles.questions}`}
        offset={["start 33.333%", "start start"]}
      >
        <div id="discuss-findings" className={styles.content}>
          <h2>{title}</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <i aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </ScrollRevealFrame>
    </div>
  );
}
