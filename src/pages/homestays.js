// pages/Homestays.jsx (Updated to match Experiences layout)
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMagneticButtons } from '../hooks/useAnimation';
import './experiences.css';

const Homestays = () => {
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

  const homestays = [
    {
      id: 1,
      name: "Maasai Family Homestay",
      location: "Maasai Mara",
      price: "$45",
      duration: "Per night",
      category: "Cultural",
      difficulty: "Family",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Live with a traditional Maasai family in authentic manyatta. Experience daily life, learn about traditions, and sleep under the stars.",
      highlights: ["Traditional Meals", "Cultural Activities", "Wildlife Viewing", "Family Experience"]
    },
    {
      id: 2,
      name: "Swahili Coastal House",
      location: "Lamu Island",
      price: "$65",
      duration: "Per night",
      category: "Beach",
      difficulty: "Luxury",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Traditional Swahili architecture with ocean views. Enjoy fresh seafood, dhow rides, and ancient town exploration.",
      highlights: ["Ocean View", "Traditional Architecture", "Seafood Meals", "Boat Tours"]
    },
    {
      id: 3,
      name: "Mount Kenya Farmstay",
      location: "Nyeri",
      price: "$35",
      duration: "Per night",
      category: "Mountain",
      difficulty: "Rural",
      image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Working farm at the foothills of Mount Kenya. Participate in farm activities and enjoy fresh organic produce.",
      highlights: ["Farm Activities", "Organic Food", "Mountain Views", "Hiking Trails"]
    },
    {
      id: 4,
      name: "Lakeside Cottage",
      location: "Lake Naivasha",
      price: "$55",
      duration: "Per night",
      category: "Lakeside",
      difficulty: "Premium",
      image: "https://images.unsplash.com/photo-1564013796-b-30d5c118bca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Peaceful retreat with hippo and bird watching. Perfect for nature lovers and photographers.",
      highlights: ["Lake Access", "Bird Watching", "Boat Rides", "Nature Walks"]
    },
    {
      id: 5,
      name: "Samburu Manyatta",
      location: "Samburu",
      price: "$40",
      duration: "Per night",
      category: "Cultural",
      difficulty: "Adventure",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Authentic Samburu cultural experience in the northern wilderness. Learn ancient traditions and survival skills.",
      highlights: ["Cultural Immersion", "Traditional Dancing", "Wilderness Skills", "Local Crafts"]
    },
    {
      id: 6,
      name: "Tea Plantation Bungalow",
      location: "Kericho",
      price: "$50",
      duration: "Per night",
      category: "Plantation",
      difficulty: "Scenic",
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Stay in the heart of Kenya's tea country. Participate in tea picking and processing activities.",
      highlights: ["Tea Tours", "Plantation Views", "Fresh Tea Tasting", "Countryside Walks"]
    }
  ];

  const categories = ["All", "Cultural", "Beach", "Mountain", "Lakeside", "Plantation"];

  return (
    <div className="page-container">
      <div className="page-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Authentic Homestays"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="animate-on-scroll">AUTHENTIC HOMESTAYS</h1>
          <p className="animate-on-scroll">Live like a local in traditional homes across Kenya's diverse communities</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Stats Section - Black Space */}
          

          {/* Filter Section - Black Space with Glow */}
          <div className="filter-section-modern animate-on-scroll">
            <div className="filter-header">
              <h2>Find Your Perfect Stay</h2>
              <p>Filter by category to find the ideal homestay experience</p>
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

          {/* Homestays Grid */}
          <div className="experiences-grid">
            {homestays.map((homestay, index) => (
              <div key={homestay.id} className="experience-card animate-on-scroll" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="experience-image">
                  <img src={homestay.image} alt={homestay.name} />
                  <div className="experience-badges">
                    <span className="badge category">{homestay.category}</span>
                    <span className="badge difficulty">{homestay.difficulty}</span>
                  </div>
                  <div className="experience-price">{homestay.price}</div>
                </div>
                
                <div className="experience-content">
                  <div className="experience-header">
                    <h3>{homestay.name}</h3>
                    <span className="duration">{homestay.duration}</span>
                  </div>
                  
                  <p className="experience-location">📍 {homestay.location}</p>
                  <p className="experience-description">{homestay.description}</p>
                  
                  <div className="experience-highlights">
                    <h4>Experience Includes:</h4>
                    <ul>
                      {homestay.highlights.map((highlight, idx) => (
                        <li key={idx}>✓ {highlight}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="experience-actions">
                    <button className="btn btn-primary magnetic">
                      <span className="btn-text">Book Now</span>
                    </button>
                    <button className="btn btn-outline magnetic">
                      <span className="btn-text">View Details</span>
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
              <h2 className="cta-title">Ready to Host Travelers?</h2>
              <p className="cta-subtitle">Join our network of homestay hosts and share your culture while earning extra income</p>
              <div className="cta-benefits">
                <div className="benefit-item">
                  <span className="benefit-icon">💰</span>
                  <span>Earn Extra Income</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🌍</span>
                  <span>Cultural Exchange</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">🏠</span>
                  <span>Flexible Hosting</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">📱</span>
                  <span>Easy Management</span>
                </div>
              </div>
              <Link to="/host-application" className="btn btn-primary btn-large magnetic">
                <span className="btn-text">Become a Host</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homestays;