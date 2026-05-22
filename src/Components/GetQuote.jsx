import React, { useState } from 'react';
import './GetQuote.css';

const GetQuote = () => {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    companyName: '',
    phone: '',
    projectType: [],
    message: ''
  });

  const [errors, setErrors] = useState({});

  const handleCheckboxChange = (e) => {
    const value = e.target.value;
    
    setFormData((prev) => {
      const alreadySelected = prev.projectType.includes(value);
      
      return {
        ...prev,
        projectType: alreadySelected
          ? prev.projectType.filter((item) => item !== value)
          : [...prev.projectType, value],
      };
    });

    // Clear error when user selects a project type
    if (errors.projectType) {
      setErrors({ ...errors, projectType: "" });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Project Type validation
    if (formData.projectType.length === 0) {
      newErrors.projectType = "Please select at least one project type";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Scroll to first error
      const firstError = document.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    alert("Thank you! Your quote request has been submitted.");
    
    // Reset form after submission
    setFormData({
      email: '',
      fullName: '',
      companyName: '',
      phone: '',
      projectType: [],
      message: ''
    });
    setErrors({});
  };

  return (
    <div className="get-quote-page">
      <h2>Ready to Bring Your Vision to Life?</h2>
      <p>We'd love to understand your requirements better. Please provide some information, and we'll tailor a quote just for you.</p>

      <form onSubmit={handleSubmit} className="get-quote-form">
        <label className="input-label">Email <span className="required">*</span></label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? "error" : ""}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}

        <label className="input-label">Full Name <span className="required">*</span></label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className={errors.fullName ? "error" : ""}
        />
        {errors.fullName && <span className="error-message">{errors.fullName}</span>}

        <label className="input-label">Company Name</label>
        <input
          type="text"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
        />

        <label className="input-label">Phone Number <span className="required">*</span></label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={errors.phone ? "error" : ""}
        />
        {errors.phone && <span className="error-message">{errors.phone}</span>}

        <label className="project-type-label">What is your project going to be? <span className="required">*</span></label>
        <div className="project-type-group">
          {['Website', 'Software', 'Mobile Application', 'Outsourcing'].map((type) => (
            <label key={type} className="radio-option">
              <input
                type="checkbox"
                value={type}
                checked={formData.projectType.includes(type)}
                onChange={handleCheckboxChange}
              />
              <span className="custom-radio"></span>
              {type}
            </label>
          ))}
        </div>
        {errors.projectType && <span className="error-message">{errors.projectType}</span>}

        <label className="input-label">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us more about your project..."
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default GetQuote;