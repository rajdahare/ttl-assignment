import React from 'react';
import { Container } from '../../common';
import { TestimonialCard } from './TestimonialCard';
import { testimonials } from '../../../data/testimonials';
import styles from './Testimonials.module.css';

/**
 * Trusted by customers – testimonial slider
 */
export function Testimonials() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.header}>
          <p className={styles.kicker}>Trusted by trainers</p>
          <h2 className={styles.title}>across New Zealand and Australia</h2>
          <p className={styles.subtitle}>
            Outperform the competition. Your horse’s energy, stamina, and recovery can be the 1% difference between first and second place. Combat fatigue, muscle stiffness, and cramping with TTL’s top-selling products, formulated for optimal performance and endurance.
          </p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
