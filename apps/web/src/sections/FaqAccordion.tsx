import { faqEntries } from "../content/faq";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./FaqAccordion.module.css";

export function FaqAccordion() {
  return (
    <section id="faq" className={styles.section}>
      <SectionEyebrow index="08" label="Questions we get asked" />
      <div className={styles.list}>
        {faqEntries.map((entry) => (
          <details className={styles.item} key={entry.question}>
            <summary className={styles.summary}>{entry.question}</summary>
            <p className={styles.answer}>{entry.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
