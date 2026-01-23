import React, { useState, useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { ChevronRight, Zap, BookOpen, Users, TrendingUp, AlertCircle, Rocket, Star, CheckCircle2 } from 'lucide-react';
import { 
  statsData, 
  masterclasses, 
  programs, 
  articles, 
  testimonials, 
  communityStats,
  careerShiftFeatures,
  aiqFeatures
} from '../mock';
import '../styles/Home.css';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);
  const statsRef = useRef(null);
  const careerShiftRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [careerCardsVisible, setCareerCardsVisible] = useState(false);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Animate stats on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          statsData.forEach((stat, index) => {
            let current = 0;
            const increment = stat.value / 60;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                current = stat.value;
                clearInterval(timer);
              }
              setAnimatedStats((prev) => {
                const newStats = [...prev];
                newStats[index] = current;
                return newStats;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  // Animate career shift cards on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !careerCardsVisible) {
          setCareerCardsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (careerShiftRef.current) {
      observer.observe(careerShiftRef.current);
    }

    return () => observer.disconnect();
  }, [careerCardsVisible]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="dark-header">
        <div className="header-content">
          <div className="logo-section">
            <img 
              src="https://customer-assets.emergentagent.com/job_futurepods/artifacts/ujqro9f8_ai%20%281%29.png" 
              alt="Simplilearn.ai" 
              className="logo-image"
            />
          </div>
          <nav className="dark-nav">
            <a href="#" onClick={() => scrollToSection('hero')} className="dark-nav-link">Home</a>
            <a href="#aiq" className="dark-nav-link">AIQ Assessment</a>
            <a href="#masterclasses" className="dark-nav-link">Masterclasses</a>
            <a href="#programs" className="dark-nav-link">Programs</a>
            <a href="#community" className="dark-nav-link">Community</a>
            <div className="header-cta-buttons">
              <button className="btn-primary" onClick={() => scrollToSection('aiq')}>
                Measure Your AIQ
                <ChevronRight size={20} />
              </button>
              <button className="btn-primary-highlighted" onClick={() => scrollToSection('masterclasses')}>
                Join Live Masterclass
                <ChevronRight size={20} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="hero-title">
              Make Your Career
              <span className="hero-title-accent"> AI-Proof</span>
            </h1>
            <p className="hero-subtitle">
              AI won't replace you. Someone using AI will. Transform your career for the intelligence era with personalized assessments, live masterclasses, and expert guidance.
            </p>
            <div className="hero-cta">
              <button className="btn-primary-orange" onClick={() => scrollToSection('aiq')}>
                Measure Your AIQ
                <ChevronRight size={20} />
              </button>
              <button className="btn-primary-blue" onClick={() => scrollToSection('masterclasses')}>
                Join Live Masterclass
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="spline-container">
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </div>
          </div>
        </div>
        <div className="hero-background"></div>
      </section>

      {/* Career Shift Section */}
      <section className="career-shift-section" ref={careerShiftRef}>
        <div className="section-container">
          <h2 className="section-title centered">The Career Shift is Already Happening</h2>
          <p className="section-subtitle">
            AI isn't coming. It's here. And it's reshaping every role, every industry, every career path.
          </p>
          <div className="features-grid">
            {/* Card 1: Career Anxiety */}
            <div className={`feature-card anxiety-card ${careerCardsVisible ? 'visible' : ''}`}>
              <div className="feature-icon-container">
                <svg className="feature-icon-svg anxiety-icon" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="24" cy="24" r="20" stroke="#00FFD1" strokeWidth="2" className="anxiety-circle"/>
                  <path d="M24 14V24L30 30" stroke="#00FFD1" strokeWidth="2" strokeLinecap="round" className="anxiety-hand"/>
                  <circle cx="24" cy="24" r="2" fill="#00FFD1" className="anxiety-center"/>
                  <path d="M16 16L18 18M32 16L30 18M16 32L18 30M32 32L30 30" stroke="#00FFD1" strokeWidth="2" strokeLinecap="round" opacity="0.6" className="anxiety-marks"/>
                </svg>
              </div>
              <h3 className="feature-title">Career Anxiety</h3>
              <p className="feature-description">75% of professionals worry AI will impact their job. The question isn't if, but when and how.</p>
            </div>

            {/* Card 2: Rapid Disruption */}
            <div className={`feature-card disruption-card ${careerCardsVisible ? 'visible' : ''}`}>
              <div className="feature-icon-container">
                <svg className="feature-icon-svg disruption-icon" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 24H18L22 14L26 34L30 24H40" stroke="#00FFD1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="disruption-line"/>
                  <circle cx="24" cy="24" r="22" stroke="#00FFD1" strokeWidth="1" opacity="0.3" className="disruption-outer"/>
                  <defs>
                    <linearGradient id="sweepGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00FFD1" stopOpacity="0"/>
                      <stop offset="50%" stopColor="#00FFD1" stopOpacity="1"/>
                      <stop offset="100%" stopColor="#00FFD1" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="feature-title">Rapid Disruption</h3>
              <p className="feature-description">AI tools are replacing tasks and automating jobs. Skills have a half-life of 2.5 years.</p>
            </div>

            {/* Card 3: Exponential Opportunity */}
            <div className={`feature-card opportunity-card ${careerCardsVisible ? 'visible' : ''}`}>
              <div className="feature-icon-container">
                <svg className="feature-icon-svg opportunity-icon" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 40 L16 28 L24 32 L32 16 L40 20" stroke="#00FFD1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opportunity-path"/>
                  <circle cx="16" cy="28" r="3" fill="#00FFD1" opacity="0.6" className="opportunity-node-1"/>
                  <circle cx="24" cy="32" r="3" fill="#00FFD1" opacity="0.7" className="opportunity-node-2"/>
                  <circle cx="32" cy="16" r="3" fill="#00FFD1" opacity="0.8" className="opportunity-node-3"/>
                  <circle cx="40" cy="20" r="3" fill="#00FFD1" className="opportunity-node-4"/>
                  <path d="M32 16L36 12L40 8" stroke="#00FFD1" strokeWidth="2" strokeLinecap="round" className="opportunity-arrow"/>
                </svg>
              </div>
              <h3 className="feature-title">Exponential Opportunity</h3>
              <p className="feature-description">Early adopters are 10x more productive. AI-savvy professionals command 40% higher salaries.</p>
            </div>
          </div>
          <div className="choice-section">
            <p className="choice-heading">The choice is simple:</p>
            <p className="choice-text">Be disrupted by AI, or be amplified by it.</p>
          </div>
        </div>
      </section>

      {/* AIQ Assessment Section */}
      <section id="aiq" className="aiq-section">
        <div className="section-container">
          <div className="aiq-grid">
            <div className="aiq-content">
              <div className="aiq-badge">AI Readiness Score</div>
              <h2 className="section-title">What's Your AIQ?</h2>
              <p className="body-large">
                A personalized assessment that measures your AI readiness across 5 dimensions: technical fluency, strategic thinking, adaptability, creativity, and execution.
              </p>
              <div className="aiq-features">
                {aiqFeatures.map((feature) => (
                  <div key={feature.id} className="aiq-feature-item">
                    <CheckCircle2 className="feature-check-icon" size={24} />
                    <div>
                      <div className="feature-item-title">{feature.title}</div>
                      <div className="feature-item-desc">{feature.description}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-primary">
                Start Your AIQ Assessment
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="aiq-visual">
              <div className="aiq-demo">
                <div className="demo-header">
                  <span>Question 3 of 12</span>
                  <div className="aiq-score">
                    <span className="score-number">87</span>
                    <span className="score-label">Your AIQ</span>
                  </div>
                </div>
                <div className="demo-question">
                  <h3>Your team needs to summarize 500 customer reviews. What's your approach?</h3>
                  <div className="demo-options">
                    <div className="option">Manually read and categorize them</div>
                    <div className="option selected">Use AI to extract themes, then validate insights</div>
                    <div className="option">Use Excel to filter keywords</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Masterclasses Section */}
      <section id="masterclasses" className="masterclasses-section">
        <div className="section-container">
          <h2 className="section-title centered">Experience AI Live</h2>
          <p className="section-subtitle">
            2-hour immersive sessions with industry leaders. Build, learn, and ask questions in real-time.
          </p>
          <div className="masterclass-hero-image">
            <img 
              src="https://customer-assets.emergentagent.com/job_futurepods/artifacts/7w6e55d1_ChatGPT%20Image%20Jan%2023%2C%202026%2C%2012_53_32%20PM.png" 
              alt="AI Learning Community" 
            />
          </div>
          <div className="masterclasses-grid">
            {masterclasses.map((masterclass) => (
              <div key={masterclass.id} className="masterclass-card">
                <div className="masterclass-badge">{masterclass.label}</div>
                <div className="masterclass-time">{masterclass.time}</div>
                <h3 className="masterclass-title">{masterclass.title}</h3>
                <p className="masterclass-description">{masterclass.description}</p>
                <div className="masterclass-instructor">By {masterclass.instructor}</div>
                <div className="masterclass-footer">
                  <span className="masterclass-price">{masterclass.price}</span>
                  <button className="btn-secondary">Register Now</button>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary centered-btn">View All Masterclasses</button>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="programs-section">
        <div className="section-container">
          <h2 className="section-title centered">From Learning to Career Impact</h2>
          <p className="section-subtitle">
            Choose your path: quick wins, career transformation, or industry leadership.
          </p>
          <div className="programs-grid">
            {programs.map((program) => (
              <div key={program.id} className="program-card">
                <div className="program-duration">{program.duration}</div>
                <h3 className="program-title">{program.title}</h3>
                <p className="program-description">{program.description}</p>
                <div className="program-image">
                  <img src={program.image} alt={program.title} />
                </div>
                <ul className="program-features">
                  {program.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <div className="program-footer">
                  <div className="program-price">Starting at {program.price}</div>
                  <button className="btn-secondary">{program.ctaText}</button>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary centered-btn">Compare all programs</button>
        </div>
      </section>

      {/* Articles Section */}
      <section className="articles-section">
        <div className="section-container">
          <h2 className="section-title centered">Stay Ahead of The AI Curve</h2>
          <p className="section-subtitle">
            Daily insights, expert perspectives, and breaking news curated for career builders.
          </p>
          <div className="articles-grid">
            {articles.map((article) => (
              <div key={article.id} className={`article-card ${article.isFeatured ? 'featured' : ''}`}>
                <div className="article-label">{article.label}</div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-description">{article.description}</p>
                {article.isFeatured && (
                  <button className="btn-secondary">Read full article</button>
                )}
              </div>
            ))}
          </div>
          <button className="btn-primary centered-btn">Explore Learning Hub</button>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="community-section">
        <div className="section-container">
          <h2 className="section-title centered">Join 50,000+ Professionals Building Together</h2>
          <p className="section-subtitle">
            Real people, real transformations, real careers being built in the AI era.
          </p>
          
          <div className="community-stats-grid">
            {communityStats.map((stat) => (
              <div key={stat.id} className="community-stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="testimonial-carousel">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card ${index === currentTestimonial ? 'active' : ''}`}
              >
                <div className="testimonial-content">
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="#00FFD1" color="#00FFD1" />
                    ))}
                  </div>
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.avatar} alt={testimonial.name} className="author-avatar" />
                    <div className="author-info">
                      <div className="author-name">{testimonial.name}</div>
                      <div className="author-role">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-content">
            <h2 className="section-title centered">Your AI Career Journey Starts Today</h2>
            <p className="section-subtitle">
              The future belongs to those who adapt. Don't wait for disruption—create your own transformation.
            </p>
            <div className="cta-buttons">
              <button className="btn-primary">
                Start Your AIQ Assessment
                <ChevronRight size={20} />
              </button>
              <button className="btn-secondary">
                Join Live Masterclass
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="cta-features">
              <div className="cta-feature">✓ Free AIQ Assessment</div>
              <div className="cta-feature">✓ Instant results</div>
              <div className="cta-feature">✓ No commitment</div>
              <div className="cta-feature">✓ Expert guidance</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="logo-section">
                <img 
                  src="https://customer-assets.emergentagent.com/job_futurepods/artifacts/ujqro9f8_ai%20%281%29.png" 
                  alt="Simplilearn.ai" 
                  className="logo-image"
                />
              </div>
              <p className="footer-tagline">Making careers AI-proof, one professional at a time.</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Get Started</h4>
                <a href="#aiq">Measure Your AIQ</a>
                <a href="#masterclasses">Live Masterclasses</a>
                <a href="#programs">Browse Programs</a>
                <a href="#community">Join Community</a>
              </div>
              <div className="footer-column">
                <h4>Learn</h4>
                <a href="#">AI Insights</a>
                <a href="#">Articles</a>
                <a href="#">Videos</a>
                <a href="#">AI News</a>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#">About Us</a>
                <a href="#">Our Vision</a>
                <a href="#">Contact</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">© 2025 Simplilearn.ai. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;