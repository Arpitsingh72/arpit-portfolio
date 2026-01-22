import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import '../styles/Experience.scss';

const Experience = () => {
  const experiences = [
    {
      company: 'Cosmofeed',
      role: 'Software Developer',
      period: 'October 2024 - October 2025',
      location: 'India',
      achievements: [
        'Contributed to building a scalable internal analytics dashboard with multiple role-based tabs',
        'Developed and implemented a robust RBAC system using React.js, Node.js, and MongoDB with custom middleware',
        'Strengthened internal security and eliminated unauthorized access incidents across 5+ critical admin dashboard features',
        'Designed and built Performance Tracking and Lead Acquisition tabs for internal teams',
        'Engineered high-traffic Events and Payments pages with 6+ reusable and scalable UI components',
        'Mentored and guided a team of junior QA testers in writing comprehensive test cases',
        'Reduced rendering latency by 25% and improved user engagement metrics'
      ]
    },
    {
      company: 'Cosmofeed',
      role: 'Associate Software Developer - Intern',
      period: 'July 2024 - October 2024',
      location: 'India',
      achievements: [
        'Enhanced UI/UX by fixing bugs and implementing responsive designs with React, Next.js, and SCSS',
        'Developed user interface components using JavaScript and React with responsive design focus',
        'Collaborated with backend developers and gained hands-on experience with Node.js and Express',
        'Enhanced understanding of server-side architecture and RESTful APIs',
        'Performed detailed bug reporting through Jira and executed systematic regression testing'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            Building production-grade applications at scale
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{exp.role}</h3>
                    <div className="experience-company">
                      <Briefcase size={18} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="experience-period">
                    <Calendar size={18} />
                    <span>{exp.period}</span>
                  </div>
                </div>
                <ul className="experience-achievements">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="education-section">
          <h3 className="education-title">Education</h3>
          <div className="education-card">
            <div className="education-header">
              <div>
                <h4 className="education-degree">B.Tech in Computer Science and Engineering</h4>
                <p className="education-institution">GL Bajaj Institute of Technology</p>
              </div>
              <div className="education-period">
                <Calendar size={18} />
                <span>June 2021 - March 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;