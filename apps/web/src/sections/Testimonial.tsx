import styles from "./Testimonial.module.css";

export function Testimonial() {
  return (
    <section className={styles.section}>
      <figure>
        <blockquote className={styles.quote}>
          “They trained our front desk staff for two days after the system
          went live. Nobody has ever done that for us before.”
        </blockquote>
        <figcaption className={styles.caption}>
          — Placeholder testimonial. Replace with a real client once you have
          their permission in writing.
        </figcaption>
      </figure>
    </section>
  );
}
