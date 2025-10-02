import React from 'react';
import { Download, MessageCircle, Github, Linkedin, Code } from 'lucide-react';
import Button from '../UI/Button';
import styles from './Hero.module.css';
import profileImage from '../../image/profile.jpg';

const HeroSection = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        {/* Profile di kiri */}
        <div className={styles.profile}>
          <div className={styles.profileWrapper}>
            <img
              src={profileImage}
              alt="Syifa Syarifah  - Machine Learning"
              className={styles.profileImage}
            />
          </div>

          <div className={styles.techBadges}>
              <div className={styles.techBadge}>Python</div>
              <div className={styles.techBadge}>TensorFlow</div>
              <div className={styles.techBadge}>Keras</div>
              <div className={styles.techBadge}>Scikit-learn</div>
              <div className={styles.techBadge}>Pandas</div>
              <div className={styles.techBadge}>NumPy</div>
          </div>
        </div>

        {/* Konten di kanan */}
        <div className={styles.content}>
          <div className={styles.badge}>
            <Code size={16} />
            <span>Available for Projects</span>
          </div>

          <h1 className={styles.title}>
            <span className={styles.greeting}>Hi, I'm</span>
            <span className={styles.name}>Syifa</span>
            <span className={styles.surname}>Syarifah</span>
          </h1>

          <div className={styles.roleWrapper}>
            <p className={styles.subtitle}>
              <span className={styles.roleText}>Machine Learning</span>
              <span className={styles.cursor}></span>
            </p>
          </div>

          <p className={styles.description}>
            Enthusiastic <span className={styles.highlight}>Machine Learning developer</span> with
            hands-on experience in academic and real-world projects. Passionate about
            transforming <span className={styles.highlight}>data and ideas into intelligent, scalable applications</span>.
          </p>


          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>20+</span>
              <span className={styles.statLabel}>Projects</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>3+</span>
              <span className={styles.statLabel}>Years Exp</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Clients</span>
            </div>
          </div>

          <div className={styles.buttons}>
            <Button
              variant="primary"
              icon={<MessageCircle size={20} />}
              href="#contact"
              className={styles.primaryBtn}
            >
              Let's Talk
            </Button>
            <Button
              variant="secondary"
              icon={<Download size={20} />}
              href="#"
              className={styles.secondaryBtn}
            >
              Download CV
            </Button>
          </div>

          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialLink}>
              <Github size={20} />
            </a>
            <a href="#" className={styles.socialLink}>
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;