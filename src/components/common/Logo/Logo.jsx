import React, { useState } from 'react';
import styles from './Logo.module.css';

const LOGO_IMAGE_SRC = '/images/logo.png';

/**
 * TTL logo – image when available, fallback to circle + "TTL" and "TRUE TO LIFE"
 */
export function Logo({ variant = 'default', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const useImage = LOGO_IMAGE_SRC && !imgFailed;

  return (
    <a href="#hero" className={[styles.logo, styles[variant], className].join(' ')} aria-label="TTL Home">
      {useImage ? (
        <img
          src={LOGO_IMAGE_SRC}
          alt="TTL - True To Life"
          className={styles.logoImage}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <>
          <span className={styles.circle}>
            <span className={styles.ttl}>TTL</span>
          </span>
          <span className={styles.tagline}>TRUE TO LIFE</span>
        </>
      )}
    </a>
  );
}

export default Logo;
