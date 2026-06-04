import styles from './QuantityPicker.module.scss';

interface Props {
  value: number;
  min?: number;
  max: number;
  onChange: (qty: number) => void;
}

export default function QuantityPicker({ value, min = 1, max, onChange }: Props) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Qty</span>
      <div className={styles.picker}>
        <button
          className={styles.btn}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className={styles.value} aria-live="polite" aria-label={`Quantity: ${value}`}>
          {value}
        </span>
        <button
          className={styles.btn}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      {max <= 5 && max > 0 && (
        <span className={styles.stockNote}>{max} available</span>
      )}
    </div>
  );
}
