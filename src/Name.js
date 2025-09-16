import React from 'react';
import product from './product.js';

const Name = () => {
  return (
    <h2 className="product-name text-primary mb-3">
      {product.name}
    </h2>
  );
};

export default Name;
