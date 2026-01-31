import React from 'react';
import { Container } from '../../common';
import styles from './TopBar.module.css';

/**
 * Top strip – red bg, single centered line (does not cross into header/hero)
 */
export function TopBar() {
  return (
    <div className={styles.topBar}>
      <Container>
        <p className={styles.text}>
          <span className={styles.icon} aria-hidden="true">⚡</span>
          UNLOCK THE PRE-RACE PASTE Find the sprint to be finish! 1 FREE with a 7 pack
        </p>
      </Container>
    </div>
  );
}

export default TopBar;
