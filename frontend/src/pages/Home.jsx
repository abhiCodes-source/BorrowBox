import { Link } from "react-router-dom";
import { Search, ArrowRight, Recycle, ShieldCheck, Handshake } from "lucide-react";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">SHARE MORE. WASTE LESS.</p>

          <h1>
            Everything you need,
            <br />
            <span>right in your community.</span>
          </h1>

          <p className="hero-description">
            Borrow, rent or buy useful items from people around you.
            Save money and make better use of resources.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">
              Get Started <ArrowRight size={18} />
            </Link>

            <Link to="/login" className="secondary-btn">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>One platform, three possibilities</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <Recycle size={32} />
            <h3>Borrow for Free</h3>
            <p>Borrow useful items from your community.</p>
          </div>

          <div className="feature-card">
            <Handshake size={32} />
            <h3>Rent Items</h3>
            <p>Rent items instead of purchasing them.</p>
          </div>

          <div className="feature-card">
            <ShieldCheck size={32} />
            <h3>Buy & Sell</h3>
            <p>Find affordable pre-owned products.</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to make sharing easier?</h2>
        <Link to="/register" className="primary-btn">
          Join BorrowBox <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default Home;