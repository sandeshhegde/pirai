import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Zap, Shield, TrendingUp, Ship, BarChart3, CheckCircle, ChevronRight } from 'lucide-react';
import './Home.css';

const stats = [
  { value: '30%', label: 'Avg unused container space per sailing' },
  { value: '$50B', label: 'ASEAN annual inefficiency cost' },
  { value: '$5B', label: 'LA Port unrealized annual revenue' },
  { value: '2x', label: 'Faster booking vs traditional brokers' },
];

const features = [
  { icon: <Zap size={22}/>, title: 'Real-Time Discovery', desc: 'Live visibility into available container space across all major carriers and trade lanes.' },
  { icon: <BarChart3 size={22}/>, title: 'Dynamic Bidding', desc: 'AI-powered price discovery mechanism that optimizes yield for carriers and cost for shippers.' },
  { icon: <Shield size={22}/>, title: 'Guaranteed Settlement', desc: 'Escrow-based payments ensure every transaction is secure, fast, and dispute-free.' },
  { icon: <Globe size={22}/>, title: 'Global Trade Lanes', desc: 'Starting with EU–India corridors and expanding to ASEAN hubs and beyond.' },
  { icon: <TrendingUp size={22}/>, title: 'Predictive AI', desc: 'ML models forecast where space will go unused — before ships sail.' },
  { icon: <Ship size={22}/>, title: 'SME Access', desc: 'Equal access to global capacity — no long-term contracts or broker dependencies.' },
];

const howItWorks = [
  { step: '01', title: 'Carriers List Space', desc: 'Freight carriers or forwarders publish available container space with route, date, and minimum price.' },
  { step: '02', title: 'AI Prices the Market', desc: 'Our AI analyzes trade lane demand, seasonality, and competing sailings to suggest optimal pricing.' },
  { step: '03', title: 'Shippers Bid', desc: 'Exporters and freight forwarders discover and bid on space that fits their cargo requirements.' },
  { step: '04', title: 'Instant Confirmation', desc: 'On acceptance, booking is confirmed instantly. Funds held in escrow until delivery milestone.' },
];

const testimonials = [
  { name: 'Rajesh Nair', role: 'CEO, Malabar Exports', text: 'We booked space to Rotterdam within 2 hours. Previously that took us 3 days of back-and-forth with brokers.' },
  { name: 'Priya Sundaram', role: 'Logistics Head, Bengaluru Textiles', text: 'Transparent pricing changed everything. We now know we\'re paying the real market rate, not a broker\'s margin.' },
  { name: 'Ankit Mehta', role: 'Founder, ShipFast India', text: 'Pirai gave us carrier-level access as an SME. Game changer for Indian exporters targeting EU markets.' },
];

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-grid" />
        <div className="container hero-content">
          <div className="hero-badge">
            <span className="badge badge-cyan">India-led Trade Infrastructure</span>
          </div>
          <h1 className="hero-title">
            The Global Marketplace for<br />
            <span className="gradient-text">Container Space</span>
          </h1>
          <p className="hero-sub">
            30% of container space sails empty. Pirai connects carriers with exporters in real time —
            turning wasted capacity into liquid digital inventory through AI-powered price discovery.
          </p>
          <div className="hero-cta">
            <Link to="/marketplace" className="btn-primary" style={{ padding: '14px 32px', fontSize: 16 }}>
              Browse Live Listings <ArrowRight size={18} />
            </Link>
            <Link to="/list" className="btn-outline" style={{ padding: '13px 32px', fontSize: 16 }}>
              List Your Space
            </Link>
          </div>
          <div className="hero-trust">
            <CheckCircle size={14} style={{ color: 'var(--success)' }} />
            <span>Escrow-protected payments</span>
            <span className="dot" />
            <CheckCircle size={14} style={{ color: 'var(--success)' }} />
            <span>Live EU–India corridors</span>
            <span className="dot" />
            <CheckCircle size={14} style={{ color: 'var(--success)' }} />
            <span>No long-term contracts</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Platform Capabilities</div>
            <h2>Built for the Future of Trade</h2>
            <p>What UPI did for payments, Pirai does for global trade capacity.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="card feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">The Process</div>
            <h2>From Listing to Booking in Minutes</h2>
          </div>
          <div className="how-grid">
            {howItWorks.map((h, i) => (
              <div key={i} className="how-step">
                <div className="how-number">{h.step}</div>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.desc}</p>
                </div>
                {i < howItWorks.length - 1 && <ChevronRight size={20} className="how-arrow" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Early Adopters</div>
            <h2>What Indian Exporters Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="card testimonial-card">
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-glow" />
          <h2>India's Trade Infrastructure Moment</h2>
          <p>Join carriers, exporters, and freight forwarders already on the platform.</p>
          <div className="hero-cta">
            <Link to="/marketplace" className="btn-primary" style={{ padding: '14px 32px', fontSize: 16 }}>
              Explore Marketplace <ArrowRight size={18} />
            </Link>
            <Link to="/list" className="btn-outline" style={{ padding: '13px 32px', fontSize: 16 }}>
              Become a Seller
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Ship size={18} style={{ color: 'var(--cyan)' }} />
            <span style={{ fontFamily: 'Syne', fontWeight: 800 }}>Pirai</span>
          </div>
          <div className="footer-links">
            <Link to="/marketplace">Marketplace</Link>
            <Link to="/list">List Space</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
          <div className="footer-copy">© 2026 Pirai · India-led Global Trade Infrastructure</div>
        </div>
      </footer>
    </div>
  );
}
