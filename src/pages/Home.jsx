import React from "react";
import { useNavigate } from "react-router-dom";
import heroBg from "../assets/hero-bg.png";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="hero-content">
          <div className="hero-tagline">
            ✨ Your journey to wellness starts here
          </div>

          <h1 className="hero-title">
            Welcome to <span className="highlight">AAশা</span>
          </h1>

          <p className="hero-subtitle">
            Your safe, stigma-free sanctuary for mental health support.
            Find peace, guidance, and healing in a gentle space designed for you.
          </p>

          <div className="hero-buttons">
            <button
              className="button-primary"
              onClick={() => navigate("/chatbot")}
            >
              💬 Start Conversation
            </button>

            <button
              className="button-secondary"
              onClick={() => navigate("/resources")}
            >
              📖 Explore Resources
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="features-title">
          Everything you need for your mental wellness
        </h2>

        <p className="features-subtitle">
          Comprehensive support designed with care and compassion
        </p>

        <div className="features-grid">
          <div className="feature-card" onClick={() => navigate("/chatbot")}>
            <div className="feature-icon">💬</div>
            <h3>AI Support</h3>
            <p>24/7 compassionate AI companion for gentle conversations.</p>
          </div>

          <div className="feature-card" onClick={() => navigate("/resources")}>
            <div className="feature-icon">📖</div>
            <h3>Resources</h3>
            <p>Healing content, meditation guides, and wellness materials.</p>
          </div>

          <div className="feature-card" onClick={() => navigate("/booking")}>
            <div className="feature-icon">📅</div>
            <h3>Book Sessions</h3>
            <p>Connect securely with licensed professionals.</p>
          </div>

          <div className="feature-card" onClick={() => navigate("/dashboard")}>
            <div className="feature-icon">❤️</div>
            <h3>Safe Space</h3>
            <p>Judgment-free environment focused on your wellbeing.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;