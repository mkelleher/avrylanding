import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Shield, Sparkles, DollarSign, CheckCircle } from 'lucide-react';
import { mockEmailSubmit } from '../utils/mock';
import { toast } from 'sonner';

const LandingPage = () => {
  const [email, setEmail] = useState('');
  const [emailBottom, setEmailBottom] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailSubmit = async (e, emailValue, setEmailValue) => {
    e.preventDefault();
    
    if (!emailValue || !emailValue.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await mockEmailSubmit(emailValue);
      toast.success('You\'re on the waitlist! Check your email.');
      setEmailValue('');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Say goodbye to wasteful fees. Say hello to the future of homebuying.
              </h1>
              <p className="hero-subtitle">
                Avry is your AI guide to making state-compliant, commission-free offers on homes and apartments.
              </p>
              
              <form className="hero-form" onSubmit={(e) => handleEmailSubmit(e, email, setEmail)}>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="email-input"
                />
                <Button 
                  type="submit" 
                  className="cta-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Joining...' : 'Join the waitlist'}
                </Button>
              </form>
              
              <p className="hero-benefit-text">
                Secure your spot in the Avry beta and get commission-free offers for life as an early member.
              </p>
              
              <p className="reassurance-text">
                No spam. Early access only.
              </p>
            </div>
            
            <div className="hero-video">
              <div className="video-placeholder">
                <div className="video-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </div>
                <p className="video-text">Product video coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <DollarSign size={32} />
              </div>
              <h3 className="benefit-title">Zero commissions</h3>
              <p className="benefit-description">
                Lock in commission-free homebuying for life.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Shield size={32} />
              </div>
              <h3 className="benefit-title">State-compliant</h3>
              <p className="benefit-description">
                Every offer is legally correct and state-approved.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Sparkles size={32} />
              </div>
              <h3 className="benefit-title">AI guidance</h3>
              <p className="benefit-description">
                It's like having an expert watching over every step.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <CheckCircle size={32} />
              </div>
              <h3 className="benefit-title">Get cash back</h3>
              <p className="benefit-description">
                Avry automatically requests a legal seller credit for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <h2 className="stats-heading">Why buyers are fed up.</h2>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">72%</div>
              <p className="stat-label">
                of first-time buyers feel overwhelmed by paperwork.
              </p>
              <p className="stat-supporting">Avry brings clarity.</p>
            </div>

            <div className="stat-card">
              <div className="stat-number">68%</div>
              <p className="stat-label">
                pay unnecessary fees during the offer process.
              </p>
              <p className="stat-supporting">Avry eliminates them.</p>
            </div>

            <div className="stat-card">
              <div className="stat-number">1 in 3</div>
              <p className="stat-label">
                offers fail due to simple form errors.
              </p>
              <p className="stat-supporting">Avry prevents them.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-heading">Ready to unlearn homebuying?</h2>
          <p className="cta-subtext">
            Secure your spot in the Avry beta and get commission-free offers for life as an early member.
          </p>
          
          <form className="cta-form" onSubmit={(e) => handleEmailSubmit(e, emailBottom, setEmailBottom)}>
            <Input
              type="email"
              placeholder="Enter your email"
              value={emailBottom}
              onChange={(e) => setEmailBottom(e.target.value)}
              className="email-input"
            />
            <Button 
              type="submit" 
              className="cta-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Joining...' : 'Join the waitlist'}
            </Button>
          </form>
          
          <p className="reassurance-text">
            No spam. You can opt out anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p className="footer-text">© 2026 Avry Technologies</p>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy</a>
            <span className="footer-divider">·</span>
            <a href="#" className="footer-link">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;