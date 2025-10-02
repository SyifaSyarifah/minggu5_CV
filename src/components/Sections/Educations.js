import React, { useState, useEffect, useRef } from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  Trophy
} from 'lucide-react';
import styles from './Educations.module.css';

const EducationSection = () => {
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

  const education = [
    {
      title: 'D3 Manajemen Informatika',
      institution: 'Politeknik Negeri Jember',
      location: 'Jember, Indonesia',
      date: '2022 - 2025',
      type: 'Higher Education',
      icon: GraduationCap,
      color: '#ec4899',
      status: 'Current',
      gpa: '3.84/4.00',
      description: 'Program studi Manajemen Informatika yang berfokus pada pengembangan website, database management, dan analisis data. Aktif dalam berbagai proyek akademik dan organisasi kampus dengan prestasi akademik yang konsisten.',
      achievements: [
        'IPK 3.84 - Prestasi akademik dengan konsistensi tinggi',
        'Menyelesaikan Tugas Akhir tentang Klasifikasi K-Means dan Dashboard Visualisasi',
        'Koordinator Humas Robotika IR-64 Politeknik Negeri Jember',
        'Anggota aktif HIMANIKA (Himpunan Manajemen Informatika)',
        'Berhasil menyelesaikan program Bangkit Academy 2024 - Machine Learning Path'
      ],
      coursework: ['Web Development (Laravel)', 'Database & SQL', 'Data Analytics', 'UI/UX Design', 'Machine Learning', 'Software Testing']
    },
    {
      title: 'Rekayasa Perangkat Lunak',
      institution: 'SMK Semen Gresik',
      location: 'Gresik, Indonesia',
      date: '2019 - 2022',
      type: 'Secondary Education',
      icon: BookOpen,
      color: '#f472b6',
      status: 'Graduated',
      gpa: '84.86/100',
      description: 'Jurusan Rekayasa Perangkat Lunak dengan fokus pada pengembangan software dan programming. Aktif dalam organisasi sekolah dan menjalani program magang di industri untuk mengasah kemampuan praktis.',
      achievements: [
        'Lulus dengan nilai 84.86 - Prestasi akademik yang baik',
        'Magang sebagai Front End Developer di PT Sinergi Informatika Semen Indonesia',
        'Aktif sebagai anggota OSIS SMK Semen Gresik',
        'Anggota KIPAN (Kader Inti Pemuda Anti Narkoba) Gresik',
        'Mengembangkan kemampuan programming dan web development sejak dini'
      ],
      coursework: ['Pemrograman Dasar', 'Web Development', 'Database Management', 'UI/UX Design', 'Software Engineering']
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Higher Education': return GraduationCap;
      case 'Secondary Education': return BookOpen;
      case 'Certification': return Award;
      default: return GraduationCap;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Current': return '#22c55e';
      case 'Graduated': return '#ec4899';
      case 'In Progress': return '#f59e0b';
      default: return '#ec4899';
    }
  };

  return (
    <section id="education" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>Academic Foundation</span>
          <h2 className={styles.title}>Education & Learning</h2>
          <p className={styles.description}>
            Perjalanan akademik saya yang membentuk fondasi kuat dalam bidang teknologi informasi, 
            dari pendidikan menengah kejuruan hingga perguruan tinggi.
          </p>
          <div className={styles.titleUnderline}></div>
        </div>

        {/* Education Timeline */}
        <div className={styles.timeline}>
          <div className={styles.timelineLine}></div>
          
          {education.map((edu, index) => {
            const TypeIcon = getTypeIcon(edu.type);
            
            return (
              <div
                key={index}
                className={`${styles.timelineItem} ${isVisible ? styles.animate : ''}`}
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  '--education-color': edu.color
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Timeline Node */}
                <div className={styles.timelineNode}>
                  <div className={styles.nodeIcon}>
                    <edu.icon size={20} />
                  </div>
                </div>

                {/* Education Card */}
                <div className={`${styles.educationCard} ${activeIndex === index ? styles.active : ''}`}>
                  <div className={styles.cardHeader}>
                    <div className={styles.headerTop}>
                      <div className={styles.typeWrapper}>
                        <TypeIcon size={16} />
                        <span className={styles.educationType}>{edu.type}</span>
                      </div>
                      <div className={styles.dateWrapper}>
                        <Calendar size={16} />
                        <span className={styles.date}>{edu.date}</span>
                      </div>
                    </div>
                    
                    <h3 className={styles.degreeTitle}>{edu.title}</h3>
                    <div className={styles.institutionInfo}>
                      <h4 className={styles.institution}>{edu.institution}</h4>
                      <div className={styles.locationWrapper}>
                        <div className={styles.location}>
                          <MapPin size={14} />
                          <span>{edu.location}</span>
                        </div>
                        <div className={styles.statusWrapper}>
                          <div 
                            className={styles.statusDot} 
                            style={{ backgroundColor: getStatusColor(edu.status) }}
                          ></div>
                          <span className={styles.status}>{edu.status}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className={styles.gpaWrapper}>
                      <Trophy size={16} />
                      <span className={styles.gpa}>GPA: {edu.gpa}</span>
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <p className={styles.educationDescription}>
                      {edu.description}
                    </p>

                    {/* Key Achievements */}
                    <div className={styles.achievementsSection}>
                      <h5 className={styles.achievementsTitle}>Key Achievements:</h5>
                      <ul className={styles.achievementsList}>
                        {edu.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className={styles.achievementItem}>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Coursework */}
                    <div className={styles.courseworkSection}>
                      <span className={styles.courseworkLabel}>Key Coursework:</span>
                      <div className={styles.courseworkList}>
                        {edu.coursework.map((course, courseIndex) => (
                          <span key={courseIndex} className={styles.courseBadge}>
                            {course}
                          </span>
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

export default EducationSection;