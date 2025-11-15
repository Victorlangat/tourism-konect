// pages/About.jsx (Updated with consistent styling)
import React, { useEffect } from 'react';
import { useMagneticButtons } from '../hooks/useAnimation';
import './experiences.css';

const About = () => {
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
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="About TourismConnect"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="animate-on-scroll">ABOUT TOURISMCONNECT</h1>
          <p className="animate-on-scroll">Connecting travelers with authentic Kenyan experiences</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Stats Section - Black Space */}
          <section className="black-section modern-stats">
            <div className="section-header animate-on-scroll">
              <h2>OUR IMPACT IN NUMBERS</h2>
              <p>Making a difference in Kenyan tourism</p>
            </div>

            <div className="stats-grid-modern">
              <div className="stat-card-modern animate-on-scroll">
                <div className="stat-icon">🏡</div>
                <h3 className="stat-title">50+ Communities</h3>
                <p className="stat-description">Working with local communities across Kenya</p>
              </div>

              <div className="stat-card-modern animate-on-scroll">
                <div className="stat-icon">👥</div>
                <h3 className="stat-title">200+ Guides</h3>
                <p className="stat-description">Verified local experts and guides</p>
              </div>

              <div className="stat-card-modern animate-on-scroll">
                <div className="stat-icon">🌟</div>
                <h3 className="stat-title">10,000+ Travelers</h3>
                <p className="stat-description">Happy travelers with authentic experiences</p>
              </div>

              <div className="stat-card-modern animate-on-scroll">
                <div className="stat-icon">🗺️</div>
                <h3 className="stat-title">47 Counties</h3>
                <p className="stat-description">Covering all regions of Kenya</p>
              </div>
            </div>
          </section>

          {/* Story Section */}
          <div className="about-content">
            <div className="about-section animate-on-scroll">
              <div className="section-header">
                <h2>Our Story</h2>
                <p>From passion to purpose</p>
              </div>
              <div className="story-content">
                <p>
                  TourismConnect was born from a passion for sharing the real Kenya - the Kenya beyond 
                  the tourist brochures. Founded in 2020 by a group of local entrepreneurs and travel 
                  enthusiasts, we noticed that most visitors were missing out on the authentic experiences 
                  that make our country truly special.
                </p>
                <p>
                  We bridge the gap between curious travelers and local communities, creating meaningful 
                  connections that benefit everyone involved. Our platform empowers local guides, homestay 
                  hosts, and artisans while giving travelers unforgettable memories.
                </p>
              </div>
            </div>

            {/* Mission Section */}
            <div className="about-section animate-on-scroll">
              <div className="section-header">
                <h2>Our Mission</h2>
                <p>What drives us forward</p>
              </div>
              <div className="mission-content">
                <p>
                  To transform tourism in Kenya by creating sustainable economic opportunities for local 
                  communities while providing travelers with authentic, meaningful experiences that 
                  respect our culture and environment.
                </p>
              </div>
            </div>

            {/* Values Section - Black Space */}
            <section className="black-section">
              <div className="section-header animate-on-scroll">
                <h2>OUR VALUES</h2>
                <p>The principles that guide everything we do</p>
              </div>

              <div className="values-grid">
                <div className="value-card stat-card-modern animate-on-scroll">
                  <div className="value-icon">🌱</div>
                  <h3 className="stat-title">Sustainability</h3>
                  <p className="stat-description">We prioritize eco-friendly practices and support local conservation efforts</p>
                </div>

                <div className="value-card stat-card-modern animate-on-scroll">
                  <div className="value-icon">🤝</div>
                  <h3 className="stat-title">Community First</h3>
                  <p className="stat-description">Local communities receive fair compensation and maintain control over their cultural heritage</p>
                </div>

                <div className="value-card stat-card-modern animate-on-scroll">
                  <div className="value-icon">🎯</div>
                  <h3 className="stat-title">Authenticity</h3>
                  <p className="stat-description">Every experience is vetted to ensure genuine cultural immersion</p>
                </div>

                <div className="value-card stat-card-modern animate-on-scroll">
                  <div className="value-icon">💫</div>
                  <h3 className="stat-title">Excellence</h3>
                  <p className="stat-description">We maintain high standards for safety, quality, and customer satisfaction</p>
                </div>
              </div>
            </section>

            {/* Team CTA Section */}
            <div className="cta-section-modern animate-on-scroll">
              <div className="cta-glow"></div>
              <div className="cta-glow"></div>
              <div className="cta-content">
                <h2 className="cta-title">Join Our Mission</h2>
                <p className="cta-subtitle">Be part of the movement transforming Kenyan tourism</p>
                <div className="cta-benefits">
                  <div className="benefit-item">
                    <span className="benefit-icon">💼</span>
                    <span>Career Opportunities</span>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">🤝</span>
                    <span>Partnership Programs</span>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">🌍</span>
                    <span>Community Projects</span>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">📈</span>
                    <span>Growth Initiatives</span>
                  </div>
                </div>
                <button className="btn btn-primary btn-large magnetic">
                  <span className="btn-text">Get Involved</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;