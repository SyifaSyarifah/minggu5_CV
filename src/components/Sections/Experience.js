import React, { useState, useEffect, useRef } from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Award, 
  Users, 
  Code, 
  GraduationCap,
  Brain,
  Smartphone
} from 'lucide-react';
import styles from './Experience.module.css';

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: 'Tugas Akhir - Analisa Klasifikasi & Visualisasi Dashboard Kompetensi Alumni',
      company: 'Politeknik Negeri Jember',
      location: 'Jember, Indonesia',
      date: 'Februari 2025 - Juni 2025',
      type: 'Academic Project',
      icon: Code,
      color: '#6366f1',
      description: 'Membangun sistem klasifikasi data alumni menggunakan algoritma K-Means untuk kebutuhan profil lulusan Manajemen Informatika.',
      achievements: [
        'Mengimplementasikan clustering K-Means penuh di Laravel (data processing, iterasi centroid, penyimpanan hasil).',
        'Mendesain tampilan iterasi interaktif (centroid awal, hasil tiap iterasi, konvergensi).',
        'Membuat dashboard visualisasi (pie chart, tren per angkatan, radar chart, heatmap).',
        'Menambahkan fitur filter tahun, ekspor PDF/Excel, dan re-proses klasifikasi.'
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'Chart.js', 'JavaScript', 'Data Visualization']
    },
    {
      title: 'UI/UX Designer & Software Tester',
      company: 'PT Cendana Teknika Utama',
      location: 'Jember, Indonesia',
      date: 'Agustus 2024 - Desember 2024',
      type: 'Internship',
      icon: Briefcase,
      color: '#8b5cf6',
      description: 'Berfokus pada desain antarmuka, pengujian perangkat lunak, dan pengembangan modul Odoo untuk sistem ERP.',
      achievements: [
        'Mendesain UI aplikasi mobile SIMRS Semen Padang dengan fokus UX.',
        'Melakukan video editing untuk materi training internal.',
        'Mengembangkan modul menggunakan Odoo ERP.',
        'Menyusun dokumentasi & product catalog SIMPASAR, SIMRS, SIMPADA.'
      ],
      technologies: ['Figma', 'UI/UX Design', 'Odoo ERP', 'Software Testing', 'Video Editing']
    },
    {
      title: 'Koordinator Humas',
      company: 'Robotika IR-64 - Politeknik Negeri Jember',
      location: 'Jember, Indonesia',
      date: 'September 2023 - September 2024',
      type: 'Organization',
      icon: Users,
      color: '#14b8a6',
      description: 'Mengelola komunikasi internal/eksternal tim Robotika IR-64 dan publikasi media sosial.',
      achievements: [
        'Meningkatkan engagement media sosial dengan konten kreatif bertema hari besar.',
        'Mengkoordinasikan publikasi kegiatan tim dan mendokumentasikan aktivitas komunikasi.'
      ],
      technologies: ['Public Relations', 'Content Creation', 'Social Media Management']
    },
    {
      title: 'Bangkit Academy - Machine Learning Path',
      company: 'Google, GoTo, Traveloka',
      location: 'Indonesia',
      date: 'Februari 2024 - Juli 2024',
      type: 'Professional Certification',
      icon: Brain,
      color: '#f59e0b',
      description: 'Menyelesaikan program intensif Machine Learning dengan kolaborasi lintas keahlian (ML, Cloud, Mobile).',
      achievements: [
        'Menguasai tools Python, Scikit-learn, TensorFlow, Google Colab.',
        'Mengerjakan capstone project dengan tim lintas disiplin.',
        'Mendalami end-to-end ML pipeline (preprocessing, training, evaluation, deployment).'
      ],
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Google Colab', 'Machine Learning']
    },
    {
      title: 'Pengembangan Moodle - Teaching Factory JTINOVA',
      company: 'Politeknik Negeri Jember',
      location: 'Jember, Indonesia',
      date: 'September 2023 - Desember 2023',
      type: 'Academic Project',
      icon: Code,
      color: '#06b6d4',
      description: 'Bertanggung jawab merancang & menguji sistem e-learning berbasis Moodle.',
      achievements: [
        'Mengembangkan Moodle sebagai standar fitur e-learning.',
        'Melakukan uji coba perangkat lunak bersama user.',
        'Mendokumentasikan penggunaan Moodle agar mudah dipahami.'
      ],
      technologies: ['Moodle', 'PHP', 'MySQL', 'Software Testing', 'Documentation']
    },
    {
      title: 'Junior Mobile Programmer - VSGA KOMINFO',
      company: 'Kementerian Kominfo',
      location: 'Jember, Indonesia',
      date: 'Juni 2023 - Agustus 2023',
      type: 'Certification',
      icon: Smartphone,
      color: '#ef4444',
      description: 'Program pelatihan dan sertifikasi Junior Mobile Programmer oleh KOMINFO.',
      achievements: [
        'Mempelajari bahasa pemrograman mobile & database design.',
        'Merancang database untuk aplikasi mobile.',
        'Mengikuti uji kompetensi LSP Mobile Application.'
      ],
      technologies: ['Java', 'Android Studio', 'SQLite', 'Mobile Development']
    },
    {
      title: 'Front End Developer Intern',
      company: 'PT Sinergi Informatika Semen Indonesia',
      location: 'Gresik, Indonesia',
      date: 'Juli 2021 - Desember 2021',
      type: 'Internship',
      icon: Briefcase,
      color: '#ec4899',
      description: 'Bertugas mengembangkan web profile dasar dan prototype aplikasi berbasis Android.',
      achievements: [
        'Merancang prototype UI di Figma untuk aplikasi order berbasis Android.',
        'Membuat flowchart sistem pengiriman barang agar lebih efisien.',
        'Mengembangkan web profile dengan Bootstrap, PHP, JS.',
        'Bekerja sama dengan tim dalam penyusunan dokumen perusahaan.'
      ],
      technologies: ['Figma', 'Bootstrap', 'PHP', 'JavaScript', 'Web Development']
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Professional Experience': return Briefcase;
      case 'Internship': return Briefcase;
      case 'Academic Project': return Code;
      case 'Organization': return Users;
      case 'Professional Certification': return GraduationCap;
      case 'Certification': return Award;
      default: return Briefcase;
    }
  };

  return (
    <section id="experience" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>Professional Journey</span>
          <h2 className={styles.title}>Experience & Achievements</h2>
          <p className={styles.description}>
            Sebuah rangkuman perjalanan akademik, magang, organisasi, dan sertifikasi yang telah membentuk kompetensi saya dalam bidang teknologi informasi.
          </p>
          <div className={styles.titleUnderline}></div>
        </div>

        {/* Timeline */}
        <div className={styles.timeline}>
          <div className={styles.timelineLine}></div>
          {experiences.map((experience, index) => {
            const TypeIcon = getTypeIcon(experience.type);
            return (
              <div
                key={index}
                className={`${styles.timelineItem} ${isVisible ? styles.animate : ''}`}
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  '--experience-color': experience.color
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className={styles.timelineNode}>
                  <div className={styles.nodeIcon}>
                    <experience.icon size={20} />
                  </div>
                </div>

                <div className={`${styles.experienceCard} ${activeIndex === index ? styles.active : ''}`}>
                  <div className={styles.cardHeader}>
                    <div className={styles.headerTop}>
                      <div className={styles.typeWrapper}>
                        <TypeIcon size={16} />
                        <span className={styles.experienceType}>{experience.type}</span>
                      </div>
                      <div className={styles.dateWrapper}>
                        <Calendar size={16} />
                        <span className={styles.date}>{experience.date}</span>
                      </div>
                    </div>
                    
                    <h3 className={styles.jobTitle}>{experience.title}</h3>
                    <div className={styles.companyInfo}>
                      <h4 className={styles.company}>{experience.company}</h4>
                      <div className={styles.location}>
                        <MapPin size={14} />
                        <span>{experience.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <p className={styles.experienceDescription}>
                      {experience.description}
                    </p>

                    <div className={styles.achievementsSection}>
                      <h5 className={styles.achievementsTitle}>Key Achievements:</h5>
                      <ul className={styles.achievementsList}>
                        {experience.achievements.map((ach, i) => (
                          <li key={i} className={styles.achievementItem}>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.technologiesSection}>
                      <span className={styles.techLabel}>Technologies & Skills:</span>
                      <div className={styles.techList}>
                        {experience.technologies.map((tech, i) => (
                          <span key={i} className={styles.techBadge}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;