import React from 'react';
import './about.css';

const AboutPages: React.FC = () => {
  return (
    <div className="about-container">
      {/* Header */}
      <header className="about-header">
        <h1>About Us</h1>
        <nav>
          <ul className="nav-list">
            <li><a href="/">Home</a></li>
            <li><a href="#history">History</a></li>
            <li><a href="#mission">Mission</a></li>
            <li><a href="#vision">Vision</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Main content */}
      <main className="about-main">
        {/* Company History */}
        <section id="history" className="section">
          <h2>Our History</h2>
          <p>
            Founded in 2015, our company has grown from a small team of passionate developers
            into a global provider of software solutions. Over the years, we have delivered
            projects for startups and enterprises worldwide.
          </p>
        </section>

        {/* Mission */}
        <section id="mission" className="section">
          <h2>Our Mission</h2>
          <p>
            To create innovative and reliable software that empowers businesses and individuals
            to achieve more with technology.
          </p>
        </section>

        {/* Vision */}
        <section id="vision" className="section">
          <h2>Our Vision</h2>
          <p>
            To be a leading global software company recognized for quality, creativity, and impact.
          </p>
        </section>

        {/* Team */}
        <section id="team" className="section">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <h3>Alice Johnson</h3>
              <p>CEO</p>
            </div>
            <div className="team-member">
              <h3>Bob Smith</h3>
              <p>CTO</p>
            </div>
            <div className="team-member">
              <h3>Charlie Lee</h3>
              <p>Lead Designer</p>
            </div>
          </div>
        </section>

        {/* Contact / CTA */}
        <section id="contact" className="section cta-section">
          <h2>Get in Touch</h2>
          <p>If you have any questions or want to collaborate, reach out to us!</p>
          <button>Contact Us</button>
        </section>
      </main>

      {/* Footer */}
      <footer className="about-footer">
        <p>&copy; 2025 Your Company. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutPages;
