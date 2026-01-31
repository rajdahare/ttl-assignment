import React from 'react';
import { Container, Button } from '../../common';
import styles from './Mission.module.css';

/**
 * Mission – "Elevate The Journey" – image left, text right
 */
export function Mission() {
  return (
    <section id="mission" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.imageWrap}>
            <img
              src="/images/mission.jpg"
              alt="Horse and rider jumping"
              className={styles.image}
              onError={(e) => {
                e.target.style.display = 'none';
                const fallback = e.target.nextElementSibling;
                if (fallback) fallback.classList.add(styles.fallbackVisible);
              }}
            />
            <div className={styles.fallback} aria-hidden="true" />
          </div>
          <div className={styles.text}>
            <span className={styles.label}>Mission.</span>
            <h2 className={styles.title}>Elevate The Journey.</h2>
            <p className={styles.body}>
              Our mission at TTL is to empower horse owners and riders with the highest quality supplements, meticulously crafted to support the vitality, strength, and endurance of their equine companions. We are dedicated to scientific innovation, ethical practices, and fostering a community where every horse can thrive.
            </p>
            <Button href="#our-products" className={styles.cta}>Read More</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Mission;
