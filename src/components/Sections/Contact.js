import React, { useState, useEffect, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Send,
  User,
  MessageSquare,
  Clock,
  CheckCircle,
  Globe
} from 'lucide-react';
import styles from './Contact.module.css';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ✅ Contact Info disesuaikan dengan CV kamu
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email Address',
      value: ' syifasyarifah@gmail.com',
      href: 'mailto:syifasyarifahn@gmail.com',
      description: 'Kamu bisa hubungi aku via email'
    },
    {
      icon: Phone,
      label: 'Phone Number',
      value: ' +62 812-xxxx-xxxx',
      href: 'tel:+62812xxxxxxx',
      description: 'Tersedia Senin - Jumat, 09.00 - 18.00'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: ' Gresik, Indonesia',
      href: 'https://maps.google.com/?q=Gresik,Indonesia',
      description: 'GMT+7 Timezone'
    }
  ];

  // ✅ Social Links pakai akun kamu
  const socialLinks = [
    { 
      icon: Github, 
      href: 'https://github.com/SyifaSyarifah', 
      label: 'GitHub',
      color: '#333',
      followers: 'Projects & Codes'
    },
    { 
      icon: Linkedin, 
      href: 'https://linkedin.com/in/syifasyarifah', 
      label: 'LinkedIn',
      color: '#0077b5',
      followers: 'Professional Network'
    },
    { 
      icon: Globe, 
      href: 'https://portfolio-syifa.com', 
      label: 'Portfolio Website',
      color: '#6366f1',
      followers: 'My Works'
    }
  ];

  const stats = [
    {
      icon: CheckCircle,
      value: '10+',
      label: 'Projects Completed',
      description: 'Academic & Personal Projects'
    },
    {
      icon: Clock,
      value: '<24h',
      label: 'Response Time',
      description: 'Usually fast response'
    },
    {
      icon: Globe,
      value: '3+',
      label: 'Collaboration Teams',
      description: 'Across Capstone & Research'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
      
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  return (
    <section id="contact" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>Let's Connect</span>
          <h2 className={styles.title}>Get In Touch</h2>
          <p className={styles.description}>
            Tertarik untuk berkolaborasi atau sekadar berdiskusi? 
            Jangan ragu untuk menghubungi saya melalui form, email, atau media sosial.
          </p>
          <div className={styles.titleUnderline}></div>
        </div>

        {/* Stats Section */}
        <div className={styles.statsContainer}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`${styles.statCard} ${isVisible ? styles.animate : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.statIcon}>
                <stat.icon size={24} />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statDescription}>{stat.description}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className={styles.contentGrid}>
          {/* Contact Information */}
          <div className={`${styles.contactInfo} ${isVisible ? styles.animate : ''}`}>
            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Contact Information</h3>
                <p className={styles.cardDescription}>
                  Hubungi saya melalui detail di bawah ini, atau gunakan form untuk langsung mengirim pesan.
                </p>
              </div>

              {/* Contact Details */}
              <div className={styles.contactDetails}>
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={styles.contactItem}
                  >
                    <div className={styles.contactIcon}>
                      <info.icon size={20} />
                    </div>
                    <div className={styles.contactContent}>
                      <span className={styles.contactLabel}>{info.label}</span>
                      <span className={styles.contactValue}>{info.value}</span>
                      <span className={styles.contactDescription}>{info.description}</span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className={styles.socialSection}>
                <h4 className={styles.socialTitle}>Find me on</h4>
                <div className={styles.socialLinks}>
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                      style={{ '--social-color': social.color }}
                    >
                      <div className={styles.socialIcon}>
                        <social.icon size={20} />
                      </div>
                      <div className={styles.socialContent}>
                        <span className={styles.socialLabel}>{social.label}</span>
                        <span className={styles.socialFollowers}>{social.followers}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${styles.contactForm} ${isVisible ? styles.animate : ''}`}>
            <div className={styles.formCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Send Me a Message</h3>
                <p className={styles.cardDescription}>
                  Tulis pesanmu di sini, saya akan membalas dalam waktu 1x24 jam.
                </p>
              </div>

              {submitStatus === 'success' && (
                <div className={styles.successMessage}>
                  <CheckCircle size={20} />
                  <span>Pesan berhasil dikirim! Saya akan segera menghubungi Anda.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    <User size={16} />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="Masukkan nama lengkap"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    <Mail size={16} />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="email@contoh.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>
                    <MessageSquare size={16} />
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={styles.textarea}
                    placeholder="Tulis pesanmu di sini..."
                    required
                    disabled={isSubmitting}
                    rows={6}
                  />
                </div>

                <button
                  type="submit"
                  className={`${styles.submitButton} ${isSubmitting ? styles.submitting : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className={styles.spinner}></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
