import { useParams, Navigate, Link } from 'react-router';
import styles from './PDPPage.module.scss';
import { useProduct } from '../hooks/useProduct';
import { useVariantURL } from '../hooks/useVariantURL';
import { getProductImages } from '../data/productData';
import ImageGallery from '../components/ImageGallery/ImageGallery';
import ProductInfo from '../components/ProductInfo/ProductInfo';
import ProductDetails from '../components/ProductDetails/ProductDetails';

function SkeletonPDP() {
  return (
    <div className={styles.skeleton}>
      <div className={`${styles.skeletonBox} ${styles.skeletonImage}`} />
      <div className={styles.skeletonRight}>
        <div className={`${styles.skeletonBox} ${styles.skeletonLine}`} style={{ width: '40%', height: 14 }} />
        <div className={`${styles.skeletonBox} ${styles.skeletonLine}`} style={{ width: '80%', height: 28 }} />
        <div className={`${styles.skeletonBox} ${styles.skeletonLine}`} style={{ width: '30%', height: 28 }} />
        <div className={`${styles.skeletonBox} ${styles.skeletonLine}`} style={{ height: 60 }} />
        <div className={`${styles.skeletonBox} ${styles.skeletonLine}`} style={{ height: 56 }} />
      </div>
    </div>
  );
}

export default function PDPPage() {
  const { id } = useParams<{ id: string }>();
  const { product, loading, error } = useProduct(id);
  const { color, size, setColor, setSize } = useVariantURL();

  if (!id) return <Navigate to="/product/1" replace />;

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <SkeletonPDP />
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className={styles.page}>
        <div className={`${styles.container} ${styles.errorState}`}>
          <div className={styles.errorBox}>
            <span className={styles.errorIcon}>⚠️</span>
            <h2 className={styles.errorTitle}>Product not found</h2>
            <p className={styles.errorMsg}>{error ?? 'This product does not exist.'}</p>
            <a href="/product/1" className={styles.errorLink}>← Browse products</a>
          </div>
        </div>
      </main>
    );
  }

  const images = getProductImages(product.image);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="breadcrumb">
          <a href="#">Home</a>
          <span>/</span>
          <a href="#">{product.category}</a>
          <span>/</span>
          <span>{product.title.slice(0, 30)}…</span>
        </nav>

        {/* Two-column layout */}
        <div className={styles.pdpGrid}>
          <ImageGallery images={images} productName={product.title} />
          <ProductInfo
            product={product}
            color={color}
            size={size}
            onColorChange={setColor}
            onSizeChange={setSize}
          />
        </div>

        {/* Below fold */}
        <ProductDetails description={product.description} />

        {/* Product nav */}
        {/* Product nav */}
        <div className={styles.productNav}>
          {id && parseInt(id) > 1 && (
            <Link
              to={`/product/${parseInt(id) - 1}`}
              className={styles.navBtn}
            >
              ← Previous product
            </Link>
          )}

          {id && parseInt(id) < 20 && (
            <Link
              to={`/product/${parseInt(id) + 1}`}
              className={`${styles.navBtn} ${styles.nextBtn}`}
            >
              Next product →
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
