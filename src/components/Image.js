import React from 'react';
import products from '../product';

function Image({ index }) {
    return (
        <img
            src={products[index]?.imageUrl}
            alt={products[index]?.name}
            style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }}
        />
    );
}

export default Image;