import React from 'react';
import { Container } from '../../common';
import styles from './Footer.module.css';

const QUICK_LINKS = [
  { label: 'Shop', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Bundles', href: '#' },
  { label: 'Contact', href: '#' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.badgeWrap}>
              <img
                src="/images/footer-badge.png"
                alt="Drug Free"
                className={styles.badge}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
                }}
              />
              <div className={styles.fallback} aria-hidden="true" />
            </div>
            <div>
              <h4 className={styles.brandTitle}>
                <span className={styles.brandAccent}>Trust</span> in Every Scoop
              </h4>
              <p className={styles.brandText}>Non-swabbable formulas for your peace of mind</p>
            </div>
          </div>
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul>
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={styles.footerLink}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contacts us</h4>
            <div className={styles.contactRow}>
              <span className={styles.icon} data-icon="mail" aria-hidden="true" />
              <span>contact@company.com</span>
            </div>
            <div className={styles.contactRow}>
              <span className={styles.icon} data-icon="phone" aria-hidden="true" />
              <span>(414) 687 - 5892</span>
            </div>
            <div className={styles.contactRow}>
              <span className={styles.icon} data-icon="pin" aria-hidden="true" />
              <span>794 Mcallister St San Francisco, 94102</span>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>Copyright © 2024 The Trainer Locker</p>
          <p>All Rights Reserved | Terms and Conditions | Privacy Policy</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
