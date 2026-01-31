import React from 'react';
import { Container } from '../../common';
import styles from './StayAhead.module.css';

const GALLERY_IMAGES = [
  '/images/gallery/1.jpg',
  '/images/gallery/2.jpg',
  '/images/gallery/3.jpg',
  '/images/gallery/4.jpg',
  '/images/gallery/5.jpg',
  '/images/gallery/6.jpg',
];

const SOCIAL = [
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'Twitter', href: '#', icon: 'twitter' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
];

/**
 * Stay Ahead of the Pace – image grid + social
 */
export function StayAhead() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.gallery}>
            {GALLERY_IMAGES.map((src, i) => (
              <div key={i} className={styles.galleryItem}>
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  className={styles.galleryImage}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
                  }}
                />
                <div className={styles.fallback} aria-hidden="true" />
              </div>
            ))}
          </div>
          <div className={styles.text}>
            <h2 className={styles.title}>Stay Ahead of the Pack</h2>
            <p className={styles.subtitle}>Sign up for tips, offers, and more</p>
            <form className={styles.form}>
              <input className={styles.input} type="email" placeholder="Type your email" />
              <button className={styles.submit} type="button">Subscribe Now →</button>
            </form>
            <div className={styles.social}>
              {SOCIAL.map(({ name, href, icon }) => (
                <a key={icon} href={href} className={styles.socialLink} aria-label={name}>
                  <span className={styles.socialIcon} data-icon={icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default StayAhead;
