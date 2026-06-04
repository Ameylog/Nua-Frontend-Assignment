import styles from './SizeSelector.module.scss';
import { VARIANT_STOCK } from '../../data/productData';
import type { StockStatus } from '../../types';

interface Props {
  sizes: string[];
  selected: string;
  color: string;
  onSelect: (size: string) => void;
}

function getStockStatus(color: string, size: string): StockStatus {
  const stock = VARIANT_STOCK[`${color}-${size}`] ?? 0;
  if (stock === 0) return 'sold-out';
  if (stock <= 2) return 'low-stock';
  return 'available';
}

function getStockLabel(color: string, size: string): string | null {
  const stock = VARIANT_STOCK[`${color}-${size}`] ?? 0;
  if (stock === 0) return 'Sold out';
  if (stock <= 2) return `Only ${stock} left`;
  return null;
}

export default function SizeSelector({ sizes, selected, color, onSelect }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>
        Size: <span className={styles.value}>{selected || 'Select a size'}</span>
      </div>
      <div className={styles.grid} role="group" aria-label="Choose a size">
        {sizes.map(size => {
          const status = getStockStatus(color, size);
          const label = getStockLabel(color, size);
          const isDisabled = status === 'sold-out';
          return (
            <button
              key={size}
              className={`${styles.sizeBtn} ${styles[status]} ${size === selected ? styles.active : ''}`}
              onClick={() => !isDisabled && onSelect(size)}
              disabled={isDisabled}
              aria-label={`${size}${label ? ` - ${label}` : ''}`}
              aria-pressed={size === selected}
              title={label ?? undefined}
            >
              {size}
              {label && <span className={styles.badge}>{label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
