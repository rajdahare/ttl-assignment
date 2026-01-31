import React from 'react';
import styles from './ProductCard.module.css';

export function ProductCard({ name, description, supports = [], price, perDay, accent, image }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={image}
          alt={name}
          className={styles.image}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
          }}
        />
        <div className={styles.fallback} aria-hidden="true" />
      </div>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.desc}>{description}</p>
      <div className={styles.supports}>
        <span className={styles.supportsLabel}>Supports :</span>
        {supports.map((item) => (
          <span key={item.label} className={styles.supportItem}>
            <span className={styles.dot} data-color={item.color} />
            {item.label}
          </span>
        ))}
      </div>
      <div className={styles.priceRow}>
        <span className={styles.price} style={{ color: accent }}>{`$${price}`}</span>
        <span className={styles.perDay}>{perDay}</span>
      </div>
      <button
        type="button"
        className={styles.shopBtn}
        style={{ borderColor: accent, color: accent }}
      >
        Shop Now <span className={styles.arrow}>→</span>
      </button>
    </article>
  );
}

export default ProductCard;
