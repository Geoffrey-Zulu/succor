import { Btn, ResponsiveFigure } from "@succor/ui";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} data-split="">
      <div>
        <h1 className={styles.title}>
          <span>Technology that</span>
          <span>truly cares.</span>
        </h1>
        <p className={styles.dek}>
          Succor Innovations is a full-service technology and creative studio
          in Lusaka. We build the software, the systems and the story — and
          we stay on the line after launch, which is the part most people
          mean when they say they want a partner.
        </p>
        <div className={styles.actions}>
          <Btn href="#contact" variant="primary">
            Start a project
          </Btn>
          <Btn href="#services" variant="secondary">
            See what we do
          </Btn>
        </div>
        <div className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          Taking on new work for Q4 2026
        </div>
      </div>
      <ResponsiveFigure
        aspectRatio="4 / 5"
        placeholder="Drop your team or workspace photo"
      />
    </section>
  );
}
