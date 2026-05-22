import React from 'react';
import { Link } from 'react-router-dom';
import logoGif from '../assets/koshika.gif'; 
import Services from './Services';
import Founders from './Founders';
import Blog from './Blog';
import Footer from './Footer';
import Customers from './Customers';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            <span className="white-text">Create a</span> <br />
            <span className="gradient-text">Powerful Online</span> <br />
            <span className="white-text">Presence</span>
          </h1>
          <p>
            Join us on a journey that will set you apart <br />from your  
            competitors and give you the extra edge to grow your  
            <br />
            business.
          </p>
          {/* Link to quote page */}
          <Link to="/get-quote" className="cta-button">
            Get Started
          </Link>
        </div>
        <div className="hero-image">
          <img src={logoGif} alt="Koshika Logo GIF" />
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>Software Company</h2>
        <p>
          At Koshika Tech, we specialize in crafting high-performance, custom-designed websites 
          and applications that help businesses and individuals amplify their brand presence. 
          We cater to growing businesses seeking to elevate their brand value and establish 
          a strong foothold in their industry. Our solutions are built with a focus on intuitive 
          user experience, seamless functionality, and maximizing conversions. Whether you need 
          a stunning website or a feature-rich application, we ensure our designs not only meet 
          your unique requirements but also drive measurable results. Partner with us to transform 
          your digital vision into reality and create a lasting impact in your industry.
        </p>
      </section>

      <Customers />
      <Services />
      <Founders />
      <Blog />
      <Footer />
    </div>
  );
};

export default Landing;