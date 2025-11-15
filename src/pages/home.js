// src/pages/Home.jsx (Updated with black spaces and glowing effects)
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCounterAnimation, useMagneticButtons } from '../hooks/useAnimation';
import './home.css';

const Home = () => {
  useCounterAnimation();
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
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-image-main">
            <img 
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3840&q=80" 
              alt="African Savannah Silhouette"
              className="hero-img"
            />
            <div className="hero-overlay"></div>
          </div>
        </div>
        
        <div className="hero-content-container">
          <div className="hero-content animate-on-scroll">
            <div className="hero-text-content">
              <h1 className="hero-title">
                <span className="title-line">DISCOVER HIDDEN </span>
                <span className='flagship'> 
                  <span className='black'>K</span>
                  <span className='white'>E</span>
                  <span className='red'>N</span>
                  <span className='white'>Y</span>
                  <span className='green'>A</span>
                </span>
              </h1>
              <p className="hero-subtitle">
                Venture beyond the tourist trails and immerse yourself in authentic Kenyan experiences. 
                Connect directly with local communities, explore untouched landscapes, and create 
                memories that last a lifetime.
              </p>
             
              <div className="hero-buttons">
                <Link to="/homestays" className="btn btn-primary magnetic">
                  <span className="btn-text">Start Exploring</span>
                  <div className="btn-hover-effect"></div>
                </Link>
                <Link to="/experiences" className="btn btn-secondary magnetic">
                  <span className="btn-text">View Experiences</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Stats Section - Black Space */}
      <section className="black-section modern-stats">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>WHY CHOOSE TOURISMCONNECT?</h2>
            <p>Experience Kenya through authentic local connections</p>
          </div>

          <div className="stats-grid-modern">
            <div className="stat-card-modern animate-on-scroll">
              <div className="stat-icon">🏡</div>
              <h3 className="stat-title">Authentic Homestays</h3>
              <p className="stat-description">Live with local families and experience genuine Kenyan hospitality</p>
            </div>

            <div className="stat-card-modern animate-on-scroll">
              <div className="stat-icon">🌍</div>
              <h3 className="stat-title">Local Expert Guides</h3>
              <p className="stat-description">Explore hidden gems with guides who know the land and culture</p>
            </div>

            <div className="stat-card-modern animate-on-scroll">
              <div className="stat-icon">🎯</div>
              <h3 className="stat-title">Unique Experiences</h3>
              <p className="stat-description">From mountain treks to cultural ceremonies - experiences beyond tourism</p>
            </div>

            <div className="stat-card-modern animate-on-scroll">
              <div className="stat-icon">🤝</div>
              <h3 className="stat-title">Community Support</h3>
              <p className="stat-description">Your travel directly benefits local communities and preserves culture</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>OUR UNIQUE APPROACH</h2>
            <p>Travel differently, experience deeply</p>
          </div>

          <div className="features-grid">
            <div className="feature-card glow-card animate-on-scroll">
              <div className="feature-icon">🏡</div>
              <div className="feature-image">
                <img 
                  src="https://images.unsplash.com/photo-1610019352323-e1e77fdd32a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGtlbnlhbiUyMGhvbWVzdGVhZHxlbnwwfHwwfHx8MA%3D%3D" 
                  alt="Authentic Homestays"
                />
              </div>
              <h3>Authentic Homestays</h3>
              <p>Live with local families in traditional homes across Kenya's diverse communities</p>
            </div>

            <div className="feature-card glow-card animate-on-scroll">
              <div className="feature-icon">🌍</div>
              <div className="feature-image">
                <img 
                  src="https://plus.unsplash.com/premium_photo-1683376198144-903d9713e8d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGtlbnlhbiUyMCUyMGxvY2FsJTIwZ3VpZGVzfGVufDB8fDB8fHww" 
                  alt="Local Guides"
                />
              </div>
              <h3>Local Expert Guides</h3>
              <p>Explore hidden gems with guides who know the land, culture, and secrets</p>
            </div>

            <div className="feature-card glow-card animate-on-scroll">
              <div className="feature-icon">🎯</div>
              <div className="feature-image">
                <img 
                  src="https://images.unsplash.com/photo-1723643343026-b42936dba48e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGFmcmljYW4lMjBicmVhZHdvcmt8ZW58MHx8MHx8fDA%3D" 
                  alt="Unique Experiences"
                />
              </div>
              <h3>Unique Experiences</h3>
              <p>From mountain treks to cultural ceremonies - experiences you won't find elsewhere</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hidden Gems Section - Black Space */}
      <section className="black-section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2>HIDDEN GEMS OF KENYA</h2>
            <p>Discover places most tourists never see</p>
          </div>

          <div className="gems-grid">
            <div className="gem-card glow-card animate-on-scroll">
              <div className="gem-image">
                <img 
                  src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
                  alt="Chyulu Hills"
                />
                <div className="gem-overlay">
                  <h3>Chyulu Hills</h3>
                  <p>Green hills of paradise between Amboseli and Tsavo</p>
                </div>
              </div>
            </div>

            <div className="gem-card glow-card animate-on-scroll">
              <div className="gem-image">
                <img 
                  src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
                  alt="Lake Magadi"
                />
                <div className="gem-overlay">
                  <h3>Lake Magadi</h3>
                  <p>Stunning pink soda lake in the Great Rift Valley</p>
                </div>
              </div>
            </div>

            <div className="gem-card glow-card animate-on-scroll">
              <div className="gem-image">
                <img 
                  src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
                  alt="Mathews Range"
                />
                <div className="gem-overlay">
                  <h3>Mathews Range</h3>
                  <p>Ancient forest with unique wildlife and breathtaking views</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Black Space with Glowing Effect */}
      <section className="cta-section-final black-section">
        <div className="cta-background">
          <img 
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=3840&q=80" 
            alt="African Savannah Sunset"
          />
          <div className="cta-overlay"></div>
        </div>
        
        <div className="cta-section-modern">
          <div className="cta-glow"></div>
          <div className="cta-glow"></div>
          <div className="cta-content-final animate-on-scroll">
            <h2 className="cta-title">READY FOR AUTHENTIC ADVENTURE?</h2>
            <p className="cta-subtitle">Join thousands who've discovered the real Kenya beyond the guidebooks</p>
            <div className="cta-buttons-final">
              <Link to="/signup" className="btn btn-primary btn-large magnetic">
                <span className="btn-text">Book Homestay</span>
                <div className="btn-hover-effect"></div>
              </Link>
              <Link to="/experiences" className="btn btn-secondary btn-large magnetic">
                <span className="btn-text">Browse Experiences</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;