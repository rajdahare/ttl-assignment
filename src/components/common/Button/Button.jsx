import React from 'react';
import styles from './Button.module.css';

/**
 * Reusable CTA button – Figma: red bg, white text, rounded
 */
export function Button({ children, variant = 'primary', type = 'button', href, className = '', ...props }) {
  const classList = [styles.btn, styles[variant], className].filter(Boolean).join(' ');
  const content = <span className={styles.content}>{children}</span>;

  if (href) {
    return (
      <a href={href} className={classList} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classList} {...props}>
      {content}
    </button>
  );
}

export default Button;
