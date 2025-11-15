// pages/Contact.jsx (Updated with consistent styling)
import React, { useEffect } from 'react';
import { useMagneticButtons } from '../hooks/useAnimation';
import './experiences.css';

const Contact = () => {
  useMagneticButtons();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-container">
      <div className="page-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Contact Us"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="animate-on-scroll">GET IN TOUCH</h1>
          <p className="animate-on-scroll">We'd love to help you plan your Kenyan adventure</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Contact Info Section - Black Space */}
          <section className="black-section modern-stats">
            <div className="section-header animate-on-scroll">
              <h2>CONTACT INFORMATION</h2>
              <p>Multiple ways to reach us</p>
            </div>

            <div className="contact-info-grid">
              <div className="contact-info-card stat-card-modern animate-on-scroll">
                <div className="contact-icon">📍</div>
                <h3 className="stat-title">Visit Our Office</h3>
                <p className="stat-description">TourismConnect House<br />Nairobi, Kenya</p>
              </div>

              <div className="contact-info-card stat-card-modern animate-on-scroll">
                <div className="contact-icon">📞</div>
                <h3 className="stat-title">Call Us</h3>
                <p className="stat-description">+254 700 123 456<br />Available 6AM-10PM EAT</p>
              </div>

              <div className="contact-info-card stat-card-modern animate-on-scroll">
                <div className="contact-icon">✉️</div>
                <h3 className="stat-title">Email Us</h3>
                <p className="stat-description">hello@tourismconnect.co.ke<br />Response within 24 hours</p>
              </div>

              <div className="contact-info-card stat-card-modern animate-on-scroll">
                <div className="contact-icon">💬</div>
                <h3 className="stat-title">Live Chat</h3>
                <p className="stat-description">Available on website<br />Instant support during business hours</p>
              </div>
            </div>
          </section>

          {/* Contact Form Section */}
          <div className="contact-form-section animate-on-scroll">
            <div className="section-header">
              <h2>Send Us a Message</h2>
              <p>We'll get back to you as soon as possible</p>
            </div>

            <div className="contact-form-container">
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      placeholder="Enter your full name" 
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="Enter your email" 
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    placeholder="What is this regarding?" 
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    rows="5" 
                    placeholder="Tell us about your inquiry..."
                    className="form-textarea"
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-full magnetic">
                  <span className="btn-text">Send Message</span>
                </button>
              </form>
            </div>
          </div>

          {/* FAQ Section - Black Space */}
          <section className="black-section">
            <div className="section-header animate-on-scroll">
              <h2>FREQUENTLY ASKED QUESTIONS</h2>
              <p>Quick answers to common questions</p>
            </div>

            <div className="faq-grid">
              <div className="faq-item stat-card-modern animate-on-scroll">
                <h3 className="stat-title">How do I book an experience?</h3>
                <p className="stat-description">Browse our experiences, select your preferred dates, and book directly through our platform. You'll receive instant confirmation.</p>
              </div>

              <div className="faq-item stat-card-modern animate-on-scroll">
                <h3 className="stat-title">What payment methods do you accept?</h3>
                <p className="stat-description">We accept credit cards, mobile money (M-Pesa), and bank transfers. All payments are secure and encrypted.</p>
              </div>

              <div className="faq-item stat-card-modern animate-on-scroll">
                <h3 className="stat-title">Can I customize my experience?</h3>
                <p className="stat-description">Absolutely! Contact us to create a custom itinerary tailored to your interests and preferences.</p>
              </div>

              <div className="faq-item stat-card-modern animate-on-scroll">
                <h3 className="stat-title">What's your cancellation policy?</h3>
                <p className="stat-description">We offer flexible cancellation with full refund up to 48 hours before your experience. Some activities may vary.</p>
              </div>
            </div>
          </section>

          {/* Emergency Contact CTA */}
          <div className="cta-section-modern animate-on-scroll">
            <div className="cta-glow"></div>
            <div className="cta-glow"></div>
            <div className="cta-content">
              <h2 className="cta-title">Need Immediate Assistance?</h2>
              <p className="cta-subtitle">Our emergency support team is available 24/7 for urgent matters</p>
              <div className="cta-benefits">
                <div className="benefit-item">
                  <span className="benefit-icon">🚨</span>
                  <span>24/7 Emergency Line</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🏥</span>
                  <span>Medical Assistance</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">👮</span>
                  <span>Security Support</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🔧</span>
                  <span>Travel Assistance</span>
                </div>
              </div>
              <div className="emergency-contact">
                <p className="emergency-number">Emergency: +254 711 123 456</p>
                <button className="btn btn-primary magnetic">
                  <span className="btn-text">Call Emergency Line</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;