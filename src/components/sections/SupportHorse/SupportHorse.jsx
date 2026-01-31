import React from 'react';
import { Container } from '../../common';
import { ProductCard } from '../Products/ProductCard';
import { products } from '../../../data/products';
import styles from './SupportHorse.module.css';

const featuredProduct = products[0] || { id: 'vitaplus', name: 'VitaPlus', price: '50.00', rating: 5, image: '/images/products/vitaplus.jpg' };

/**
 * "Support Your Horse, Head to Hoof!" – product card + horse image
 */
export function SupportHorse() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.titleAccent}>Support</span> Your Horse, Head to Hoof
          </h2>
          <p className={styles.subtitle}>Click to learn how our products enhance specific areas.</p>
        </div>
        <div className={styles.grid}>
          <div className={styles.cardWrap}>
            <ProductCard {...featuredProduct} />
          </div>
          <div className={styles.imageWrap}>
            <img
              src="/images/support-horse.jpg"
              alt="Black horse with rider"
              className={styles.image}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
              }}
            />
            <div className={styles.fallback} aria-hidden="true" />
            <span className={`${styles.dot} ${styles.dotNeck}`} aria-hidden="true" />
            <span className={`${styles.dot} ${styles.dotLeg}`} aria-hidden="true" />
            <span className={`${styles.dot} ${styles.dotBody}`} aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default SupportHorse;
