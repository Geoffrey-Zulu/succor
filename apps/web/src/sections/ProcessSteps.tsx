import { processSteps } from "../content/process";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./ProcessSteps.module.css";

export function ProcessSteps() {
  return (
    <section id="process" className={styles.section}>
      <SectionEyebrow index="03" label="How we work" />
      <div className={styles.grid}>
        {processSteps.map((step) => (
          <div className={styles.step} key={step.index}>
            <div className={styles.stepIndex}>{step.index}</div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDesc}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
