// pages/Guides.jsx (Updated to match Experiences layout)
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMagneticButtons } from '../hooks/useAnimation';
import './experiences.css';

const Guides = () => {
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

  const guides = [
    {
      id: 1,
      name: "Samuel Kariuki",
      specialty: "Wildlife & Conservation",
      location: "Maasai Mara",
      price: "$85",
      duration: "Per day",
      category: "Wildlife",
      experience: "Expert",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Born and raised in the Mara, Samuel has extensive knowledge of wildlife behavior and conservation efforts.",
      highlights: ["Big Five Tracking", "Bird Watching", "Conservation Education", "Photography Tours"]
    },
    {
      id: 2,
      name: "Amina Hassan",
      specialty: "Coastal Culture & History",
      location: "Lamu Island",
      price: "$75",
      duration: "Per day",
      category: "Cultural",
      experience: "Expert",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Swahili culture expert with deep knowledge of coastal traditions, architecture, and culinary heritage.",
      highlights: ["Historical Tours", "Cultural Workshops", "Culinary Experiences", "Architecture Walks"]
    },
    {
      id: 3,
      name: "James Mwangi",
      specialty: "Mountain Trekking",
      location: "Mount Kenya",
      price: "$120",
      duration: "Per day",
      category: "Adventure",
      experience: "Expert",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Certified mountain guide with 100+ successful summit expeditions and wilderness first aid certification.",
      highlights: ["Summit Expeditions", "Nature Walks", "Photography Tours", "Safety Training"]
    },
    {
      id: 4,
      name: "Grace Wanjiru",
      specialty: "Bird Watching",
      location: "Lake Naivasha",
      price: "$65",
      duration: "Per day",
      category: "Wildlife",
      experience: "Specialist",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Ornithology expert with extensive knowledge of East African bird species and their habitats.",
      highlights: ["Bird Identification", "Habitat Exploration", "Photography Tips", "Conservation Talks"]
    },
    {
      id: 5,
      name: "Lekato Lenapir",
      specialty: "Samburu Culture",
      location: "Samburu",
      price: "$70",
      duration: "Per day",
      category: "Cultural",
      experience: "Native",
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Samburu elder with deep knowledge of traditional customs, survival skills, and wildlife tracking.",
      highlights: ["Cultural Immersion", "Traditional Skills", "Wildlife Tracking", "Storytelling"]
    },
    {
      id: 6,
      name: "David Kimani",
      specialty: "Photography Tours",
      location: "Various Locations",
      price: "$95",
      duration: "Per day",
      category: "Photography",
      experience: "Professional",
      image: "https://images.unsplash.com/photo-1506919258185-6078bba55d2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Professional photographer guiding you to capture Kenya's most breathtaking landscapes and wildlife.",
      highlights: ["Photo Techniques", "Golden Hour Shoots", "Equipment Guidance", "Editing Tips"]
    }
  ];

  const categories = ["All", "Wildlife", "Cultural", "Adventure", "Photography", "Culinary"];

  return (
    <div className="page-container">
      <div className="page-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Local Guides"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="animate-on-scroll">MEET OUR LOCAL GUIDES</h1>
          <p className="animate-on-scroll">Expert guides who know Kenya's hidden secrets and authentic experiences</p>
          <div className="hero-actions animate-on-scroll">
            <Link to="/guide-application" className="btn btn-primary magnetic">
              <span className="btn-text">Become a Guide</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Stats Section - Black Space */}
         

          {/* Filter Section - Black Space with Glow */}
          <div className="filter-section-modern animate-on-scroll">
            <div className="filter-header">
              <h2>Find Your Perfect Guide</h2>
              <p>Filter by specialty to find the ideal guide for your adventure</p>
            </div>
            <div className="filter-tags">
              {categories.map((category, index) => (
                <button 
                  key={category} 
                  className={`filter-tag ${index === 0 ? 'active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Guides Grid */}
          <div className="experiences-grid">
            {guides.map((guide, index) => (
              <div key={guide.id} className="experience-card animate-on-scroll" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="experience-image">
                  <img src={guide.image} alt={guide.name} />
                  <div className="experience-badges">
                    <span className="badge category">{guide.category}</span>
                    <span className="badge difficulty">{guide.experience}</span>
                  </div>
                  <div className="experience-price">{guide.price}</div>
                </div>
                
                <div className="experience-content">
                  <div className="experience-header">
                    <h3>{guide.name}</h3>
                    <span className="duration">{guide.duration}</span>
                  </div>
                  
                  <p className="experience-location">📍 {guide.location}</p>
                  <p className="experience-description">{guide.description}</p>
                  
                  <div className="experience-highlights">
                    <h4>Specialties:</h4>
                    <ul>
                      {guide.highlights.map((highlight, idx) => (
                        <li key={idx}>✓ {highlight}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="experience-actions">
                    <button className="btn btn-primary magnetic">
                      <span className="btn-text">Contact Guide</span>
                    </button>
                    <button className="btn btn-outline magnetic">
                      <span className="btn-text">View Profile</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section - Black Space with Glowing Effect */}
          <div className="cta-section-modern animate-on-scroll">
            <div className="cta-glow"></div>
            <div className="cta-glow"></div>
            <div className="cta-content">
              <h2 className="cta-title">Ready to Share Your Kenya?</h2>
              <p className="cta-subtitle">Join our network of passionate local guides and help travelers discover authentic Kenyan experiences</p>
              <div className="cta-benefits">
                <div className="benefit-item">
                  <span className="benefit-icon">💰</span>
                  <span>Flexible Work Opportunities</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">📚</span>
                  <span>Training & Certification</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🤝</span>
                  <span>Supportive Community</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">💸</span>
                  <span>Competitive Earnings</span>
                </div>
              </div>
              <Link to="/guide-application" className="btn btn-primary btn-large magnetic">
                <span className="btn-text">Apply to Be a Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guides;