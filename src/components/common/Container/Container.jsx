import React from 'react';
import styles from './Container.module.css';

/**
 * Max-width wrapper for section content – consistent gutters
 */
export function Container({ children, className = '', narrow }) {
  return (
    <div className={[styles.container, narrow && styles.narrow, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export default Container;
