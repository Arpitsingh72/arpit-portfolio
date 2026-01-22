import React from 'react';
import {
  Code2,
  Database,
  Layers,
  Terminal,
  GitBranch,
  Wrench,
  Boxes,
  Zap
} from 'lucide-react';
import '../styles/Skills.scss';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      icon: <Code2 size={24} />,
      skills: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'SCSS']
    },
    {
      category: 'Backend',
      icon: <Terminal size={24} />,
      skills: ['Node.js', 'Express.js', 'REST API', 'Socket.IO']
    },
    {
      category: 'Database',
      icon: <Database size={24} />,
      skills: ['MongoDB', 'PostgreSQL']
    },
    {
      category: 'State Management',
      icon: <Layers size={24} />,
      skills: ['Redux', 'Context API']
    },
    {
      category: 'Tools & Technologies',
      icon: <Wrench size={24} />,
      skills: ['Git', 'VS Code', 'Postman', 'Jira', 'Figma', 'Chrome DevTools']
    },
    {
      category: 'Authentication & Security',
      icon: <Zap size={24} />,
      skills: ['JWT', 'OTP', 'RBAC']
    },
    {
      category: 'DevOps',
      icon: <Boxes size={24} />,
      skills: ['Docker', 'Kubernetes', 'Kafka', 'Cloudinary', 'S3']
    },
    {
      category: 'Concepts',
      icon: <GitBranch size={24} />,
      skills: ["c++", "Python" ,'DSA', "OOP'S", 'System Design', 'Problem Solving']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I work with
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.category}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;