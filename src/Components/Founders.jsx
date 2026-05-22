import React from "react";
import sajan from "../assets/sajan.jpg";
import prajwol from "../assets/prajwol.jpg";
import { Link } from "react-router-dom";
import "./Founders.css";

// Array containing founder information
const founders = [
  {
    name: "Prazol Basnet",
    role: "Co-Founder",
    quote:
      "We grow by staying close to what matters most: solving client needs, one smart solution at a time.",
    image: prajwol,
  },
  {
    name: "Sajan Siwa",
    role: "Co-Founder",
    quote:
      "Building a great software is about solving real problems with simple, scalable solutions.",
    image: sajan,
  }
];

const Founders = () => {
  return (
    <section className="founders-section">
      {/* Displays founder cards */}
      <div className="founders-container">
        {founders.map((founder, index) => (
          <div key={index} className="founder-card">
            <img
              src={founder.image}
              alt={founder.name}
              className="founder-photo"
            />
            <h3>{founder.name}</h3>
            <h4>{founder.role}</h4>
            <p>{founder.quote}</p>
          </div>
        ))}
      </div>
      
      {/* Call-to-action section */}
      <h2 className="cta-heading">Accelerate Your Growth</h2>
      <Link to="/contact" className="cta-button">
        Contact Us
      </Link>
    </section>
  );
};

export default Founders;