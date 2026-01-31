import React, { useRef, useState, useEffect } from 'react';
import styles from './Slider.module.css';

/**
 * Horizontal slider with prev/next arrows and optional scroll-snap
 */
export function Slider({
  children,
  className = '',
  itemWidth = 280,
  gap = 24,
  showArrows = true,
  edgePadding = '0px',
}) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState);
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      ro.disconnect();
    };
  }, [children]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = (itemWidth + gap) * 2;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <div className={[styles.wrap, className].join(' ')}>
      {showArrows && (
        <>
          <button
            type="button"
            className={[styles.arrow, styles.prev, !canScrollLeft && styles.hidden].join(' ')}
            aria-label="Previous"
            onClick={() => scroll('prev')}
          />
          <button
            type="button"
            className={[styles.arrow, styles.next, !canScrollRight && styles.hidden].join(' ')}
            aria-label="Next"
            onClick={() => scroll('next')}
          />
        </>
      )}
      <div
        ref={scrollRef}
        className={styles.track}
        style={{ paddingLeft: edgePadding, paddingRight: edgePadding }}
      >
        <div className={styles.slider} style={{ gap: `${gap}px` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Slider;
