import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Company validation
    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert("Message sent successfully!");
    setFormData({
      name: "",
      email: "",
      company: "",
      message: "",
    });
    setErrors({});
  };

  return (
    <>
      <div className="contact-page">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Your Name <span className="required">*</span></label>
            <input
              type="text"
              name="name"
              placeholder=""
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? "error" : ""}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}

            <label>Email <span className="required">*</span></label>
            <input
              type="email"
              name="email"
              placeholder=""
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}

            <label>Group or Company <span className="required">*</span></label>
            <input
              type="text"
              name="company"
              placeholder=""
              value={formData.company}
              onChange={handleChange}
              className={errors.company ? "error" : ""}
            />
            {errors.company && <span className="error-message">{errors.company}</span>}

            <label>How can we help? <span className="required">*</span></label>
            <textarea
              name="message"
              placeholder=""
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? "error" : ""}
            ></textarea>
            {errors.message && <span className="error-message">{errors.message}</span>}

            <button type="submit">Send</button>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <svg className="contact-shape" viewBox="0 0 500 500">
            <defs>
              <linearGradient id="gradStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b44cff" />
                <stop offset="100%" stopColor="#2730ff" />
              </linearGradient>
            </defs>
            <path 
              d="M36.9,-45.7C48.7,-34,59.8,-23.3,61.3,-11.4C62.7,0.6,54.5,13.6,47.7,29.5C40.9,45.4,35.5,64.2,24.7,68.3C13.9,72.5,-2.5,62,-12.4,51.1C-22.4,40.1,-26,28.6,-34.8,17.9C-43.5,7.2,-57.5,-2.7,-59.7,-14C-61.8,-25.3,-52.2,-38.1,-40.3,-49.8C-28.4,-61.5,-14.2,-72.2,-0.8,-71.2C12.5,-70.2,25.1,-57.5,36.9,-45.7Z" 
              transform="translate(250 250)"
              stroke="url(#gradStroke)"
              fill="none"
              strokeWidth="0.5" 
            />
          </svg>
          <div className="contact-blob"></div>

          <h1 className="contact-title">
            Contact <br />
            <span className="title-us">
              <span className="us-line"></span>
              Us
            </span>
          </h1>

          <p className="contact-subtext">
            We are always looking forward to staying in touch with you.
          </p>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <div className="contact-footer">
        <div className="footer-left">
          <span>Call Us</span>
          <span className="footer-phone">+977 9764606018</span>
        </div>
        <div className="footer-right">
          <span>Send Us Email</span>
          <a href="mailto:contact@koshikatech.com" className="footer-email">
            contact@koshikatech.com
          </a>
        </div>
      </div>
    </>
  );
};

export default Contact;