import styles from "./SectionEyebrow.module.css";

export function SectionEyebrow({
  index,
  label,
  wideRule = false,
}: {
  index: string;
  label: string;
  wideRule?: boolean;
}) {
  return (
    <>
      <span className={styles.row}>
        {index} · {label}
      </span>
      <div className={`${styles.rule} ${wideRule ? styles.ruleWide : ""}`} />
    </>
  );
}
