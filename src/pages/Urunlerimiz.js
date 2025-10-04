import React from 'react';
import { Link } from 'react-router-dom';
import './Urunlerimiz.css';

import tablet from '../images/tablet.jpg';
import damla from '../images/damla.jpg';
import sos from '../images/sos.jpg';
import tablet2 from '../images/tablet2.jpg';
import damla2 from '../images/damla2.jpg';


const Urunlerimiz = () => {
  const products = [
    { name: 'Sütlü Tablet Çikolata', image: tablet, category: 'Tablet' },
    { name: 'Bitter Tablet Çikolata', image: tablet2, category: 'Tablet' },
    { name: 'Sütlü Damla Çikolata', image: damla, category: 'Damla' },
    { name: 'Bitter Damla Çikolata', image: damla2, category: 'Damla' },
    { name: 'Çikolatalı Sos', image: sos, category: 'Sos' },
  ];

  return (
    <div className="urunlerimiz-container">
      <h2>ÜRÜNLERİMİZ</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <Link to="#" className="detail-button">Detay</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Urunlerimiz;
