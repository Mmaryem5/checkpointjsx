import React from 'react';
import product from './product.js';

const Image = () => {
  return (
    <div className="product-image mb-3">
      <img 
        src={product.imageUrl} 
        alt={product.name}
        className="img-fluid rounded shadow-sm"
        style={{ maxHeight: '250px', objectFit: 'cover' }}
      />
    </div>
  );
};

export default Image;
