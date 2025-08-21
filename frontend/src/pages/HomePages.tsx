import React from 'react';
import './home.css';

const HomePages: React.FC = () => {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <h1>Welcome to Our Website</h1>
        <nav>
          <ul className="nav-list">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="home-main">
        {/* About Section */}
        <section id="about" className="section">
          <h2>About Us</h2>
          <p>
            We are a passionate team of developers and designers committed to building modern web solutions.
            Our mission is to deliver high-quality software that makes a difference.
          </p>
        </section>

        {/* Services Section */}
        <section id="services" className="section">
          <h2>Our Services</h2>
          <ul>
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>Mobile Applications</li>
            <li>Cloud Solutions</li>
            <li>Consulting</li>
          </ul>
        </section>

        {/* Features Section */}
        <section id="features" className="section">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Fast Performance</h3>
              <p>Our applications are optimized for speed and efficiency.</p>
            </div>
            <div className="feature-card">
              <h3>Responsive Design</h3>
              <p>Accessible and functional across all devices and screen sizes.</p>
            </div>
            <div className="feature-card">
              <h3>Secure</h3>
              <p>We implement industry-standard security practices to protect your data.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="section">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <h3>Manish Shrestha</h3>
              <p>Lead Developer</p>
            </div>
            <div className="team-member">
              <h3>Sunil Thapa</h3>
              <p>UI/UX Designer</p>
            </div>
            <div className="team-member">
              <h3>Manish Rai</h3>
              <p>Project Manager</p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="section">
          <h2>Testimonials</h2>
          <div className="testimonial-card">
            <p>"This team transformed our business with their amazing software!"</p>
            <span>- Client A</span>
          </div>
          <div className="testimonial-card">
            <p>"Professional, timely, and creative. Highly recommended."</p>
            <span>- Client B</span>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section id="cta" className="section cta-section">
          <h2>Ready to Start Your Project?</h2>
          <p>Contact us today to get a free consultation and quote.</p>
          <button>Get Started</button>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <h2>Contact Us</h2>
          <form className="contact-form">
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <textarea placeholder="Message" required></textarea>
            <button type="submit">Send</button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <p>&copy; 2025 Your Company. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePages;
