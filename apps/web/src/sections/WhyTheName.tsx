import { LogoMark, ResponsiveFigure } from "@succor/ui";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./WhyTheName.module.css";

export function WhyTheName() {
  return (
    <section className={styles.section} data-split="">
      <div>
        <SectionEyebrow index="04" label="Why the name" />
        <h2 className={styles.heading}>Succor means help that arrives</h2>
        <p className={styles.dek}>
          It is the old Latin word for aid given in difficulty — not advice
          shouted from a distance. Our mark is two open hands reaching for
          each other around a single person, and that person is whoever has
          to use the thing we built on a Monday morning.
        </p>
        <div className={styles.markRow}>
          <LogoMark size={52} />
          <span>
            The orange node is the person.
            <br />
            It never comes out of the mark.
          </span>
        </div>
      </div>
      <ResponsiveFigure
        aspectRatio="16 / 10"
        placeholder="Drop a photo of the team at work"
      />
    </section>
  );
}
