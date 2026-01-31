import React from 'react';
import { Container, Button } from '../../common';
import styles from './Subscribe.module.css';

const BENEFITS = [
  'Save Upto 20%',
  'From as little as $0.70 a day',
  'Pause or cancel anytime',
];

/**
 * Subscribe & Save – email input + benefits list
 */
export function Subscribe() {
  return (
    <section id="contact" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.text}>
            <h2 className={styles.title}>
              <span className={styles.titleAccent}>Subscribe</span> &amp; Save
            </h2>
            <p className={styles.subtitle}>Lorem ipsum dolor sit amet consectetur.</p>
            <ul className={styles.benefits}>
              {BENEFITS.map((item) => (
                <li key={item} className={styles.benefit}>{item}</li>
              ))}
            </ul>
            <Button className={styles.cta} href="#our-products">Shop Now</Button>
          </div>
          <div className={styles.imageWrap}>
            <img
              src="/images/subscribe-bg.jpg"
              alt="Grass background"
              className={styles.bgImage}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
              }}
            />
            <div className={styles.fallback} aria-hidden="true" />
            <img
              src="/images/subscribe-products.png"
              alt="Product stack"
              className={styles.productImage}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Subscribe;
