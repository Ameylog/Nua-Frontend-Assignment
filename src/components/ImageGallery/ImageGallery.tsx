import { useState, useRef, useCallback } from 'react';
import styles from './ImageGallery.module.scss';

interface Props {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const mainRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [dotIndex, setDotIndex] = useState(0);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = mainRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  }, []);

  const handleThumbScroll = () => {
    const el = thumbsRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.offsetWidth * images.length);
    setDotIndex(Math.min(idx, images.length - 1));
  };

  return (
    <div className={styles.gallery}>
      {/* Main Image */}
      <div
        ref={mainRef}
        className={`${styles.mainImage} ${zoomed ? styles.zoomed : ''}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        style={{
          '--zoom-x': `${zoomPos.x}%`,
          '--zoom-y': `${zoomPos.y}%`,
        } as React.CSSProperties}
      >
        <img
          src={images[activeIndex]}
          alt={`${productName} - view ${activeIndex + 1}`}
          width={500}
          height={500}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <span className={styles.zoomHint}>Hover to zoom</span>
      </div>

      {/* Thumbnails */}
      <div
        ref={thumbsRef}
        className={styles.thumbnails}
        onScroll={handleThumbScroll}
        role="list"
        aria-label="Product image thumbnails"
      >
        {images.map((img, i) => (
          <button
            key={i}
            role="listitem"
            className={`${styles.thumb} ${i === activeIndex ? styles.active : ''}`}
            onClick={() => setActiveIndex(i)}
            aria-label={`View image ${i + 1}`}
            aria-pressed={i === activeIndex}
          >
            <img src={img} alt={`${productName} thumbnail ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {/* Mobile dot indicators */}
      <div className={styles.dots} aria-hidden="true">
        {images.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i === dotIndex ? styles.activeDot : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
