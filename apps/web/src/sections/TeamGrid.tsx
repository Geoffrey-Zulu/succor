import { ResponsiveFigure } from "@succor/ui";
import { teamMembers } from "../content/team";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./TeamGrid.module.css";

export function TeamGrid() {
  return (
    <section id="team" className={styles.section}>
      <SectionEyebrow index="07" label="Who you will deal with" wideRule />
      <div className={styles.grid}>
        {teamMembers.map((member) => (
          <div className={styles.member} key={member.id}>
            <ResponsiveFigure aspectRatio="1 / 1" placeholder="Portrait" />
            <div>
              <h3 className={styles.name}>{member.name}</h3>
              <div className={styles.role}>{member.role}</div>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.note}>
        Fill in the three remaining directors&rsquo; names and titles from
        the board mandate.
      </p>
    </section>
  );
}
