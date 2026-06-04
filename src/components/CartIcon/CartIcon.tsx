import styles from './CartIcon.module.scss';
import { useCart } from '../../stores/cartStore';
import { useState } from 'react';

export default function CartIcon() {
  const { cart, totalItems, totalPrice } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <button
        className={styles.cartBtn}
        onClick={() => setOpen(p => !p)}
        aria-label={`Cart, ${totalItems} items`}
        aria-expanded={open}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        {totalItems > 0 && (
          <span className={styles.badge} aria-hidden="true">{totalItems}</span>
        )}
      </button>

      {open && (
        <>
          <div className={styles.overlay} onClick={() => setOpen(false)} />
          <div className={styles.dropdown} role="dialog" aria-label="Shopping cart">
            <div className={styles.dropHeader}>
              <h2 className={styles.dropTitle}>Cart ({totalItems})</h2>
              <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close cart">✕</button>
            </div>

            {cart.length === 0 ? (
              <p className={styles.emptyMsg}>Your cart is empty</p>
            ) : (
              <>
                <ul className={styles.cartList}>
                  {cart.map((item, i) => (
                    <li key={i} className={styles.cartItem}>
                      <img src={item.image} alt={item.title} className={styles.itemImg} />
                      <div className={styles.itemInfo}>
                        <p className={styles.itemTitle}>{item.title}</p>
                        <p className={styles.itemVariant}>{item.color} / {item.size} × {item.quantity}</p>
                        <p className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className={styles.total}>
                  <span>Total</span>
                  <strong>${totalPrice.toFixed(2)}</strong>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
