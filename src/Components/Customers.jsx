import React from 'react';
import './Customers.css';
import localFarm from '../assets/localfarm.png';
import ayesa from '../assets/ayesa.png';
import coffee from '../assets/coffee.png';
import sudhan from '../assets/sudhan.png';
import seed from '../assets/seed.png';
import wave from '../assets/wave.png';
import eggnepal from '../assets/eggnepal.png';

const Customers = () => {
  // Array of customer logos
  const logos = [
    { id: 1, name: 'Local Farm', image: localFarm },
    { id: 2, name: 'Ayesa', image: ayesa },
    { id: 3, name: 'Coffee', image: coffee },
    { id: 4, name: 'Sudhan', image: sudhan },
    { id: 5, name: 'Seed', image: seed },
    { id: 6, name: 'Wave', image: wave },
    { id: 7, name: 'Eggnepal', image: eggnepal },
  ];

  // Duplicate logos to create seamless infinite scrolling effect
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="customers-section">
      <div className="logos-container">
        <div className="logos-scroll">
          {duplicatedLogos.map((logo, index) => (
            <div key={`${logo.id}-${index}`} className="logo-circle">
              <img src={logo.image} alt={logo.name} draggable="false" />
            </div>
          ))}
        </div>
      </div>
      <h2 className="customers-title">
        Trusted by Emerging Believers
      </h2>
    </div>
  );
};

export default Customers;