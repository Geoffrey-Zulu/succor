import type { ReactNode } from "react";
import styles from "./Tag.module.css";

export type TagVariant = "accent" | "accent-2" | "outline" | "neutral";

const variantClass: Record<TagVariant, string> = {
  accent: styles.accent,
  "accent-2": styles.accent2,
  outline: styles.outline,
  neutral: styles.neutral,
};

export function Tag({
  variant = "neutral",
  children,
}: {
  variant?: TagVariant;
  children: ReactNode;
}) {
  return (
    <span className={`${styles.tag} ${variantClass[variant]}`}>
      {children}
    </span>
  );
}
