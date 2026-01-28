import React, { useState } from 'react';
import { ChevronRight, Mail, TrendingUp, BookOpen, Video, Newspaper } from 'lucide-react';
import axios from 'axios';
import Navigation from '../components/Navigation';
import '../styles/LearnPage.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const aiTools = [
  { 
    name: 'ChatGPT', 
    description: 'Conversational AI for writing, coding, and problem-solving', 
    for: 'Everyone',
    logo: 'https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png'
  },
  { 
    name: 'Claude', 
    description: 'Advanced AI assistant with extended context windows', 
    for: 'Writers & Analysts',
    logo: 'https://claude.ai/images/claude_app_icon.png'
  },
  { 
    name: 'Midjourney', 
    description: 'AI image generation from text prompts', 
    for: 'Designers & Creators',
    logo: 'https://customer-assets.emergentagent.com/job_futurepods/artifacts/fjgg4sve_Midjourney_Emblem.svg'
  },
  { 
    name: 'AutoGen', 
    description: 'Multi-agent framework for building AI systems', 
    for: 'Developers',
    logo: 'https://customer-assets.emergentagent.com/job_futurepods/artifacts/hp8x7nuo_autogen%20logo.png'
  },
  { 
    name: 'Cursor', 
    description: 'AI-powered code editor', 
    for: 'Software Engineers',
    logo: 'https://www.cursor.com/brand/icon.svg'
  },
  { 
    name: 'Notion AI', 
    description: 'AI writing assistant integrated into Notion', 
    for: 'Knowledge Workers',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png'
  }
];

const latestNews = [
  { title: 'OpenAI Launches GPT-5', category: 'Model Launch', time: '2 hours ago' },
  { title: 'Google Gemini 2.0 Released', category: 'Model Launch', time: '1 day ago' },
  { title: 'AI Regulation Updates in EU', category: 'Regulation', time: '3 days ago' },
  { title: 'Microsoft Copilot Integration Expands', category: 'Industry Shift', time: '5 days ago' }
];

const articles = [
  { title: 'Top AI Tools for Marketers in 2026', type: 'Guide', readTime: '8 min' },
  { title: 'What Skills Will AI Engineers Need Next?', type: 'Career', readTime: '6 min' },
  { title: 'How Companies Are Really Using AI Agents', type: 'Case Study', readTime: '10 min' },
  { title: 'Prompt Engineering: Advanced Techniques', type: 'Tutorial', readTime: '12 min' }
];

const careerInsights = [
  { title: 'AI Product Manager: Role Evolution in 2026', topic: 'Career Shifts', readTime: '7 min' },
  { title: 'Salary Trends: AI Engineers vs Traditional Developers', topic: 'Compensation', readTime: '5 min' },
  { title: 'From Developer to AI Engineer: A Transition Guide', topic: 'Skill Evolution', readTime: '9 min' },
  { title: 'Top Companies Hiring AI Talent Right Now', topic: 'Job Market', readTime: '6 min' }
];

const LearnPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(`${API}/newsletter-subscribe`, { email, source_page: 'learn' });
      setSubscribed(true);
      setEmail('');
      alert('Successfully subscribed to Simplilearn AI Brief!');
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      if (error.response?.status === 400) {
        alert('This email is already subscribed!');
      } else {
        alert('Subscription failed. Please try again.');
      }
    }
    setIsSubmitting(false);
  };

  return (
    <div className="learn-page">
      {/* Navigation */}
      <Navigation />

      {/* Section 1: Hero */}
      <section className="learn-hero">
        <div className="section-container">
          <h1 className="learn-hero-title">
            Tools. Trends. Tactics.
          </h1>
          <p className="learn-hero-subtitle">
            Stay ahead in the AI era.
          </p>
          <p className="hero-description">
            Latest AI tools, news, breakdowns, and career insights curated by Simplilearn AI.
          </p>
        </div>
      </section>

      {/* Section 2: Featured AI Tools */}
      <section className="tools-section">
        <div className="section-container">
          <h2 className="section-title centered">Featured AI Tools</h2>
          <div className="tools-grid">
            {aiTools.map((tool, index) => (
              <div key={index} className="tool-card">
                <div className="tool-logo-container">
                  <img src={tool.logo} alt={`${tool.name} logo`} className="tool-logo" />
                </div>
                <h3>{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <div className="tool-for">
                  <span className="for-badge">{tool.for}</span>
                </div>
                <button className="btn-link">
                  Learn more →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Latest AI News */}
      <section className="news-section">
        <div className="section-container">
          <h2 className="section-title centered">Latest AI News</h2>
          <div className="news-grid">
            {latestNews.map((news, index) => (
              <div key={index} className="news-card">
                <div className="news-category">{news.category}</div>
                <h3>{news.title}</h3>
                <div className="news-time">
                  <Newspaper size={16} />
                  <span>{news.time}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="section-note">This helps organic freshness and SEO.</p>
        </div>
      </section>

      {/* Section 4: Deep Dive Articles */}
      <section className="articles-section">
        <div className="section-container">
          <h2 className="section-title centered">Deep Dive Articles</h2>
          <div className="articles-grid">
            {articles.map((article, index) => (
              <div key={index} className="article-card">
                <div className="article-type">{article.type}</div>
                <h3>{article.title}</h3>
                <div className="article-meta">
                  <BookOpen size={16} />
                  <span>{article.readTime} read</span>
                </div>
                <button className="btn-link">
                  Read article →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: AI Career Insights */}
      <section className="career-section">
        <div className="section-container">
          <h2 className="section-title centered">AI Career Insights</h2>
          <p className="section-subtitle">Career shifts, role changes, salary trends, skill evolution, and industry case studies</p>
          <div className="career-grid">
            {careerInsights.map((insight, index) => (
              <div key={index} className="career-card">
                <div className="career-topic">{insight.topic}</div>
                <h3>{insight.title}</h3>
                <div className="career-meta">
                  <TrendingUp size={16} />
                  <span>{insight.readTime} read</span>
                </div>
                <button className="btn-link">
                  Read more →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Newsletter Section (IMPORTANT - Database Connected) */}
      <section id="newsletter" className="newsletter-section">
        <div className="section-container">
          <div className="newsletter-content">
            <Mail size={48} className="newsletter-icon" />
            <h2 className="newsletter-title">Stay Ahead of the Curve</h2>
            <p className="newsletter-subtitle">
              One high-signal AI brief every week: tools, trends, and career shifts that matter.
            </p>
            {!subscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-input"
                />
                <button type="submit" className="btn-subscribe" disabled={isSubmitting}>
                  {isSubmitting ? 'Subscribing...' : 'Subscribe to Simplilearn AI Brief'}
                  <ChevronRight size={20} />
                </button>
              </form>
            ) : (
              <div className="subscription-success">
                ✓ Successfully subscribed! Check your inbox.
              </div>
            )}
            <p className="newsletter-note">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* Section 7: Funnel CTA */}
      <section className="funnel-cta-section">
        <div className="section-container">
          <h2 className="section-title centered">Ready to Go Beyond Learning?</h2>
          <div className="funnel-options">
            <div className="funnel-card">
              <h3>Measure your AIQ</h3>
              <p>Discover your AI readiness with a free assessment</p>
              <button className="btn-secondary">
                Start AIQ Assessment →
              </button>
            </div>
            <div className="funnel-card">
              <h3>Join live masterclasses</h3>
              <p>Experience AI live with hands-on sessions for ₹99</p>
              <button className="btn-secondary">
                View Masterclasses →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA */}
      <section className="final-cta-section">
        <div className="section-container">
          <h2 className="final-cta-title">
            Learn continuously.
            <span className="cta-accent"> Act decisively.</span>
          </h2>
          <div className="final-cta-buttons">
            <button className="btn-primary-large">
              Measure Your AIQ
              <ChevronRight size={24} />
            </button>
            <button className="btn-primary-large">
              Join a Live Masterclass
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearnPage;
