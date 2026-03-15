import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom'; // ADD THIS IMPORT
import logo from '../assets/logo-Hiregic.jpeg';
import vid from '../assets/video1.mp4';
import slide1 from '../assets/slide1.jpeg';
import slide2 from '../assets/slide2.jpeg';
import slide3 from '../assets/slide3.jpeg';
import slide4 from '../assets/slide4.jpeg';
import slide5 from '../assets/slide5.jpeg';
import slide6 from '../assets/slide6.jpeg';
import './FrontPage.css';

const mediaItems = [slide1, slide2, slide3, slide4, slide5, slide6];

function FrontPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef(null);
  const intervalRef = useRef(null);
  const navigate = useNavigate(); // ADD THIS HOOK

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % mediaItems.length);
    }, 4000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
  }, [currentIndex]);

  const goToSlide = (index) => {
    setCurrentIndex(index % mediaItems.length);
  };

  // Button click handlers
  const handleHireTalentClick = () => {
    window.open('https://surveymars.com/q/mRjRiABbi', '_blank', 'noopener,noreferrer');
  };

  const handleGetJobClick = () => {
    window.open('https://surveymars.com/q/7XWHGKoge', '_blank', 'noopener,noreferrer');
  };

  // Navigate to Contact page
  const handleContactUsClick = () => {
    navigate('/contact');
  };

  const para = "Hiregic is a premier consultancy dedicated to driving organizational success through a strategic blend of talent acquisition and modern marketing solutions.";

  const aboutPara = "At Hiregic, we redefine talent acquisition with a strategic, data-driven approach that delivers measurable results. Our team of seasoned recruitment experts combines decades of industry experience with cutting-edge AI technology to source, attract, and place top-tier candidates. We don't just fill positions; we build high-performing teams that drive business growth and innovation. Our proprietary matching algorithm analyzes skills, cultural fit, and long-term potential to ensure every placement is a perfect match. We specialize in executive search, technical hiring, and specialized roles across industries including technology, finance, healthcare, and manufacturing. Our employer branding services create compelling narratives that resonate with passive talent, positioning your organization as the employer of choice. We offer end-to-end solutions from talent mapping and market intelligence to onboarding and retention strategies. Clients choose Hiregic for our unmatched success rate, transparent process, and dedication to long-term partnerships. With a 95% placement retention rate and average time-to-hire 40% below industry average, our results speak for themselves. Whether you're scaling a startup or optimizing enterprise talent strategy, Hiregic delivers exceptional value. Experience the difference of working with a partner who truly understands your business goals and talent needs. Join thousands of satisfied clients who trust Hiregic for their most critical hiring initiatives.";

  return (
    <div className="page-wrapper">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <img src={logo} alt="Hiregic Logo" />
        </div>
        <div className="brand-title">Hiregic</div>
        <button className="btn-contact" onClick={handleContactUsClick}>
          Contact Us
        </button>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Partner in <span className="highlight">Strategic Growth</span>
            </h1>
            <p className="hero-description">{para}</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={handleHireTalentClick}>
                Hire Talent
              </button>
              <button className="btn-secondary" onClick={handleGetJobClick}>
                Get Job
              </button>
            </div>
          </div>
          <div className="hero-media">
            <video 
              src={vid} 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="hero-video"
            />
          </div>
        </section>

        {/* Slides Section */}
        <section className="slides-section">
          <h2 className="slides-title">Our Impact</h2>
          <div className="carousel-wrapper">
            <div className="carousel-container">
              <div className="carousel-track" ref={trackRef}>
                {mediaItems.map((item, index) => (
                  <div key={index} className="carousel-slide">
                    <img src={item} alt={`Slide ${index + 1}`} />
                  </div>
                ))}
                {mediaItems.map((item, index) => (
                  <div key={`dup-${index}`} className="carousel-slide">
                    <img src={item} alt={`Slide ${index + 1}`} />
                  </div>
                ))}
              </div>
              <button 
                className="carousel-arrow prev"
                onClick={() => goToSlide(currentIndex - 1)}
              >
                ‹
              </button>
              <button 
                className="carousel-arrow next"
                onClick={() => goToSlide(currentIndex + 1)}
              >
                ›
              </button>
            </div>
            <div className="carousel-dots">
              {mediaItems.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${currentIndex === index ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 300-WORD About Paragraph */}
        <section className="about-section">
          <div className="container">
            <h2 className="about-title">Why Choose Hiregic?</h2>
            <p className="about-text">{aboutPara}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default FrontPage;