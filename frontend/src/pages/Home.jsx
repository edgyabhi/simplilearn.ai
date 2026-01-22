import React, { useState, useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { ChevronRight, Zap, Users, Target, Award, Mail, Linkedin, Twitter, CheckCircle2, ArrowRight } from 'lucide-react';
import { statsData, useCases, testimonials, experts, clientLogos, podSteps } from '../mock';
import '../styles/Home.css';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    duration: ''
  });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);
  const statsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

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
                newStats[index] = Math.floor(current);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted (mock):', formData);
    alert('Thank you! Your request has been received (mock submission).');
    setFormData({
      name: '',
      email: '',
      company: '',
      projectType: '',
      duration: ''
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="dark-header">
        <div className="header-content">
          <div className="logo-section">
            <Zap className="logo-icon" size={32} />
            <span className="logo-text">Simplilearn.ai</span>
          </div>
          <nav className="dark-nav">
            <a href="#about" className="dark-nav-link">About</a>
            <a href="#services" className="dark-nav-link">Services</a>
            <a href="#experts" className="dark-nav-link">Experts</a>
            <a href="#contact" className="dark-nav-link">Contact</a>
            <button className="btn-primary" onClick={scrollToContact}>
              Request a Pod
              <ArrowRight size={20} />
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="hero-title">
              Build Your AI Dream Team.
              <span className="hero-title-accent"> Instantly.</span>
            </h1>
            <p className="hero-subtitle">
              Simplilearn.ai empowers tech startups with on-demand AI pods — pre-built expert teams ready to execute, innovate, and scale.
            </p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={scrollToContact}>
                Request a Pod
                <ChevronRight size={20} />
              </button>
              <button className="btn-secondary">
                Book a Discovery Call
                <ArrowRight size={20} />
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

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="about-grid">
            <div className="about-content">
              <h2 className="section-title">Pods of Intelligence</h2>
              <p className="body-large">
                We simplify AI hiring for startups. No more sourcing, recruitment, or HR hassles — just plug in a team that's ready to deliver.
              </p>
              <p className="body-medium">
                Founded by AI industry veterans, Simplilearn.ai bridges the gap between fast-moving startups and world-class AI expertise. Our Pod-as-a-Service model lets you scale teams instantly without the overhead.
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <CheckCircle2 className="feature-icon" size={24} />
                  <span>Zero Hiring Overhead</span>
                </div>
                <div className="feature-item">
                  <CheckCircle2 className="feature-icon" size={24} />
                  <span>Deploy in 48 Hours</span>
                </div>
                <div className="feature-item">
                  <CheckCircle2 className="feature-icon" size={24} />
                  <span>Scale On-Demand</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1645839078449-124db8a049fd" alt="AI Network" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" ref={statsRef}>
        <div className="section-container">
          <h2 className="section-title centered">The AI Talent Gap Is Real.</h2>
          <div className="stats-grid">
            {statsData.map((stat, index) => (
              <div key={stat.id} className="stat-card">
                <div className="stat-value">
                  {animatedStats[index]}{stat.suffix}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pods as a Service Section */}
      <section id="services" className="pods-section">
        <div className="section-container">
          <h2 className="section-title centered">Pods of Intelligence. Built for Your Goals.</h2>
          <p className="section-subtitle">Deploy AI expertise in 4 simple steps</p>
          <div className="pods-flow">
            {podSteps.map((step, index) => (
              <div key={step.id} className="pod-step">
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                {index < podSteps.length - 1 && (
                  <ArrowRight className="step-arrow" size={32} />
                )}
              </div>
            ))}
          </div>
          <div className="pods-benefits">
            <div className="benefit-card">
              <Target size={40} />
              <h3>Flexibility</h3>
              <p>Scale teams up or down based on project needs</p>
            </div>
            <div className="benefit-card">
              <Zap size={40} />
              <h3>Speed</h3>
              <p>Deploy expert pods in 48 hours, not 12 weeks</p>
            </div>
            <div className="benefit-card">
              <Users size={40} />
              <h3>Zero HR Load</h3>
              <p>No hiring, firing, or management overhead</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="use-cases-section">
        <div className="section-container">
          <h2 className="section-title centered">Real-World Solutions</h2>
          <div className="use-cases-grid">
            {useCases.map((useCase) => (
              <div key={useCase.id} className="use-case-card">
                <h3 className="use-case-title">{useCase.title}</h3>
                <div className="use-case-detail">
                  <span className="detail-label">Objective:</span>
                  <p className="detail-text">{useCase.objective}</p>
                </div>
                <div className="use-case-detail">
                  <span className="detail-label">Duration:</span>
                  <p className="detail-text">{useCase.duration}</p>
                </div>
                <div className="use-case-detail">
                  <span className="detail-label">Outcome:</span>
                  <p className="detail-text">{useCase.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-container">
          <h2 className="section-title centered">Trusted by Innovators</h2>
          <div className="testimonial-carousel">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card ${index === currentTestimonial ? 'active' : ''}`}
              >
                <div className="testimonial-content">
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.avatar} alt={testimonial.name} className="author-avatar" />
                    <div className="author-info">
                      <div className="author-name">{testimonial.name}</div>
                      <div className="author-role">{testimonial.role}</div>
                      <div className="author-company">{testimonial.company}</div>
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

      {/* Experts Section */}
      <section id="experts" className="experts-section">
        <div className="section-container">
          <h2 className="section-title centered">Meet the Brains Behind the Pods</h2>
          <div className="experts-grid">
            {experts.map((expert) => (
              <div key={expert.id} className="expert-card">
                <img src={expert.avatar} alt={expert.name} className="expert-avatar" />
                <h3 className="expert-name">{expert.name}</h3>
                <div className="expert-title">{expert.title}</div>
                <div className="expert-experience">{expert.experience}</div>
                <div className="expert-specialties">
                  {expert.specialties.map((specialty, index) => (
                    <span key={index} className="specialty-tag">{specialty}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients-section">
        <div className="section-container">
          <h2 className="section-title centered">Startups Scaling with Simplilearn.ai</h2>
          <div className="clients-grid">
            {clientLogos.map((client) => (
              <div key={client.id} className="client-logo">
                <div className="logo-placeholder">{client.logo}</div>
                <span className="client-name">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="contact-content">
            <div className="contact-info">
              <h2 className="section-title">Let's Build Your AI Future</h2>
              <p className="body-large">
                Ready to accelerate your AI journey? Tell us about your project and we'll match you with the perfect pod.
              </p>
              <div className="contact-details">
                <div className="contact-item">
                  <Mail size={24} />
                  <span>contact@indovationlab.ai</span>
                </div>
                <div className="social-links">
                  <a href="#" className="social-link"><Linkedin size={28} /></a>
                  <a href="#" className="social-link"><Twitter size={28} /></a>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company *</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="projectType">Project Type *</label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="form-input"
                >
                  <option value="">Select a pod type</option>
                  <option value="data">Data Science Pod</option>
                  <option value="ml">ML Engineering Pod</option>
                  <option value="genai">Generative AI Pod</option>
                  <option value="cv">Computer Vision Pod</option>
                  <option value="fullstack">Full-stack AI Pod</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="duration">Duration *</label>
                <input
                  type="text"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 6-8 weeks"
                  required
                  className="form-input"
                />
              </div>
              <button type="submit" className="btn-primary submit-btn">
                Submit Request
                <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-tagline">Let's co-build your AI future.</p>
          <p className="footer-copyright">© 2025 Indovation Lab. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;