import styles from "./StatsStrip.module.css";

const STATS = [
  { value: "Lusaka", label: "Built here, for here" },
  { value: "Nine", label: "Service lines under one roof" },
  { value: "One team", label: "No handoffs between agencies" },
  { value: "Est. 2026", label: "Registered with PACRA" },
];

export function StatsStrip() {
  return (
    <section className={styles.strip} aria-label="At a glance">
      {STATS.map((stat) => (
        <div className={styles.cell} key={stat.value}>
          <div className={styles.value}>{stat.value}</div>
          <div className={styles.label}>{stat.label}</div>
        </div>
      ))}
    </section>
  );
}
