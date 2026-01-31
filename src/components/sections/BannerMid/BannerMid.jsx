import React from 'react';
import styles from './BannerMid.module.css';

/**
 * Mid-page banner – "Keep Your Horses Race-Ready"
 */
export function BannerMid() {
  return (
    <section className={styles.section}>
      <div className={styles.bgWrap}>
        <img
          src="/images/banner-race.jpg"
          alt="Horses racing"
          className={styles.image}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
          }}
        />
        <div className={styles.fallback} aria-hidden="true" />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>Keep Your Horse Race-Ready</h2>
        <p className={styles.subtitle}>with our all-natural, performance-enhancing solutions.</p>
      </div>
    </section>
  );
}

export default BannerMid;
