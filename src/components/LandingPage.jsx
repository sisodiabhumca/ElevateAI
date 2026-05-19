import { ArrowRight, Briefcase, Zap, TrendingUp, ShieldCheck, Target } from 'lucide-react';
import './LandingPage.css'; // We'll create specific styles here if needed

export default function LandingPage({ onStart }) {
  return (
    <div className="landing-page main-content">
      {/* Navbar */}
      <nav className="navbar flex-center">
        <div className="nav-content">
          <div className="logo flex-center">
            <Zap className="logo-icon text-gradient" size={28} />
            <span className="logo-text">Elevate<span className="text-muted">AI</span></span>
          </div>
          <div className="nav-links">
            <button className="btn-secondary" onClick={onStart}>Log In</button>
            <button className="btn-primary" onClick={onStart}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero flex-center animate-fade-in">
        <div className="hero-content text-center">
          <div className="badge glass-panel text-gradient">The Future of Work is Here</div>
          <h1 className="hero-title">
            Your Elite AI <br />
            <span className="text-gradient">Career Transformation</span> Copilot
          </h1>
          <p className="hero-subtitle text-secondary">
            Not just another resume writer. In an era of unprecedented AI disruption and economic restructuring, we help you rebuild momentum, pivot to resilient roles, and secure opportunities.
          </p>
          <div className="hero-cta flex-center">
            <button className="btn-primary animate-pulse-glow" onClick={onStart}>
              Start Your Transformation <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        {/* Abstract Background Shapes */}
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
      </section>

      {/* Features Section */}
      <section className="features flex-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon"><ShieldCheck size={32} /></div>
            <h3>ATS Optimization Engine</h3>
            <p className="text-secondary">Single-column, clean formatting guaranteed to pass Applicant Tracking Systems and land in human hands.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><TrendingUp size={32} /></div>
            <h3>Future-Proof Positioning</h3>
            <p className="text-secondary">Identify resilient skills and navigate tech layoffs. Pivot toward emerging roles, fractional work, and AI-augmented opportunities.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Target size={32} /></div>
            <h3>Agile Career Strategy</h3>
            <p className="text-secondary">Whether you lost a job or need a strategic pivot, we adapt to your state to prioritize fast income pathways or long-term growth.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Briefcase size={32} /></div>
            <h3>Interview & LinkedIn Pro</h3>
            <p className="text-secondary">Fresh "About" sections, recruiter outreach messages, and STAR-method interview practice built right in.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
