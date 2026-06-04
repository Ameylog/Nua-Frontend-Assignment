import styles from './ColorSwatches.module.scss';
import type { ColorOption } from '../../types';

interface Props {
  colors: ColorOption[];
  selected: string;
  onSelect: (color: string) => void;
}

export default function ColorSwatches({ colors, selected, onSelect }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>
        Colour: <span className={styles.value}>{selected}</span>
      </div>
      <div className={styles.swatches} role="group" aria-label="Choose a colour">
        {colors.map(color => (
          <button
            key={color.name}
            className={`${styles.swatch} ${color.name === selected ? styles.active : ''}`}
            style={{ '--swatch-color': color.hex } as React.CSSProperties}
            onClick={() => onSelect(color.name)}
            aria-label={color.name}
            aria-pressed={color.name === selected}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
}
