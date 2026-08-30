import type { ReactNode } from "react";
import styles from "./Table.module.css";

export function Table({
  children,
  minWidth,
}: {
  children: ReactNode;
  minWidth?: number;
}) {
  return (
    <div className={styles.wrap}>
      <table
        className={styles.table}
        style={minWidth ? { minWidth } : undefined}
      >
        {children}
      </table>
    </div>
  );
}
