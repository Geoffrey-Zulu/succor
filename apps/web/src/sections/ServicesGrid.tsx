import { BlueprintFrame } from "@succor/ui";
import { services } from "../content/services";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./ServicesGrid.module.css";

export function ServicesGrid() {
  return (
    <section id="services" className={styles.section}>
      <SectionEyebrow index="02" label="What we do" wideRule />
      <h2 className={styles.heading}>
        Nine disciplines, one invoice, one point of contact
      </h2>
      <div className={styles.grid}>
        {services.map((service) => (
          <BlueprintFrame key={service.index} className={styles.card}>
            <span className={styles.index}>{service.index}</span>
            <h3 className={styles.title}>{service.title}</h3>
            <p className={styles.desc}>{service.description}</p>
          </BlueprintFrame>
        ))}
      </div>
    </section>
  );
}
