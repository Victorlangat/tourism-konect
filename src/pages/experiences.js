// pages/Experiences.jsx (Updated with modern design)
import React, { useEffect } from 'react';
import { useMagneticButtons } from '../hooks/useAnimation';
import './Pages.css';
import './experiences.css';

const Experiences = () => {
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

  const experiences = [
    {
      id: 1,
      name: "Maasai Warrior Training",
      location: "Maasai Mara",
      price: "$75",
      duration: "4 hours",
      category: "Cultural",
      difficulty: "Moderate",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Learn traditional Maasai hunting skills and warrior traditions from authentic Maasai elders",
      highlights: ["Spear throwing", "Traditional dancing", "Warrior rituals", "Cultural storytelling"]
    },
    {
      id: 2,
      name: "Swahili Cooking Class",
      location: "Lamu Island",
      price: "$60",
      duration: "3 hours",
      category: "Culinary",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Cook authentic coastal dishes with local chefs in a traditional Swahili kitchen",
      highlights: ["Spice market tour", "Hands-on cooking", "Recipe booklet", "Beachside dining"]
    },
    {
      id: 3,
      name: "Mount Kenya Sunrise Hike",
      location: "Mount Kenya",
      price: "$120",
      duration: "Full day",
      category: "Adventure",
      difficulty: "Challenging",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Guided hike to witness breathtaking sunrise views from the foothills of Mount Kenya",
      highlights: ["Sunrise viewing", "Mountain flora", "Wildlife spotting", "Professional guide"]
    },
    {
      id: 4,
      name: "Traditional Beadwork Workshop",
      location: "Samburu",
      price: "$45",
      duration: "2 hours",
      category: "Artisan",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1723643343026-b42936dba48e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGFmcmljYW4lMjBicmVhZHdvcmt8ZW58MHx8MHx8fDA%3D",
      description: "Create traditional Kenyan jewelry with local Samburu artisans",
      highlights: ["Bead selection", "Traditional patterns", "Take-home creations", "Cultural exchange"]
    },
    {
      id: 5,
      name: "Safari Wildlife Tracking",
      location: "Tsavo National Park",
      price: "$95",
      duration: "6 hours",
      category: "Wildlife",
      difficulty: "Moderate",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Learn to track wildlife like a professional guide in Kenya's largest national park",
      highlights: ["Animal tracking", "Safari vehicle", "Expert ranger", "Photography opportunities"]
    },
    {
      id: 6,
      name: "Coffee Farm Experience",
      location: "Central Highlands",
      price: "$55",
      duration: "5 hours",
      category: "Agricultural",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "From bean to cup - experience the complete coffee making process on a local farm",
      highlights: ["Bean picking", "Roasting process", "Coffee tasting", "Farm lunch"]
    }
  ];

  const categories = ["All", "Cultural", "Adventure", "Culinary", "Wildlife", "Artisan", "Agricultural"];

  return (
    <div className="page-container">
      <div className="page-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Kenyan Experiences"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="animate-on-scroll">IMMERSIVE EXPERIENCES</h1>
          <p className="animate-on-scroll">Discover authentic Kenyan adventures beyond the ordinary</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Filter Section */}
          <div className="filter-section animate-on-scroll">
            <div className="filter-header">
              <h2>Find Your Adventure</h2>
              <p>Filter by category to find your perfect experience</p>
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

          {/* Experiences Grid */}
          <div className="experiences-grid">
            {experiences.map((experience, index) => (
              <div key={experience.id} className="experience-card animate-on-scroll" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="experience-image">
                  <img src={experience.image} alt={experience.name} />
                  <div className="experience-badges">
                    <span className="badge category">{experience.category}</span>
                    <span className="badge difficulty">{experience.difficulty}</span>
                  </div>
                  <div className="experience-price">{experience.price}</div>
                </div>
                
                <div className="experience-content">
                  <div className="experience-header">
                    <h3>{experience.name}</h3>
                    <span className="duration">{experience.duration}</span>
                  </div>
                  
                  <p className="location">📍 {experience.location}</p>
                  <p className="description">{experience.description}</p>
                  
                  <div className="experience-highlights">
                    <h4>Experience Highlights:</h4>
                    <ul>
                      {experience.highlights.map((highlight, idx) => (
                        <li key={idx}>✓ {highlight}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="experience-actions">
                    <button className="btn btn-primary magnetic">
                      <span className="btn-text">Book Now</span>
                    </button>
                    <button className="btn btn-outline magnetic">
                      <span className="btn-text">Learn More</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="experience-cta animate-on-scroll">
            <div className="cta-content">
              <h2>Can't Find What You're Looking For?</h2>
              <p>Contact us to create a custom experience tailored just for you</p>
              <button className="btn btn-primary magnetic">
                <span className="btn-text">Custom Experience</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiences;