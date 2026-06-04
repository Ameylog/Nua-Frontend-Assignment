import { useState } from 'react';
import styles from './ProductInfo.module.scss';
import ColorSwatches from './ColorSwatches';
import SizeSelector from './SizeSelector';
import QuantityPicker from './QuantityPicker';
import { useCart } from '../../stores/cartStore';
import { COLORS, SIZES, VARIANT_STOCK, SALE_PRODUCTS, SALE_DISCOUNT, DELIVERY_ELIGIBLE_CATEGORIES } from '../../data/productData';
import type { Product } from '../../types';

interface Props {
  product: Product;
  color: string;
  size: string;
  onColorChange: (c: string) => void;
  onSizeChange: (s: string) => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className={styles.stars} aria-label={`Rating: ${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= Math.round(rating) ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      ))}
      <span className={styles.ratingText}>{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductInfo({ product, color, size, onColorChange, onSizeChange }: Props) {
  const { dispatch } = useCart();
  const [qty, setQty] = useState(1);
  const [addState, setAddState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const isOnSale = SALE_PRODUCTS.includes(product.id);
  const salePrice = isOnSale ? product.price * (1 - SALE_DISCOUNT) : product.price;
  const stock = size ? (VARIANT_STOCK[`${color}-${size}`] ?? 0) : 0;
  const isSoldOut = stock === 0;
  const isLowStock = stock > 0 && stock <= 2;
  const canAdd = !!size && !isSoldOut;
  const showDelivery = DELIVERY_ELIGIBLE_CATEGORIES.includes(product.category);

  const handleAddToCart = async () => {
    if (!canAdd) return;
    setAddState('loading');
    setErrorMsg('');

    // Simulate async call with random 20% failure
    await new Promise(r => setTimeout(r, 800));
    if (Math.random() < 0.2) {
      setErrorMsg('Something went wrong. Please try again.');
      setAddState('error');
      return;
    }

    dispatch({
      type: 'ADD_ITEM',
      payload: {
        productId: product.id,
        color,
        size,
        quantity: qty,
        price: salePrice,
        title: product.title,
        image: product.image,
      },
    });

    setAddState('success');
    setTimeout(() => setAddState('idle'), 2500);
  };

  const btnLabel = () => {
    if (!size) return 'Select a size';
    if (isSoldOut) return 'Sold Out';
    if (addState === 'loading') return 'Adding…';
    if (addState === 'success') return '✓ Added to Cart';
    return 'Add to Cart';
  };

  return (
    <div className={styles.panel}>
      {/* Brand + title */}
      <div className={styles.header}>
        <span className={styles.brand}>Product Name</span>
        <h1 className={styles.title}>{product?.title}</h1>
      </div>

      {/* Rating */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '15px', color: '#555' }}>
       <span>
       {product?.rating?.rate}
       </span>
        <svg width="15" height="15" viewBox="0 0 20 20" fill="#FFD700" xmlns="http://w3.org">
          <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
        </svg> | {product?.rating?.count}
      </div>

      {/* Price */}
      <div className={styles.price}>
        {isOnSale && (
          <span className={styles.originalPrice}>${product?.price?.toFixed(2)}</span>
        )}
        <span className={`${styles.currentPrice} ${isOnSale ? styles.salePrice : ''}`}>
          <span style={{ fontSize: "24px" }}>$</span>{salePrice.toFixed(2)}
        </span>
        {isOnSale && <span className={styles.saleBadge}>SALE</span>}
      </div>


      {/* Short description */}
      <p className={styles.shortDesc}>{product.description}</p>

      <hr className={styles.divider} />

      {/* Color swatches */}
      <ColorSwatches
        colors={COLORS}
        selected={color}
        onSelect={c => { onColorChange(c); setQty(1); }}
      />

      {/* Size selector */}
      <SizeSelector
        sizes={SIZES}
        selected={size}
        color={color}
        onSelect={s => { onSizeChange(s); setQty(1); }}
      />

      {/* Stock warning */}
      {isLowStock && size && (
        <p className={styles.lowStockWarning}>
          ⚡ Only {stock} left in stock — order soon
        </p>
      )}

      {/* Quantity */}
      {size && !isSoldOut && (
        <QuantityPicker value={qty} max={stock} onChange={setQty} />
      )}

      {/* Add to cart */}
      <button
        className={`${styles.addToCartBtn} ${styles[addState]}`}
        onClick={handleAddToCart}
        disabled={!canAdd || addState === 'loading' || addState === 'success'}
        aria-busy={addState === 'loading'}
      >
        {addState === 'loading' && <span className={styles.spinner} aria-hidden="true" />}
        {btnLabel()}
      </button>

      {/* Error message */}
      {addState === 'error' && (
        <p className={styles.errorMsg} role="alert">
          {errorMsg}
          <button className={styles.retryBtn} onClick={() => setAddState('idle')}>Retry</button>
        </p>
      )}

      {/* Delivery estimate */}
      {showDelivery && canAdd && (
        <p className={styles.delivery}>
          🚚 <strong>Free delivery</strong> — estimated 3–5 business days
        </p>
      )}

      <hr className={styles.divider} />
    </div>
  );
}
