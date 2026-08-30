import { BlueprintFrame, Tag } from "@succor/ui";
import { workItems } from "../content/work";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./SelectedWork.module.css";

export function SelectedWork() {
  return (
    <section id="work" className={styles.section}>
      <SectionEyebrow index="05" label="Selected work" wideRule />
      <div className={styles.grid}>
        {workItems.map((item) => (
          <BlueprintFrame as="article" className={styles.card} key={item.id}>
            <div
              style={{
                aspectRatio: "3 / 2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "var(--space-4)",
                background:
                  "color-mix(in srgb, var(--color-text) 5%, var(--color-surface))",
                color: "color-mix(in srgb, var(--color-text) 55%, transparent)",
                fontSize: 13,
              }}
            >
              {item.imageAlt}
            </div>
            <div className={styles.body}>
              <Tag variant={item.tagVariant}>{item.tag}</Tag>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </div>
          </BlueprintFrame>
        ))}
      </div>
      <p className={styles.note}>
        Placeholder entries — swap in real projects before this page goes
        live.
      </p>
    </section>
  );
}
