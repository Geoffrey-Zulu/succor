import { BlueprintFrame, Table } from "@succor/ui";
import { engagementModels } from "../content/engagements";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./EngagementModels.module.css";

export function EngagementModels() {
  return (
    <section id="engagements" className={styles.section}>
      <SectionEyebrow index="06" label="How to engage us" />
      <BlueprintFrame>
        <Table minWidth={640}>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Best for</th>
              <th scope="col">Commitment</th>
              <th scope="col">What you get</th>
            </tr>
          </thead>
          <tbody>
            {engagementModels.map((row) => (
              <tr key={row.model}>
                <td className={styles.modelCell}>{row.model}</td>
                <td>{row.bestFor}</td>
                <td>{row.commitment}</td>
                <td className={styles.getCell}>{row.whatYouGet}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </BlueprintFrame>
      <p className={styles.note}>
        Prices on request — every quote is written against your scope, not a
        package tier.
      </p>
    </section>
  );
}
