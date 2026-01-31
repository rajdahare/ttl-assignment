import React from 'react';
import { Container } from '../../common';
import styles from './Benefits.module.css';

const ITEMS = [
  {
    id: 'returns',
    title: 'Returns Policy',
    description: "We’ve never had a return. That's how confident we are.",
    icon: 'box',
  },
  {
    id: 'delivery',
    title: 'Fast Delivery',
    description: 'Guaranteed next-day shipping across New Zealand and Australia.',
    icon: 'truck',
  },
  {
    id: 'support',
    title: 'Customer Support',
    description: 'Contact us for personalised recommendations.',
    icon: 'support',
  },
];

/**
 * Three benefit cards – light pink/red background
 */
export function Benefits() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          {ITEMS.map(({ id, title, description, icon }) => (
            <div key={id} className={styles.card}>
              <div className={styles.icon} aria-hidden="true">
                {icon === 'box' && (
                  <svg viewBox="0 0 24 24" className={styles.svg} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7l9-4 9 4" />
                    <path d="M3 7l9 4 9-4" />
                    <path d="M3 7v10l9 4 9-4V7" />
                    <path d="M12 11v10" />
                  </svg>
                )}
                {icon === 'truck' && (
                  <svg viewBox="0 0 24 24" className={styles.svg} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7h11v8H3z" />
                    <path d="M14 9h4l3 3v3h-7z" />
                    <circle cx="7" cy="18" r="1.5" />
                    <circle cx="18" cy="18" r="1.5" />
                    <path d="M5 11h3" />
                  </svg>
                )}
                {icon === 'support' && (
                  <svg viewBox="0 0 24 24" className={styles.svg} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a7 7 0 0 0-7 7v3a3 3 0 0 0 3 3h1" />
                    <path d="M12 3a7 7 0 0 1 7 7v3a3 3 0 0 1-3 3h-1" />
                    <path d="M9 15v-3a3 3 0 0 1 6 0v3" />
                    <path d="M12 19h3a2 2 0 0 0 2-2" />
                  </svg>
                )}
              </div>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.desc}>{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Benefits;
