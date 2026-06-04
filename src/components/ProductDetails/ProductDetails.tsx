import { useState } from 'react';
import styles from './ProductDetails.module.scss';
import { STATIC_REVIEWS, PRODUCT_SPECS } from '../../data/productData';
import { useProduct } from '../../hooks/useProduct';
import { useParams } from 'react-router';

type Tab = 'description' | 'specs' | 'reviews';

interface Props {
  description: string;
}

function StarRow({ rating }: { rating: number | undefined }) {
  return (
    <div className={styles.reviewStars} aria-label={`${rating} out of 5 stars`}>
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= (rating || 0) ? styles.starOn : styles.starOff}>★</span>
      ))}
    </div>
  );
}

export default function ProductDetails({ description }: Props) {
   const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('description');
  const { product } = useProduct(id); 

  const tabs: { id: Tab; label: string }[] = [
    { id: 'description', label: 'Description' },
    { id: 'specs',       label: 'Specifications' },
    { id: 'reviews',     label: `Reviews (${product?.rating?.count})` },
  ];

  return (
    <section className={styles.section} aria-label="Product details">
      {/* Tab nav */}
      <div className={styles.tabNav} role="tablist">
        {tabs.map(tab => (
          <button
            key={tab.id}
            role="tab"
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab.id)}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panels */}
      <div className={styles.panels}>
        {/* Description */}
        <div
          id="panel-description"
          role="tabpanel"
          aria-labelledby="tab-description"
          className={`${styles.panel} ${activeTab === 'description' ? styles.activePanel : ''}`}
        >
          <p className={styles.descText}>{description}</p>
          <ul className={styles.featureList}>
            <li>🌿 Made with sustainably sourced materials</li>
            <li>🧪 Tested in extreme conditions from -20°C to +40°C</li>
            <li>♻️ Packaging is 100% recyclable</li>
            <li>🛡️ Backed by our 2-year warranty</li>
          </ul>
        </div>

        {/* Specs */}
        <div
          id="panel-specs"
          role="tabpanel"
          aria-labelledby="tab-specs"
          className={`${styles.panel} ${activeTab === 'specs' ? styles.activePanel : ''}`}
        >
          <table className={styles.specsTable}>
            <tbody>
              {Object.entries(PRODUCT_SPECS).map(([key, val]) => (
                <tr key={key}>
                  <th className={styles.specKey}>{key}</th>
                  <td className={styles.specVal}>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Reviews */}
        <div
          id="panel-reviews"
          role="tabpanel"
          aria-labelledby="tab-reviews"
          className={`${styles.panel} ${activeTab === 'reviews' ? styles.activePanel : ''}`}
        >
          {/* Summary */}
          <div className={styles.reviewSummary}>
            <div className={styles.ratingBig}>
              {product?.rating?.rate}
            </div>
            <div>
              <StarRow rating={product?.rating?.rate} />
              <p className={styles.ratingBase}>Based on {product?.rating?.count} reviews</p>
            </div>
          </div>
              
          {/* Review cards */}
          <div className={styles.reviewCards}>
            {STATIC_REVIEWS.map(review => (
              <article key={review.id} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div>
                    <StarRow rating={review.rating} />
                    <h3 className={styles.reviewTitle}>{review.title}</h3>
                  </div>
                  <div className={styles.reviewMeta}>
                    <span className={styles.reviewAuthor}>{review.author}</span>
                    {review.verified && (
                      <span className={styles.verifiedBadge}>✓ Verified</span>
                    )}
                  </div>
                </div>
                <p className={styles.reviewBody}>{review.body}</p>
                <time className={styles.reviewDate}>{review.date}</time>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
