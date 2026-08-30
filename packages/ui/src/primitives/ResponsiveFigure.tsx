import { BlueprintFrame } from "./BlueprintFrame";
import styles from "./ResponsiveFigure.module.css";

export interface ResponsiveFigureProps {
  /** e.g. "4 / 5", "16 / 10", "1 / 1" */
  aspectRatio: string;
  /** Shown until `src` is supplied — real photography is tracked as content debt. */
  placeholder: string;
  src?: string;
  alt?: string;
}

/**
 * Reserves its box (no layout shift) whether or not a real photo exists yet.
 * Replaces the reference's <image-slot> authoring-tool element.
 */
export function ResponsiveFigure({
  aspectRatio,
  placeholder,
  src,
  alt,
}: ResponsiveFigureProps) {
  return (
    <BlueprintFrame as="figure" className={styles.figure}>
      <div style={{ aspectRatio, position: "relative" }}>
        {src ? (
          <img src={src} alt={alt ?? ""} className={styles.img} />
        ) : (
          <div className={`${styles.slot}`} style={{ position: "absolute", inset: 0 }}>
            {placeholder}
          </div>
        )}
      </div>
    </BlueprintFrame>
  );
}
