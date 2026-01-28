import React, { useState } from 'react';
import { ChevronRight, CheckCircle2, AlertCircle, Zap, TrendingUp, Target, ArrowRight } from 'lucide-react';
import axios from 'axios';
import Navigation from '../components/Navigation';
import '../styles/AIQPage.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AIQPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    current_role: '',
    experience_level: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(`${API}/aiq-assessment`, formData);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', current_role: '', experience_level: '' });
      alert('Thank you! Your AIQ assessment request has been submitted.');
    } catch (error) {
      console.error('Error submitting AIQ assessment:', error);
      alert('There was an error submitting your request. Please try again.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="aiq-page">
      {/* Navigation */}
      <Navigation />

      {/* Section 1: Hero */}
      <section className="aiq-hero">
        <div className="section-container">
          <h1 className="aiq-hero-title">
            Measure Your AIQ.
            <span className="hero-accent"> Know where you stand in the AI era.</span>
          </h1>
          <p className="aiq-hero-subtitle">
            AIQ is a capability assessment designed to evaluate your real-world AI readiness — across tools, thinking, and application.
          </p>
          <div className="hero-cta-group">
            <button className="btn-primary-large" onClick={() => document.getElementById('aiq-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Start Free AIQ Assessment
              <ChevronRight size={24} />
            </button>
            <button className="btn-secondary-large" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
              See how AIQ works
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Why AIQ Exists */}
      <section className="why-aiq-section">
        <div className="section-container">
          <h2 className="section-title centered">Why AIQ Exists</h2>
          <div className="why-aiq-grid">
            <div className="why-card">
              <AlertCircle size={40} className="why-icon" />
              <h3>Career Blindness</h3>
              <p>Most professionals don't know whether they are early, average, or already falling behind in AI capability.</p>
            </div>
            <div className="why-card">
              <Target size={40} className="why-icon" />
              <h3>Signal vs Reality</h3>
              <p>Watching videos or using ChatGPT doesn't mean you are AI-capable.</p>
            </div>
            <div className="why-card">
              <Zap size={40} className="why-icon" />
              <h3>Capability Gap</h3>
              <p>AIQ reveals what you can actually do.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: What AIQ Measures */}
      <section className="what-measures-section">
        <div className="section-container">
          <h2 className="section-title centered">What AIQ Measures</h2>
          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon">⚙</div>
              <h3>Execution</h3>
              <p>Using AI tools, building workflows, applying models</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-icon">🧠</div>
              <h3>Thinking</h3>
              <p>Prompting, problem framing, system design, reasoning</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-icon">🚀</div>
              <h3>Application</h3>
              <p>Solving real problems, automating tasks, deploying outcomes</p>
            </div>
          </div>
          <div className="cta-centered">
            <button className="btn-primary" onClick={() => document.getElementById('aiq-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Take the Free AIQ
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: How the Assessment Works */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="section-container">
          <h2 className="section-title centered">How the Assessment Works</h2>
          <div className="flow-steps">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h4>Answer scenario-based questions</h4>
            </div>
            <ArrowRight className="flow-arrow" size={32} />
            <div className="flow-step">
              <div className="step-number">2</div>
              <h4>Solve practical AI tasks</h4>
            </div>
            <ArrowRight className="flow-arrow" size={32} />
            <div className="flow-step">
              <div className="step-number">3</div>
              <h4>Get capability scores</h4>
            </div>
            <ArrowRight className="flow-arrow" size={32} />
            <div className="flow-step">
              <div className="step-number">4</div>
              <h4>See your readiness band</h4>
            </div>
            <ArrowRight className="flow-arrow" size={32} />
            <div className="flow-step">
              <div className="step-number">5</div>
              <h4>Receive your personalized path</h4>
            </div>
          </div>
          <div className="assessment-info">
            <div className="info-badge">15–20 minutes</div>
            <div className="info-badge">No prior prep required</div>
            <div className="info-badge">Free</div>
          </div>
          <div className="cta-centered">
            <button className="btn-primary" onClick={() => document.getElementById('aiq-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Begin Assessment
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 5: Sample Questions */}
      <section className="sample-questions-section">
        <div className="section-container">
          <h2 className="section-title centered">Sample Questions / Interface</h2>
          <div className="sample-cards">
            <div className="sample-card">
              <div className="sample-tag">Scenario</div>
              <h4>How would you automate this workflow?</h4>
              <p>Your marketing team manually processes 500 lead responses daily. Design an AI-powered solution.</p>
            </div>
            <div className="sample-card">
              <div className="sample-tag">Technical</div>
              <h4>Which model would you choose and why?</h4>
              <p>Compare GPT-4, Claude, and Gemini for a customer support chatbot with 10k+ daily interactions.</p>
            </div>
            <div className="sample-card">
              <div className="sample-tag">Debugging</div>
              <h4>Debug this AI output</h4>
              <p>Your AI agent returns inconsistent results. Identify the prompt engineering issue and fix it.</p>
            </div>
          </div>
          <div className="cta-centered">
            <button className="btn-primary" onClick={() => document.getElementById('aiq-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Try the real assessment
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 6: Your AIQ Report */}
      <section className="aiq-report-section">
        <div className="section-container">
          <h2 className="section-title centered">Your AIQ Report (Output)</h2>
          <div className="report-preview">
            <div className="report-card">
              <h3>What You Get:</h3>
              <ul className="report-features">
                <li><CheckCircle2 size={20} /> AIQ score</li>
                <li><CheckCircle2 size={20} /> Capability band (Explorer / Builder / Practitioner / Advanced)</li>
                <li><CheckCircle2 size={20} /> Strengths analysis</li>
                <li><CheckCircle2 size={20} /> Gap identification</li>
                <li><CheckCircle2 size={20} /> Readiness for masterclasses, sprints, and programs</li>
              </ul>
            </div>
            <div className="report-visual">
              <div className="speedometer-container">
                <svg className="speedometer" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
                  {/* Background arc */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  {/* Colored segments */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 60 40"
                    fill="none"
                    stroke="#FF6B6B"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 60 40 A 80 80 0 0 1 100 20"
                    fill="none"
                    stroke="#FFD93D"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 100 20 A 80 80 0 0 1 140 40"
                    fill="none"
                    stroke="#6BCF7F"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 140 40 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#00FFD1"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  {/* Needle */}
                  <line
                    x1="100"
                    y1="100"
                    x2="150"
                    y2="50"
                    stroke="#00FFD1"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Center dot */}
                  <circle cx="100" cy="100" r="8" fill="#00FFD1" />
                </svg>
                <div className="score-display">
                  <div className="score-number">87</div>
                  <div className="score-label">Your AIQ</div>
                  <div className="score-band">Builder Level</div>
                </div>
                <div className="speedometer-labels">
                  <span className="label-left">0</span>
                  <span className="label-center">50</span>
                  <span className="label-right">100</span>
                </div>
              </div>
            </div>
          </div>
          <p className="report-description">
            Your AIQ directly connects to recommended masterclasses, programs, and career paths tailored to your capability level.
          </p>
          <div className="cta-centered">
            <button className="btn-primary" onClick={() => document.getElementById('aiq-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Get your AIQ report
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 7: What Happens After AIQ */}
      <section className="after-aiq-section">
        <div className="section-container">
          <h2 className="section-title centered">What Happens After AIQ</h2>
          <div className="pathway-grid">
            <div className="pathway-card">
              <div className="pathway-price">₹99</div>
              <h3>Join a Live Masterclass</h3>
              <p>2-hour hands-on sessions with AI practitioners</p>
            </div>
            <div className="pathway-card">
              <h3>Enter an AI Sprint</h3>
              <p>4-6 week focused skill-building programs</p>
            </div>
            <div className="pathway-card">
              <h3>Apply to Career Programs</h3>
              <p>3-6 month complete career transformation tracks</p>
            </div>
            <div className="pathway-card">
              <h3>Explore Top Programs</h3>
              <p>University-backed AI leadership programs</p>
            </div>
          </div>
          <p className="pathway-note">This reinforces funnel integration and personalized learning paths.</p>
        </div>
      </section>

      {/* Section 8: Final CTA with Form */}
      <section id="aiq-form" className="final-cta-section">
        <div className="section-container">
          <h2 className="final-cta-title">
            Don't guess your future.
            <span className="cta-accent"> Measure it.</span>
          </h2>
          <div className="form-container">
            <form onSubmit={handleSubmit} className="aiq-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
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
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="current_role">Current Role</label>
                  <input
                    type="text"
                    id="current_role"
                    name="current_role"
                    value={formData.current_role}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="experience_level">Experience Level</label>
                <select
                  id="experience_level"
                  name="experience_level"
                  value={formData.experience_level}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Select your level</option>
                  <option value="beginner">Beginner - Just starting with AI</option>
                  <option value="intermediate">Intermediate - Used AI tools occasionally</option>
                  <option value="advanced">Advanced - Regular AI tool user</option>
                  <option value="expert">Expert - Building AI solutions</option>
                </select>
              </div>
              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Start Free AIQ Assessment'}
                <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Sticky CTA */}
      <div className="sticky-cta">
        <button className="btn-primary" onClick={() => document.getElementById('aiq-form')?.scrollIntoView({ behavior: 'smooth' })}>
          Start Free AIQ Assessment
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default AIQPage;
