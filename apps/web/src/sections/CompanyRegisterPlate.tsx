import { BlueprintFrame, Table } from "@succor/ui";
import styles from "./CompanyRegisterPlate.module.css";

const RECORDS = [
  {
    no: "01",
    record: "Incorporated",
    value: "29 Jul 2026",
    remark: "Private company limited by shares",
  },
  {
    no: "02",
    record: "Registration number",
    value: "120261051266",
    remark: "Patents and Companies Registration Agency",
  },
  {
    no: "03",
    record: "Service lines",
    value: "09",
    remark: "Software, creative and IT consulting",
  },
  {
    no: "04",
    record: "Directors on record",
    value: "04",
    remark: "Board mandate filed with the bank",
  },
];

export function CompanyRegisterPlate() {
  return (
    <section className={styles.section} aria-label="Company register">
      <BlueprintFrame>
        <header className={styles.header}>
          <span>Succor Innovations Limited — company register</span>
          <span>Lusaka, ZM</span>
          <span>Sheet 01</span>
        </header>
        <Table>
          <colgroup>
            <col style={{ width: 72 }} />
            <col style={{ width: "32%" }} />
            <col style={{ width: "22%" }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Record</th>
              <th scope="col">Value</th>
              <th scope="col">Remark</th>
            </tr>
          </thead>
          <tbody>
            {RECORDS.map((row) => (
              <tr key={row.no}>
                <td className={styles.num}>{row.no}</td>
                <td className={styles.recordCell}>{row.record}</td>
                <td className={styles.valueCell}>{row.value}</td>
                <td className={styles.remarkCell}>{row.remark}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <p className={styles.footnote}>
          Figures as filed at incorporation. Ask us for the certificate and we
          will send it.
        </p>
      </BlueprintFrame>
    </section>
  );
}
