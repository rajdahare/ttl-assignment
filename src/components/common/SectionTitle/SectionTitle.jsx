import React from 'react';
import styles from './SectionTitle.module.css';

/**
 * Section heading with optional red small label and subtext
 */
export function SectionTitle({ label, title, subtitle, className = '' }) {
  return (
    <div className={[styles.wrap, className].join(' ')}>
      {label && <span className={styles.label}>{label}</span>}
      {title && <h2 className={styles.title}>{title}</h2>}
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;
