import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_container}>
        <div className={styles.socialLinks}>
          <a href="mailto:syifasyarifahn@gmail.com" className={styles.socialLink}>
            <Mail />
          </a>
          <a href="https://github.com/SyifaSyarifah" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <Github />
          </a>
          <a href="https://linkedin.com/in/syifasyarifah" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <Linkedin />
          </a>
        </div>
        <p className={styles.footer_subtext}>
          © 2025 Syifa Syarifah N.Y.M. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
