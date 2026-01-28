import React, { useState } from 'react';
import { ChevronRight, Calendar, Clock, Users, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import Navigation from '../components/Navigation';
import '../styles/MasterclassesPage.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const upcomingMasterclasses = [
  {
    id: '1',
    topic: 'Build Your First AI Agent in 90 Minutes',
    mentor: 'Rahul Sharma',
    date: 'Tomorrow, 7:00 PM IST',
    duration: '2 hours',
    isLive: true,
    description: 'Learn to build autonomous AI agents that work for you 24/7'
  },
  {
    id: '2',
    topic: 'ChatGPT to Revenue: Real Business Cases',
    mentor: 'Priya Mehta',
    date: 'Saturday, 8:00 PM IST',
    duration: '2 hours',
    isLive: false,
    description: 'How professionals are monetizing AI skills in 2024'
  },
  {
    id: '3',
    topic: 'Career Switch to AI: 30-60-90 Day Plan',
    mentor: 'Arjun Patel',
    date: 'Sunday, 6:00 PM IST',
    duration: '2 hours',
    isLive: false,
    description: 'Step-by-step transition roadmap for any background'
  }
];

const masterclassTypes = [
  'Build your first AI agent',
  'AI for business workflows',
  'Prompt engineering deep dive',
  'AI for developers',
  'AI for marketing & growth'
];

const practitioners = [
  { name: 'Rahul Sharma', role: 'AI Product Leader', company: 'Ex-Google' },
  { name: 'Priya Mehta', role: 'Gen AI Engineer', company: 'Ex-Microsoft' },
  { name: 'Arjun Patel', role: 'AI Solutions Architect', company: 'Ex-Amazon' }
];

const MasterclassesPage = () => {
  const [selectedMasterclass, setSelectedMasterclass] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country_code: '+91',
    masterclass_id: '',
    masterclass_title: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [registrationId, setRegistrationId] = useState(null);

  const countryCodes = [
    { code: '+91', country: 'India' },
    { code: '+1', country: 'USA/Canada' },
    { code: '+44', country: 'UK' },
    { code: '+61', country: 'Australia' },
    { code: '+65', country: 'Singapore' },
    { code: '+971', country: 'UAE' },
    { code: '+966', country: 'Saudi Arabia' }
  ];

  const handleRegisterClick = (masterclass) => {
    setSelectedMasterclass(masterclass);
    setFormData({
      ...formData,
      masterclass_id: masterclass.id,
      masterclass_title: masterclass.topic
    });
    setShowForm(true);
    setShowPayment(false);
    setTimeout(() => {
      document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const fullPhone = `${formData.country_code}${formData.phone}`;
      const submissionData = {
        ...formData,
        phone: fullPhone
      };
      
      const response = await axios.post(`${API}/masterclass-registration`, submissionData);
      setRegistrationId(response.data.id);
      setShowPayment(true);
      alert('Registration details saved! Please proceed to payment.');
    } catch (error) {
      console.error('Error registering for masterclass:', error);
      alert('Registration failed. Please try again.');
    }
    setIsSubmitting(false);
  };

  const handlePayment = () => {
    // Dummy payment simulation
    alert('Payment Gateway (Dummy): Payment of ₹99 successful!\n\nNote: This is a dummy payment. In production, integrate with Razorpay, Stripe, or other payment gateway.\n\nYour registration is confirmed! You will receive confirmation email shortly.');
    
    // Reset form
    setFormData({ name: '', email: '', phone: '', country_code: '+91', masterclass_id: '', masterclass_title: '' });
    setShowForm(false);
    setShowPayment(false);
    setSelectedMasterclass(null);
  };

  return (
    <div className="masterclasses-page">
      {/* Navigation */}
      <Navigation />

      {/* Section 1: Hero */}
      <section className="masterclasses-hero">
        <div className="section-container">
          <h1 className="masterclasses-hero-title">
            Live AI Masterclasses
          </h1>
          <p className="masterclasses-hero-subtitle">
            Real tools. Real problems. Real breakthroughs.
          </p>
          <p className="hero-description">
            High-energy, hands-on weekend sessions led by AI practitioners.
          </p>
          <div className="hero-cta-group">
            <button className="btn-primary-large" onClick={() => document.getElementById('upcoming-masterclasses')?.scrollIntoView({ behavior: 'smooth' })}>
              Join a Live Masterclass — ₹99
              <ChevronRight size={24} />
            </button>
            <button className="btn-secondary-large" onClick={() => document.getElementById('upcoming-masterclasses')?.scrollIntoView({ behavior: 'smooth' })}>
              See upcoming sessions
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Upcoming Masterclasses */}
      <section id="upcoming-masterclasses" className="upcoming-section">
        <div className="section-container">
          <h2 className="section-title centered">Upcoming Masterclasses</h2>
          <div className="masterclasses-grid">
            {upcomingMasterclasses.map((masterclass) => (
              <div key={masterclass.id} className="masterclass-card">
                {masterclass.isLive && <div className="live-badge">LIVE</div>}
                <div className="masterclass-price-badge">₹99</div>
                <h3 className="masterclass-topic">{masterclass.topic}</h3>
                <p className="masterclass-description">{masterclass.description}</p>
                <div className="masterclass-meta">
                  <div className="meta-item">
                    <Users size={16} />
                    <span>{masterclass.mentor}</span>
                  </div>
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{masterclass.date}</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={16} />
                    <span>{masterclass.duration}</span>
                  </div>
                </div>
                <button className="btn-register" onClick={() => handleRegisterClick(masterclass)}>
                  Register for ₹99
                  <ChevronRight size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: What Happens in a Masterclass */}
      <section className="what-happens-section">
        <div className="section-container">
          <h2 className="section-title centered">What Happens in a Masterclass</h2>
          <div className="happens-grid">
            <div className="happens-card">
              <CheckCircle2 size={32} className="happens-icon" />
              <h3>Build live</h3>
              <p>Hands-on coding and building alongside the instructor</p>
            </div>
            <div className="happens-card">
              <CheckCircle2 size={32} className="happens-icon" />
              <h3>See real workflows</h3>
              <p>Learn production-ready AI implementation patterns</p>
            </div>
            <div className="happens-card">
              <CheckCircle2 size={32} className="happens-icon" />
              <h3>Solve real problems</h3>
              <p>Work on actual business use cases and scenarios</p>
            </div>
            <div className="happens-card">
              <CheckCircle2 size={32} className="happens-icon" />
              <h3>Ask questions</h3>
              <p>Live Q&A with AI practitioners and experts</p>
            </div>
            <div className="happens-card">
              <CheckCircle2 size={32} className="happens-icon" />
              <h3>Get resources</h3>
              <p>Code templates, guides, and implementation resources</p>
            </div>
            <div className="happens-card">
              <CheckCircle2 size={32} className="happens-icon" />
              <h3>Join community</h3>
              <p>Connect with fellow learners and AI enthusiasts</p>
            </div>
          </div>
          <p className="section-note">This positions value beyond a webinar.</p>
          <div className="cta-centered">
            <button className="btn-primary" onClick={() => document.getElementById('upcoming-masterclasses')?.scrollIntoView({ behavior: 'smooth' })}>
              Register for the next one — ₹99
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Types of Masterclasses */}
      <section className="types-section">
        <div className="section-container">
          <h2 className="section-title centered">Types of Masterclasses</h2>
          <div className="types-grid">
            {masterclassTypes.map((type, index) => (
              <div key={index} className="type-card">
                <Star size={24} className="type-icon" />
                <h3>{type}</h3>
              </div>
            ))}
          </div>
          <p className="section-note">This shows variety and future scale.</p>
        </div>
      </section>

      {/* Section 5: Meet the Practitioners */}
      <section className="practitioners-section">
        <div className="section-container">
          <h2 className="section-title centered">Meet the Practitioners</h2>
          <p className="section-subtitle">Builders. Engineers. Product leaders. AI practitioners. Not "trainers".</p>
          <div className="practitioners-grid">
            {practitioners.map((practitioner, index) => (
              <div key={index} className="practitioner-card">
                <div className="practitioner-avatar">
                  {practitioner.name.charAt(0)}
                </div>
                <h3>{practitioner.name}</h3>
                <div className="practitioner-role">{practitioner.role}</div>
                <div className="practitioner-company">{practitioner.company}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Community Experience */}
      <section className="community-section">
        <div className="section-container">
          <h2 className="section-title centered">Community Experience</h2>
          <div className="community-features">
            <div className="community-card">
              <h3>WhatsApp groups</h3>
              <p>Connect with peers and instructors</p>
            </div>
            <div className="community-card">
              <h3>Challenges</h3>
              <p>Weekly AI implementation challenges</p>
            </div>
            <div className="community-card">
              <h3>Mini builds</h3>
              <p>Collaborative project sessions</p>
            </div>
            <div className="community-card">
              <h3>Discussions</h3>
              <p>Expert-led discussions and debates</p>
            </div>
            <div className="community-card">
              <h3>Bonus sessions</h3>
              <p>Extra deep-dive sessions for members</p>
            </div>
          </div>
          <p className="section-note">This makes the ₹99 feel like an entry to something bigger.</p>
        </div>
      </section>

      {/* Section 7: From Masterclass to Career */}
      <section className="pathway-section">
        <div className="section-container">
          <h2 className="section-title centered">From Masterclass to Career</h2>
          <div className="career-pathway">
            <div className="pathway-step">
              <div className="step-badge">Step 1</div>
              <h3>Masterclass</h3>
              <p>Experience AI live (₹99)</p>
            </div>
            <ArrowRight className="pathway-arrow" size={40} />
            <div className="pathway-step">
              <div className="step-badge">Step 2</div>
              <h3>AI Sprint</h3>
              <p>4-6 week skill building</p>
            </div>
            <ArrowRight className="pathway-arrow" size={40} />
            <div className="pathway-step">
              <div className="step-badge">Step 3</div>
              <h3>Career Program</h3>
              <p>3-6 month transformation</p>
            </div>
            <ArrowRight className="pathway-arrow" size={40} />
            <div className="pathway-step">
              <div className="step-badge">Step 4</div>
              <h3>Top Program</h3>
              <p>University-backed certification</p>
            </div>
          </div>
          <div className="cta-centered">
            <button className="btn-primary" onClick={() => document.getElementById('upcoming-masterclasses')?.scrollIntoView({ behavior: 'smooth' })}>
              Join a masterclass and start your path
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA with Registration Form */}
      <section id="registration-form" className="final-cta-section">
        <div className="section-container">
          <h2 className="final-cta-title">
            Your AI journey doesn't start with a degree.
            <span className="cta-accent"> It starts with a live problem.</span>
          </h2>
          {showForm && (
            <div className="form-container">
              <h3 className="form-title">Register for: {selectedMasterclass?.topic}</h3>
              <form onSubmit={handleSubmit} className="registration-form">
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
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="payment-info">
                  <div className="payment-badge">Payment: ₹99</div>
                  <p>You will receive payment details via email after registration.</p>
                </div>
                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Registering...' : 'Complete Registration — ₹99'}
                  <ChevronRight size={20} />
                </button>
              </form>
            </div>
          )}
          {!showForm && (
            <div className="cta-centered">
              <button className="btn-primary-large" onClick={() => document.getElementById('upcoming-masterclasses')?.scrollIntoView({ behavior: 'smooth' })}>
                Join Live Masterclass — ₹99
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Sticky CTA */}
      <div className="sticky-cta">
        <button className="btn-primary" onClick={() => document.getElementById('upcoming-masterclasses')?.scrollIntoView({ behavior: 'smooth' })}>
          Join Live Masterclass — ₹99
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default MasterclassesPage;
