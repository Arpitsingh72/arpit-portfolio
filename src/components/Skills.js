// import React from 'react';
// import {
//   Code2,
//   Database,
//   Layers,
//   Terminal,
//   GitBranch,
//   Wrench,
//   Boxes,
//   Zap
// } from 'lucide-react';
// import '../styles/Skills.scss';

// const Skills = () => {
//   const skillCategories = [
//     {
//       category: 'Frontend',
//       icon: <Code2 size={24} />,
//       skills: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'SCSS']
//     },
//     {
//       category: 'Backend',
//       icon: <Terminal size={24} />,
//       skills: ['Node.js', 'Express.js', 'REST API', 'Socket.IO']
//     },
//     {
//       category: 'Database',
//       icon: <Database size={24} />,
//       skills: ['MongoDB', 'PostgreSQL']
//     },
//     {
//       category: 'State Management',
//       icon: <Layers size={24} />,
//       skills: ['Redux', 'Context API']
//     },
//     {
//       category: 'Tools & Technologies',
//       icon: <Wrench size={24} />,
//       skills: ['Git', 'VS Code', 'Postman', 'Jira', 'Figma', 'Chrome DevTools']
//     },
//     {
//       category: 'Authentication & Security',
//       icon: <Zap size={24} />,
//       skills: ['JWT', 'OTP', 'RBAC']
//     },
//     {
//       category: 'DevOps',
//       icon: <Boxes size={24} />,
//       skills: ['Docker', 'Kubernetes', 'Kafka', 'Cloudinary', 'S3']
//     },
//     {
//       category: 'Concepts',
//       icon: <GitBranch size={24} />,
//       skills: ["c++", "Python" ,'DSA', "OOP'S", 'System Design', 'Problem Solving']
//     }
//   ];

//   return (
//     <section id="skills" className="skills">
//       <div className="skills-container">
//         <div className="section-header">
//           <h2 className="section-title">Technical Skills</h2>
//           <p className="section-subtitle">
//             Technologies and tools I work with
//           </p>
//         </div>

//         <div className="skills-grid">
//           {skillCategories.map((category, index) => (
//             <div key={index} className="skill-category">
//               <div className="category-header">
//                 <div className="category-icon">{category.icon}</div>
//                 <h3 className="category-title">{category.category}</h3>
//               </div>
//               <div className="skills-list">
//                 {category.skills.map((skill, idx) => (
//                   <span key={idx} className="skill-tag">
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;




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

/* =======================
   Skill → Official Docs
   ======================= */
const SKILL_LINKS = {
  // Frontend
  'HTML/CSS': 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  'JavaScript': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  'TypeScript': 'https://www.typescriptlang.org/docs/',
  'React.js': 'https://react.dev/',
  'Next.js': 'https://nextjs.org/docs',
  'SCSS': 'https://sass-lang.com/documentation/',

  // Backend
  'Node.js': 'https://nodejs.org/en/docs',
  'Express.js': 'https://expressjs.com/',
  'REST API': 'https://restfulapi.net/',
  'Socket.IO': 'https://socket.io/docs/v4/',

  // Database
  'MongoDB': 'https://www.mongodb.com/docs/',
  'PostgreSQL': 'https://www.postgresql.org/docs/',

  // State Management
  'Redux': 'https://redux.js.org/',
  'Context API': 'https://react.dev/reference/react/useContext',

  // Tools
  'Git': 'https://git-scm.com/doc',
  'VS Code': 'https://code.visualstudio.com/docs',
  'Postman': 'https://learning.postman.com/docs/',
  'Jira': 'https://support.atlassian.com/jira-software-cloud/',
  'Figma': 'https://help.figma.com/',
  'Chrome DevTools': 'https://developer.chrome.com/docs/devtools/',

  // Auth & Security
  'JWT': 'https://jwt.io/introduction',
  'OTP': 'https://en.wikipedia.org/wiki/One-time_password',
  'RBAC': 'https://auth0.com/docs/manage-users/access-control/rbac',

  // DevOps
  'Docker': 'https://docs.docker.com/',
  'Kubernetes': 'https://kubernetes.io/docs/',
  'Kafka': 'https://kafka.apache.org/documentation/',
  'Cloudinary': 'https://cloudinary.com/documentation',
  'S3': 'https://docs.aws.amazon.com/s3/',

  // Concepts
  'c++': 'https://en.cppreference.com/w/',
  'Python': 'https://docs.python.org/3/',
  'DSA': 'https://leetcode.com/u/Arpitsingh_72/',
  "OOP'S": 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/',
  'System Design': 'https://github.com/donnemartin/system-design-primer',
  'Problem Solving': 'https://leetcode.com/u/Arpitsingh_72/'
};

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
      skills: ['c++', 'Python', 'DSA', "OOP'S", 'System Design', 'Problem Solving']
    }
  ];

  const handleSkillClick = (skill) => {
    const url = SKILL_LINKS[skill];
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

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
                  <span
                    key={idx}
                    className="skill-tag"
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSkillClick(skill)}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && handleSkillClick(skill)
                    }
                    title={`Open ${skill} documentation`}
                  >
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
