// pages/Login.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMagneticButtons } from '../hooks/useAnimation';
import './auth.css';

const Login = () => {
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
          src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Kenyan Landscape"
        />
        <div className="auth-overlay"></div>
      </div>
      
      <div className="auth-content animate-on-scroll">
        <div className="auth-card">
          <div className="auth-header">
            <h1>WELCOME BACK</h1>
            <p>Sign in to your TourismConnect account</p>
          </div>
          
          <form className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="Enter your email" />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" placeholder="Enter your password" />
            </div>
            
            <div className="form-options">
              <label className="checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#forgot" className="forgot-link">Forgot password?</a>
            </div>
            
            <button type="submit" className="btn btn-primary btn-full magnetic">
              <span className="btn-text">Sign In</span>
            </button>
          </form>
          
          <div className="auth-divider">
            <span>OR</span>
          </div>
          
          <div className="auth-footer">
            <p>Don't have an account? <Link to="/signup" className="auth-link">Sign up here</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;