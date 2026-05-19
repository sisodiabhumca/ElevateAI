import { useState } from 'react';
import { ArrowRight, Briefcase, Zap, TrendingUp, ShieldCheck, Target, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './LandingPage.css';

export default function LandingPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    if (apiKey) {
      localStorage.setItem('user_openai_key', apiKey);
    }
    
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin }
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Check your email for the login link!');
    }
    setLoading(false);
  };

  return (
    <div className="landing-page main-content">
      <nav className="navbar flex-center">
        <div className="nav-content">
          <div className="logo flex-center">
            <Zap className="logo-icon text-gradient" size={28} />
            <span className="logo-text">Elevate<span className="text-muted">AI</span></span>
          </div>
          <div className="nav-links">
            <a href="#login" className="btn-secondary">Log In</a>
          </div>
        </div>
      </nav>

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
          
          <div id="login" className="login-box glass-panel" style={{ padding: '24px', marginTop: '24px', width: '100%', maxWidth: '400px' }}>
            <h3 style={{ marginBottom: '16px' }}>Start Your Transformation</h3>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ width: '100%' }}
              />
              <input 
                type="password" 
                placeholder="Your OpenAI API Key (sk-...)" 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                required
                style={{ width: '100%' }}
              />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Your key is stored locally in your browser and used only for your sessions.
              </p>
              <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Login & Save Key'}
              </button>
            </form>
            {message && <p style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--accent-primary)' }}>{message}</p>}
          </div>
        </div>
        
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
      </section>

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
