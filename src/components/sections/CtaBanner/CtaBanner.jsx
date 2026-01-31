import React from 'react';
import { Container, Button } from '../../common';
import styles from './CtaBanner.module.css';

/**
 * CTA – "Take every performance stride to new heights"
 */
export function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.bgWrap}>
        <img
          src="/images/cta-banner.jpg"
          alt="Horse and rider in action"
          className={styles.image}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
          }}
        />
        <div className={styles.fallback} aria-hidden="true" />
      </div>
      <Container className={styles.content} style="float:left; margin-left: 0px !important;">
        <p className={styles.kicker}>Race-ready performance starts now</p>
        <p className={styles.body}>
          TTL racehorse supplements are uniquely formulated in the United States – the most competitive horse racing arena in the world – to give your horses the stamina and health they need to push the limits for the win.
        </p>
        <h2 className={styles.title}>
          Plus, they’re 100% drug-free, so you
          <br />
          can confidently train
        </h2>
        <Button href="#our-products" className={styles.cta}>Get Started Today!</Button>
      </Container>
    </section>
  );
}

export default CtaBanner;
