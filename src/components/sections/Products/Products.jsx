import React from 'react';
import { Container } from '../../common';
import { ProductCard } from './ProductCard';
import { products } from '../../../data/products';
import styles from './Products.module.css';

/**
 * Our Top Products – slider of product cards
 */
export function Products() {
  return (
    <section id="our-products" className={styles.section}>
      <Container>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Our <span className={styles.core}>Core</span> Products
          </h2>
          <p className={styles.subtitle}>
            Keep your horse race-ready with our all-natural, performance-enhancing solutions.
          </p>
        </div>
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Products;
