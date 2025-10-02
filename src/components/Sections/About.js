import React from 'react';
import { MapPin, Target, Award, Heart } from 'lucide-react';
import styles from './About.module.css';
import profileImage from '../../image/profile.jpg';

const About = () => {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>About Me</span>
          <h2 className={styles.title}>Get to Know Me Better</h2>
          <div className={styles.titleUnderline}></div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Foto di kiri */}
          <div className={styles.profileSection}>
            <div className={styles.profileCard}>
              <div className={styles.imageWrapper}>
                <div className={styles.imageBackground}></div>
                <img
                  src={profileImage}
                  alt="Profile"
                  className={styles.profileImage}
                />
              </div>
              <h3 className={styles.name}>Syifa Syarifah Nurul Yasin M.</h3>
              <p className={styles.role}>Machine Learning Enthusiast</p>
              <div className={styles.location}>
                <MapPin size={16} />
                <span>Gresik, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Teks di kanan */}
          <div className={styles.textSection}>
            <p className={styles.introText}>
              I am a <strong>Machine Learning enthusiast</strong> passionate about transforming data and ideas into impactful solutions.
            </p>
            <p className={styles.detailText}>
              With hands-on experience in academic projects, capstone research, and real-world applications, I specialize in
              building <strong>intelligent systems, scalable web apps, and data-driven insights</strong> using Python, TensorFlow, and modern technologies.
            </p>
            <p className={styles.missionText}>
              “Leveraging machine learning and research to create meaningful digital innovations.”
            </p>

            {/* Highlights */}
            <div className={styles.highlights}>
              <h4 className={styles.highlightsTitle}>Highlights</h4>
              <div className={styles.highlightList}>
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}><Award size={20} /></div>
                  <p>Capstone Project Achievements</p>
                </div>
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}><Target size={20} /></div>
                  <p>Experience in ML & Web Development</p>
                </div>
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}><Heart size={20} /></div>
                  <p>Passionate about Research & Collaboration</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <p className={styles.ctaText}>
            Always eager to collaborate on <strong>machine learning, data science, and innovative web projects</strong> that make a positive impact.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
