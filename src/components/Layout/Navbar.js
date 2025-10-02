import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, Code, Briefcase, GraduationCap, FolderOpen, Mail } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = ({ activeSection, setActiveSection, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Brand/Logo */}
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <Code size={24} />
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Syifa Syarifah Nurul Yasin M</span>
            <span className={styles.brandSubtitle}>Machine Learning</span>
          </div>
        </div>
        
        {/* Desktop Menu */}
        <ul className={styles.desktopMenu}>
          {menuItems.map((item, index) => (
            <li key={item.id} className={styles.menuItem}>
              <a
                className={`${styles.menuLink} ${activeSection === item.id ? styles.active : ''}`}
                onClick={() => scrollToSection(item.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon size={18} className={styles.menuIcon} />
                <span className={styles.menuText}>{item.label}</span>
                <div className={styles.menuIndicator}></div>
              </a>
            </li>
          ))}
        </ul>
        
        {/* Mobile Menu Button */}
        <button
          className={styles.mobileMenuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <div className={styles.hamburgerIcon}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </button>
        
        {/* Mobile Menu Overlay */}
        <div className={`${styles.mobileMenuOverlay} ${isMobileMenuOpen ? styles.open : ''}`}>
          <div className={styles.mobileMenuContent}>
            <div className={styles.mobileMenuHeader}>
              <div className={styles.mobileBrand}>
                <Code size={20} />
                <span>Navigation</span>
              </div>
            </div>
            
            <div className={styles.mobileMenuItems}>
              {menuItems.map((item, index) => (
                <a
                  key={item.id}
                  className={`${styles.mobileMenuItem} ${activeSection === item.id ? styles.active : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.mobileMenuIcon}>
                    <item.icon size={20} />
                  </div>
                  <span className={styles.mobileMenuText}>{item.label}</span>
                  <div className={styles.mobileMenuArrow}>→</div>
                </a>
              ))}
            </div>
            
            <div className={styles.mobileMenuFooter}>
              <div className={styles.footerText}>Let's build something amazing together</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className={styles.progressBar}></div>
    </nav>
  );
};

export default Navbar;