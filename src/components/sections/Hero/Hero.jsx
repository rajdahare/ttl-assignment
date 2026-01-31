import React from 'react';
import { Container } from '../../common';
import styles from './Hero.module.css';

const PILLS = [
  { id: 'racers', label: 'For Racers' },
  { id: 'jumpers', label: 'For Jumpers' },
  { id: 'riders', label: 'For Riders' },
  { id: 'all', label: 'For all Horses' },
];

/**
 * Hero – full-width horses image, headline, CTA, pill tabs
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bgWrap}>
        {/* Placeholder: replace with your Figma hero image */}
        <img
          src="/images/hero.gif"
          alt="Horses galloping"
          className={styles.bgImage}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
          }}
        />
        <div className={styles.fallback} aria-hidden="true">
          <div className={styles.fallbackGradient} />
        </div>
        <div className={styles.overlay} />
      </div>
      <Container className={styles.content}>
        <p className={styles.subheading}>MICROSECONDS MATTER</p>
        <h1 className={styles.headline}>
          Win your horserace
          <br />
          with TTL supplements
        </h1>
        <p className={styles.description}>
          Scientifically formulated racehorse supplements from the home of champions
        </p>
      </Container>
      <div className={styles.pillsWrap}>
        <Container>
          <div className={styles.pills}>
            {PILLS.map(({ id, label }) => (
              <button key={id} type="button" className={styles.pill}>
                {label}
              </button>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

export default Hero;
