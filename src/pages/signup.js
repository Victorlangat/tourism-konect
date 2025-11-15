// pages/Signup.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMagneticButtons } from '../hooks/useAnimation';
import './auth.css';

const Signup = () => {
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
    <div className="auth-container">
      <div className="auth-background">
        <img 
          src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Kenyan Adventure"
        />
        <div className="auth-overlay"></div>
      </div>
      
      <div className="auth-content animate-on-scroll">
        <div className="auth-card">
          <div className="auth-header">
            <h1>JOIN THE ADVENTURE</h1>
            <p>Create your TourismConnect account</p>
          </div>
          
          <form className="auth-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" placeholder="Enter your first name" />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" placeholder="Enter your last name" />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="Enter your email" />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" placeholder="Create a password" />
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" placeholder="Confirm your password" />
            </div>
            
            <div className="form-group">
              <label className="checkbox">
                <input type="checkbox" />
                <span>I agree to the Terms of Service and Privacy Policy</span>
              </label>
            </div>
            
            <button type="submit" className="btn btn-primary btn-full magnetic">
              <span className="btn-text">Create Account</span>
            </button>
          </form>
          
          <div className="auth-footer">
            <p>Already have an account? <Link to="/login" className="auth-link">Sign in here</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;