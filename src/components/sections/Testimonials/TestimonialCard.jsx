import React from 'react';
import styles from './TestimonialCard.module.css';

export function TestimonialCard({ name, role, quote, image, avatar }) {
  return (
    <article className={styles.card}>
      <div className={styles.heroImage}>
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
      <p className={styles.quote}>{quote}</p>
      <div className={styles.footer}>
        <div className={styles.avatarWrap}>
          <img
            src={avatar || image}
            alt={name}
            className={styles.avatar}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
            }}
          />
          <div className={styles.fallback} aria-hidden="true" />
        </div>
        <div>
          <p className={styles.name}>{name}</p>
          <p className={styles.role}>{role}</p>
        </div>
      </div>
    </article>
  );
}

export default TestimonialCard;
