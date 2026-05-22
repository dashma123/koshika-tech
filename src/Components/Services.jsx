import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Mobile from "../assets/Mobile.png";
import Business from "../assets/Business.jpg";
import Management from "../assets/Management.png";
import "./Services.css";

const services = [
  {
    title: "Management System",
    subtitle: "Flexible Platform",
    description:
      "Flexibly tailored management solutions for efficient business operations. Reliable, scalable, and built to fit your needs perfectly.",
    image: Management,
  },
  {
    title: "Business Website",
    subtitle: "Conversion Focused System",
    description:
      "We create sleek, responsive, and SEO-optimized business websites tailored to showcase your brand. Our sites are built for performance, ensuring a seamless experience for your customers across all devices.",
    image: Business,
  },
  {
    title: "Mobile Application",
    subtitle: "Custom Apps",
    description:
      "We design and develop high-performance mobile applications tailored to your business needs. Our apps are user-friendly, scalable, and optimized for both iOS and Android, delivering a seamless experience for your users.",
    image: Mobile,
  },
];

const Services = () => {
  return (
    <section className="services-section">
      {/* Section title with decorative line */}
      <div className="services-title-wrapper">
        <h2 className="services-title">Services</h2>
        <div className="services-line"></div>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div
            key={index}
            className={`service-card ${index % 2 === 1 ? "reverse" : ""}`}
          >
            {/* Image wrapper */}
            <div className="service-image-wrapper">
              <img 
                src={service.image} 
                alt={service.title}
                className="service-image"
              />
            </div>

            {/* Text content */}
            <div className="service-text">
              <h3>{service.title}</h3>
              {/* Apply gradient only to "Flexible Platform" */}
              <h4 className={service.subtitle === "Flexible Platform" ? "gradient-text" : ""}>
                {service.subtitle}
              </h4>
              <p>{service.description}</p>
              
              {/* Divider line */}
              <div className="service-text-line"></div>
              
              {/* Call to action */}
              <Link to="/get-quote" className="service-button">
                Get Quote <FiArrowRight className="arrow-icon" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;