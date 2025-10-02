import React, { useEffect, useState } from 'react';
import Navbar from './components/Layout/Navbar';
import HeroSection from './components/Sections/Hero';
import SkillsSection from './components/Sections/Skills';
import ExperienceSection from './components/Sections/Experience';
import EducationSection from './components/Sections/Educations';
import ProjectsSection from './components/Sections/Projects';
import AboutSection from './components/Sections/About';
import ContactSection from './components/Sections/Contact';
import Footer from './components/Layout/Footer';

const appStyles = {
  app: {
    '--primary-color': '#3B82F6',
    '--primary-light': '#93C5FD',
    '--primary-dark': '#1D4ED8',
    '--secondary-color': '#F1F5F9',
    '--white': '#FFFFFF',
    '--text-dark': '#1F2937',
    '--text-light': '#6B7280',
    '--shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    '--shadow-hover': '0 20px 40px rgba(0, 0, 0, 0.1)',
    '--border-radius': '12px',
    '--transition': 'all 0.3s ease',
    minHeight: '100vh',
    fontFamily: '"Inter", system-ui, sans-serif',
    color: 'var(--text-dark)',
    backgroundColor: 'var(--secondary-color)'
  }
};

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'experience', 'education', 'projects', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry most in view
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const currentId = visible[0].target.id;
          setActiveSection(currentId);
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -30% 0px',
        threshold: [0.3, 0.5, 0.7]
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div style={appStyles.app}>
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
