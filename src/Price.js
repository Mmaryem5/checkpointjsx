import React from 'react';
import product from './product.js';

const Price = () => {
  return (
    <div className="product-price mb-3">
      <span className="price-label text-muted">Price: </span>
      <span className="price-value fw-bold text-success fs-4">
        {product.price}
      </span>
    </div>
  );
};

export default Price;
