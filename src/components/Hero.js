import React from 'react';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';
import '../styles/Hero.scss';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    // Link to the resume PDF
    window.open('https://customer-assets.emergentagent.com/job_9d651a3b-cb9e-4f4c-bfc0-59481ff7ede6/artifacts/8nbs7ixk_Resume%20%281%29.pdf', '_blank');
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">MERN Stack Developer</div>
          <h1 className="hero-title">
            Building <span className="highlight">scalable</span>,{' '}
            <span className="highlight">secure</span>, and{' '}
            <span className="highlight">high-performance</span> web applications
          </h1>
          <p className="hero-description">
            Full-stack developer with 1+ years of experience at Cosmofeed, specializing in React, Next.js, Node.js, and MongoDB. 
            Proven track record of building production-level dashboards, implementing RBAC systems, and optimizing application performance.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">25%</span>
              <span className="stat-label">Performance Boost</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">200+</span>
              <span className="stat-label">DSA Problems Solved</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Production Features</span>
            </div>
          </div>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              View Projects <ArrowRight size={20} />
            </button>
            <button className="btn btn-secondary" onClick={handleDownloadResume}>
              <Download size={20} /> Download Resume
            </button>
          </div>
          <div className="hero-social">
            <a href="https://github.com/Arpitsingh72" target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/arpit72/" target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={24} />
            </a>
            <a href="mailto:arpitsingh888167@gmail.com" className="social-link">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;