import React from 'react';
import styles from './Skills.module.css';

const skills = [
  // Web Development
  { name: 'HTML', level: '90%' },
  { name: 'CSS', level: '85%' },
  { name: 'JavaScript', level: '80%' },
  { name: 'React', level: '75%' },
  { name: 'Node.js', level: '70%' },
  { name: 'TypeScript', level: '65%' },
  { name: 'TailwindCSS', level: '70%' },

  // Data & Machine Learning
  { name: 'Python', level: '85%' },
  { name: 'Machine Learning', level: '80%' },
  { name: 'Deep Learning', level: '75%' },
  { name: 'Data Science', level: '80%' },
  { name: 'SQL / Database', level: '70%' },
];

const Skills = () => {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>My Expertise</span>
          <h2 className={styles.title}>Skills & Proficiencies</h2>
        </div>

        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <div key={index} className={styles.skillCard}>
              <div className={styles.skillHeader}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillPercent}>{skill.level}</span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;