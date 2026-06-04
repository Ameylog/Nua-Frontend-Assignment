import styles from './Navbar.module.scss';
import CartIcon from '../CartIcon/CartIcon';
import { Link } from 'react-router';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark}>⛰</span>
          <span className={styles.logoText}>ShopTrail</span>
        </Link>
        <CartIcon />
      </div>
    </header>
  );
}
