import React from 'react';
import { Container, Button } from '../../common';
import styles from './Solutions.module.css';

/**
 * "Get early solutions for horse riders Who Want to Win" – two columns
 */
export function Solutions() {
  return (
    <section id="solutions" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.text}>
            <h2 className={styles.title}>Get early solutions for horse riders Who Want to Win.</h2>
            <p className={styles.body}>
              Give your horses the nutritional edge they need to excel. Our supplements are designed to optimize their performance, recovery, and overall health, ensuring they're always race-ready and at their peak.
            </p>
            <Button href="#our-products" className={styles.cta}>Read More</Button>
          </div>
          <div className={styles.imageWrap}>
            <img
              src="/images/solutions.png"
              alt="Jockey on horse during race"
              className={styles.image}
              onError={(e) => {
                e.target.style.display = 'none';
                const fallback = e.target.nextElementSibling;
                if (fallback) fallback.classList.add(styles.fallbackVisible);
              }}
            />
            <div className={styles.fallback} aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Solutions;
