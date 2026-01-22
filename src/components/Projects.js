import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import '../styles/Projects.scss';

const Projects = () => {
  const projects = [
    {
      title: 'Internal Dashboard',
      period: 'January 2025 - June 2025',
      description: 'Designed and developed a full-stack internal dashboard from scratch using the MERN stack. Implemented secure login/signup, authentication, and role-based authorization for controlled access across internal teams.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'RBAC'],
      impact: '25% improvement in operational efficiency',
      metrics: ['5+ critical features secured', 'Zero unauthorized access incidents', 'Real-time KPIs integration'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MHx8fHwxNzY5MTAxMjY4fDA&ixlib=rb-4.1.0&q=85',
    },
    {
      title: 'Secure Real-Time Chat Application',
      period: 'November 2024 - Present',
      description: 'Developed a real-time chat application enabling instant one-to-one messaging with dynamic updates and a responsive UI. Built a secure authentication system with JWT-based login and OTP-driven registration.',
      techStack: ['React', 'Node.js', 'Socket.IO', 'MongoDB', 'JWT', 'OTP'],
      impact: 'Enabled secure real-time communication',
      metrics: ['Real-time message delivery', 'Multi-step verification', 'Responsive UI across devices'],
      image: 'https://images.unsplash.com/photo-1662974770404-468fd9660389?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxjaGF0JTIwYXBwbGljYXRpb258ZW58MHx8fHwxNzY5MTAxMjczfDA&ixlib=rb-4.1.0&q=85',
      githubLink: 'https://github.com/Arpitsingh72/CHAT-APP',
    },
    {
      title: 'Todo List Application',
      period: 'January 2025 - February 2025',
      description: 'Developed a responsive To-Do List web application using React.js, implementing full CRUD functionality with a component-based architecture and efficient state management via useState and props.',
      techStack: ['React.js', 'JavaScript', 'CSS'],
      impact: 'Improved code scalability and maintainability',
      metrics: ['Full CRUD operations', 'Component-based architecture', 'Instant UI rendering'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHx0YXNrJTIwbWFuYWdlbWVudHxlbnwwfHx8fDE3NjkxMDEyNzl8MA&ixlib=rb-4.1.0&q=85',
      githubLink: 'https://github.com/Arpitsingh72/Advance-Todo-List',
    },
    {
      title: 'Typing Test Application',
      period: 'November 2024 - December 2024',
      description: 'Built a React.js-based Typing Test application that calculates real-time Words Per Minute (WPM) and typing accuracy, using optimized state management for instant feedback and user performance analysis.',
      techStack: ['React.js', 'JavaScript', 'CSS'],
      impact: 'Real-time performance analysis',
      metrics: ['WPM calculation', 'Accuracy tracking', 'Instant feedback system'],
      image: 'https://images.unsplash.com/photo-1767589908215-f583b894c9d2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHw0fHx0eXBpbmclMjB0ZXN0fGVufDB8fHx8MTc2OTEwMTI4NXww&ixlib=rb-4.1.0&q=85',
      githubLink: 'https://github.com/Arpitsingh72/advance-typing-test',
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Building production-ready applications with real-world impact
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <div className="project-links">
                    {/* <a href={project?.githubLink} className="project-link" aria-label="View on GitHub">
                      <Github size={24} />
                    </a>
                    <a href={project?.liveLink} className="project-link" aria-label="View live demo">
                      <ExternalLink size={24} />
                    </a> */}
                    {project.githubLink && (
  <a
    href={project.githubLink}
    className="project-link"
    aria-label="View on GitHub"
    target="_blank"
    rel="noreferrer"
  >
    <Github size={24} />
  </a>
)}

{project.liveLink && (
  <a
    href={project.liveLink}
    className="project-link"
    aria-label="View live demo"
    target="_blank"
    rel="noreferrer"
  >
    <ExternalLink size={24} />
  </a>
)}

                  </div>
                </div>
              </div>
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-period">{project.period}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-impact">
                  <span className="impact-badge">{project.impact}</span>
                </div>
                <div className="project-metrics">
                  {project.metrics.map((metric, idx) => (
                    <span key={idx} className="metric-item">{metric}</span>
                  ))}
                </div>
                <div className="project-tech">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;