import React from 'react';
import './Sertifikalar.css';

import cert1 from '../images/cert1.jpg';
import cert2 from '../images/cert2.jpg';
import cert3 from '../images/cert3.jpg';

const Sertifikalar = () => {
  const certificates = [
    { name: 'ISO 9001', image: cert1 },
    { name: 'ISO 22000', image: cert2 },
    { name: 'Helal Gıda', image: cert3 },
  ];

  return (
    <div className="sertifikalar-container">
      <h2>SERTİFİKALARIMIZ</h2>
      <div className="sertifika-grid">
        {certificates.map((cert, index) => (
          <div className="sertifika-card" key={index}>
            <img src={cert.image} alt={cert.name} />
            <h3>{cert.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sertifikalar;
