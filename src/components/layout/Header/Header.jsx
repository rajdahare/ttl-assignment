import React, { useState } from 'react';
import { Container } from '../../common';
import styles from './Header.module.css';

/**
 * Main header – below red bar, in flow: logo + nav (no Shop Now)
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const LINKS = [
    { label: 'Shop All', href: '#' },
    { label: 'Shop by Benefits', href: '#' },
    { label: 'About', href: '#' },
    { label: 'Bundles', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <a href="/" className={styles.brand} aria-label="The Trainers Locker">
            <img
              src="/images/logo.png"
              alt="The Trainers Locker"
              className={styles.logoImage}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling?.classList.add(styles.fallbackVisible);
              }}
            />
            {/* <span className={styles.logoFallback}>THE TRAINERS LOCKER</span> */}
          </a>
          <nav className={[styles.nav, menuOpen && styles.navOpen].join(' ')}>
            <ul className={styles.links}>
              {LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={styles.link}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.actions}>
            <button type="button" className={styles.iconBtn} aria-label="Search">
              <span className={styles.icon} data-icon="search" />
            </button>
            <button type="button" className={styles.iconBtn} aria-label="Cart">
              <span className={styles.icon} data-icon="bag" />
            </button>
            <button type="button" className={styles.iconBtn} aria-label="Account">
              <span className={styles.icon} data-icon="user" />
            </button>
          </div>
          <button
            type="button"
            className={styles.burger}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
          </button>
        </div>
      </Container>
    </header>
  );
}

export default Header;
