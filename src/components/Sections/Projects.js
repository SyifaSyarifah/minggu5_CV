import React, { useEffect, useState } from "react";
import styles from "./Projects.module.css";
import { Github, ExternalLink } from "lucide-react";

// Data Project
const projects = [
  {
    title: "J-Classify – Alumni Classification & Dashboard System",
    type: "Final Project",
    date: "Februari 2025 – Juni 2025",
    status: "Completed",
    color: "#3b82f6",
    emoji: "📊",
    description:
      "Sistem berbasis web untuk klasifikasi dan visualisasi data alumni menggunakan algoritma K-Means. Dilengkapi dashboard interaktif dengan radar chart, heatmap, dan tren cluster.",
    features: [
      "Implementasi penuh K-Means: inisialisasi centroid, iterasi, konvergensi",
      "Dashboard visualisasi dengan chart interaktif",
      "Filter dinamis per tahun angkatan",
      "Ekspor laporan PDF/Excel"
    ],
    metrics: [
      { value: "500+", label: "Data Alumni" },
      { value: "3", label: "Chart Types" },
      { value: "100%", label: "Accuracy Visualized" }
    ],
    technologies: ["Laravel", "MySQL", "Chart.js", "Bootstrap"],
    links: {
      live: "https://j-classify-fafasyifa.tugas-akhir-mif22.web.id/",
      github: "https://github.com/SyifaSyarifah"
    }
  },
  {
    title: "Giziwise – Personalized Nutrition App",
    type: "Bangkit Capstone",
    date: "Maret 2024 – Juni 2024",
    status: "Completed",
    color: "#22c55e",
    emoji: "🥗",
    description:
      "Aplikasi mobile health-tech untuk rekomendasi nutrisi personal. Menggunakan Machine Learning untuk prediksi nilai gizi berdasarkan input makanan.",
    features: [
      "Model ML dengan Linear Regression & Random Forest",
      "API RESTful berbasis Flask untuk prediksi makanan",
      "Dokumentasi teknis pipeline ML & API",
      "Integrasi Google Cloud Storage untuk dataset"
    ],
    metrics: [
      { value: "95%", label: "Model Accuracy" },
      { value: "200+", label: "Food Items" },
      { value: "4", label: "Team Members" }
    ],
    technologies: ["Python", "Flask", "Google Cloud", "Android Studio"],
    links: {
      github: "https://github.com/SyifaSyarifah"
    }
  },
  {
    title: "Moodle Learning Management System",
    type: "Group Project",
    date: "Sept 2023 – Des 2023",
    status: "Completed",
    color: "#8b5cf6",
    emoji: "🎓",
    description:
      "Pengembangan sistem e-learning berbasis Moodle untuk mendukung pembelajaran digital dosen & mahasiswa.",
    features: [
      "Kustomisasi modul Moodle sesuai kebutuhan kampus",
      "Pengujian fungsional untuk reliabilitas",
      "Dokumentasi teknis dan panduan penggunaan"
    ],
    metrics: [
      { value: "300+", label: "Users" },
      { value: "10+", label: "Customized Modules" },
      { value: "4 Bulan", label: "Development Time" }
    ],
    technologies: ["Moodle", "PHP", "MySQL"],
    links: {
      github: "https://github.com/SyifaSyarifah"
    }
  }
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    setVisibleItems(projects.map((_, i) => i));
  }, []);

  const filters = ["All", "Final Project", "Bangkit Capstone", "Group Project"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>My Projects</span>
          <h2 className={styles.title}>Selected Works & Case Studies</h2>
          <p className={styles.description}>
            Koleksi proyek akademik, capstone, dan pengembangan sistem yang saya
            kerjakan. Fokus pada data-driven systems, health-tech, dan digital
            learning solutions.
          </p>
          <div className={styles.titleUnderline}></div>
        </div>

        {/* Filter */}
        <div className={styles.filterContainer}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={`${styles.filterButton} ${
                activeFilter === filter ? styles.active : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project, i) => (
            <div
              key={i}
              className={`${styles.projectCard} ${
                visibleItems.includes(i) ? styles.animate : ""
              }`}
              style={{ "--project-color": project.color }}
            >
              {/* Image */}
              <div className={styles.projectImage}>
                <div className={styles.imageContent}>
                  <span className={styles.emoji}>{project.emoji}</span>
                </div>
                <div className={styles.projectBadge}>
                  <span className={styles.projectType}>{project.type}</span>
                  <span
                    className={styles.statusDot}
                    style={{ backgroundColor: project.color }}
                  ></span>
                </div>
              </div>

              {/* Content */}
              <div className={styles.projectContent}>
                <div className={styles.projectHeader}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <div className={styles.projectMeta}>
                    <span className={styles.timeline}>{project.date}</span>
                    <span className={styles.status}>{project.status}</span>
                  </div>
                </div>

                <p className={styles.projectDescription}>
                  {project.description}
                </p>

                {/* Features */}
                <div className={styles.featuresSection}>
                  <h4 className={styles.featuresTitle}>Key Features:</h4>
                  <ul className={styles.featuresList}>
                    {project.features.map((feat, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        <span className={styles.featureBullet}></span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                <div className={styles.metricsSection}>
                  <div className={styles.metrics}>
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className={styles.metric}>
                        <span className={styles.metricValue}>
                          {metric.value}
                        </span>
                        <span className={styles.metricLabel}>
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className={styles.technologiesSection}>
                  <div className={styles.techList}>
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className={styles.techBadge}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className={styles.projectActions}>
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionButton}
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.actionButton} ${styles.secondary}`}
                    >
                      <Github size={16} /> Github
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
