import React from 'react';
import { Code2, Database, Layout, Shield } from 'lucide-react';
import '../styles/About.scss';

const About = () => {
  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: 'Full-Stack Development',
      description: 'Expert in MERN stack with production experience in building scalable web applications'
    },
    {
      icon: <Shield size={24} />,
      title: 'Security & Authentication',
      description: 'Implemented RBAC systems with JWT authentication, eliminating unauthorized access'
    },
    {
      icon: <Layout size={24} />,
      title: 'UI/UX Excellence',
      description: 'Built 20+ reusable components with 25% performance improvement'
    },
    {
      icon: <Database size={24} />,
      title: 'Data & APIs',
      description: 'Integrated multiple REST APIs for real-time KPIs and analytics'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Passionate about building exceptional digital experiences
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              I'm a <strong>MERN Stack Developer</strong> with hands-on experience building production-level dashboards, 
              role-based access control systems, and real-time applications. In <strong>Cosmofeed</strong>, 
               I've progressed from Associate Software Developer to Software Developer.
            </p>
            <p className="about-description">
              My expertise lies in creating <strong>secure, scalable, and performant</strong> web applications with a strong 
              focus on clean architecture and exceptional user experience. I've  
              implemented robust RBAC systems, and mentored junior developers.
            </p>
            <p className="about-description">
              With a solid foundation in <strong>Data Structures & Algorithms</strong> (200+ problems solved on LeetCode and CodeChef), 
              I bring both technical depth and practical problem-solving skills to every project.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">{item.icon}</div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;