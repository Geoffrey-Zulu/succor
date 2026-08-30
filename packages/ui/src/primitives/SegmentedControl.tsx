import styles from "./SegmentedControl.module.css";

export interface SegmentedControlProps<T extends string> {
  name: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  legend: string;
}

export function SegmentedControl<T extends string>({
  name,
  options,
  value,
  onChange,
  legend,
}: SegmentedControlProps<T>) {
  return (
    <fieldset
      style={{ border: 0, padding: 0, margin: 0 }}
      aria-label={legend}
    >
      <div className={styles.seg}>
        {options.map((option) => (
          <label className={styles.opt} key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
