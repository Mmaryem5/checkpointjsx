import React from 'react';
import product from './product.js';

const Description = () => {
  return (
    <p className="product-description text-muted mb-3">
      {product.description}
    </p>
  );
};

export default Description;
