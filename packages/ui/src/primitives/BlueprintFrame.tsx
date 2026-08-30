import type { ElementType, HTMLAttributes, ReactNode } from "react";
import styles from "./BlueprintFrame.module.css";

export interface BlueprintFrameProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element — e.g. "figure" or "article". */
  as?: ElementType;
  children?: ReactNode;
}

/**
 * The system's signature wireframe treatment: a hairline border with four
 * registration marks at the corners. Wraps cards, figures and table plates
 * throughout the site.
 */
export function BlueprintFrame({
  as: Tag = "div",
  className,
  children,
  ...rest
}: BlueprintFrameProps) {
  const classes = className ? `${styles.frame} ${className}` : styles.frame;
  return (
    <Tag className={classes} {...rest}>
      <i className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
      <i className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
      <i className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
      <i className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
      {children}
    </Tag>
  );
}
