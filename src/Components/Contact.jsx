// src/components/Contact.jsx

import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  // (All your 'useState' and 'handleSubmit' logic stays exactly the same)
  // ... (keep all the form logic from before) ...
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      setIsSubmitted(false);
      const API_ENDPOINT = 'https://vernanbackend.ezlab.in/api/contact-us/';
      try {
        const response = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (response.ok) {
          setIsSubmitted(true);
          setFormData({ name: '', email: '', phone: '', message: '' });
          setErrors({});
        } else {
          setErrors({ form: 'An error occurred. Please try again.' });
        }
      } catch (error) {
        setErrors({ form: 'Network error. Please check your connection.' });
      } finally {
        setIsLoading(false);
      }
    }
  };


  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* Left Side: Text Content (WITHOUT email/phone) */}
        <div className="contact-info">
           <p>
            Whether you have an idea, a question, or simply want
            to explore how V can work together, V're just a
            message away.
          </p>
          <p>Let's catch up over coffee.</p>
          <p>Great stories always begin with a good conversation</p>
          
          {/* THE .contact-details DIV HAS BEEN MOVED! 
          */}
        </div>

        {/* Right Side: Form (NOW INCLUDES email/phone) */}
        <div className="contact-form-wrapper">
          <h3>Join the Story</h3>
          <p>Ready to bring your vision to life? Let’s talk.</p>
          
          {isSubmitted ? (
            <div className="form-success-message">
              <h3>Form Submitted</h3>
              <p>Thank you! We'll be in touch soon.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              
              <div className="form-group">
                <label htmlFor="name">Your name*</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Your email*</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your message*</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>
              
              {errors.form && <span className="error-text error-form-general">{errors.form}</span>}

              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          )}

          {/* MOVED HERE! This is the new, correct location 
          */}
          <div className="contact-details">
            <a href="mailto:vernita@varnanfilms.co.in">vernita@varnanfilms.co.in</a>
            <span>+91 98716 84567</span>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;