'use client';

import { useEffect, useState } from 'react';
import { portfolioData, skillsData } from '@/lib/data';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Loading screen effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % portfolioData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Initialize particles
  useEffect(() => {
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
      const particleCount = 15;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (18 + Math.random() * 8) + 's';
        particlesContainer.appendChild(particle);
      }
    }
  }, []);

  // Header scroll effect
  useEffect(() => {
    const header = document.getElementById('header');
    const handleScroll = () => {
      if (header) {
        if (window.scrollY > 100) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scrolling
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    const header = document.getElementById('header');
    if (section && header) {
      const headerHeight = header.offsetHeight;
      const targetPosition = section.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Navigation active state
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateActiveNav = () => {
      const scrollPosition = window.scrollY + 100;
      sections.forEach(section => {
        const htmlElement = section as HTMLElement;
        const sectionTop = htmlElement.offsetTop;
        const sectionHeight = htmlElement.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href')?.substring(1);
            if (href === sectionId) {
              link.classList.add('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', updateActiveNav);
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  // Animated counter for stats
  const animateCounter = (element: HTMLElement, target: number) => {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const counter = setInterval(() => {
      current += step;
      if (current >= target) {
        element.textContent = target.toString();
        clearInterval(counter);
      } else {
        element.textContent = Math.floor(current).toString();
      }
    }, 16);
  };

  // Intersection Observer for stats animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statNumbers = entry.target.querySelectorAll('.stat-number');
          statNumbers.forEach(number => {
            if (!number.classList.contains('animated')) {
              number.classList.add('animated');
              const target = parseInt(number.getAttribute('data-target') || '0');
              animateCounter(number as HTMLElement, target);
            }
          });
        }
      });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      observer.observe(statsSection);
    }
  }, []);

  // Mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Form submission
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    alert(`Thank you ${data.name}! Your message has been transmitted successfully. We'll respond within 24 hours.`);
    e.currentTarget.reset();
  };

  // Filter skills by category
  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div className="loader" id="loader">
          <div className="loader-content">
            <div className="loader-prism">
              <div className="prism-face"></div>
              <div className="prism-face"></div>
              <div className="prism-face"></div>
            </div>
            <div style={{color: 'var(--accent-purple)', fontSize: '18px', textTransform: 'uppercase', letterSpacing: '3px'}}>
              Refracting Reality...
            </div>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <header className="header" id="header">
        <nav className="nav-container">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
            <div className="logo-icon">
              <div className="logo-prism">
                <div className="prism-shape"></div>
              </div>
            </div>
            <span className="logo-text">
              <span className="prism">PRISM</span>
              <span className="flux">FLUX</span>
            </span>
          </a>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="navMenu">
            <li><a href="#home" className="nav-link active" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a></li>
            <li><a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a></li>
            <li><a href="#stats" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('stats'); }}>Metrics</a></li>
            <li><a href="#skills" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Arsenal</a></li>
            <li><a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
          </ul>

          <div className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} id="menuToggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </header>

      {/* Hero Section with 3D Carousel */}
      <section className="hero" id="home">
        <div className="carousel-container">
          <div className="carousel" id="carousel">
            {portfolioData.map((data, index) => (
              <div key={data.id} className="carousel-item" data-index={index}>
                <div className="card">
                  <div className="card-number">0{data.id}</div>
                  <div className="card-image">
                    <img
                      src={data.image}
                      alt={data.title}
                      width={400}
                      height={200}
                    />
                  </div>
                  <h3 className="card-title">{data.title}</h3>
                  <p className="card-description">{data.description}</p>
                  <div className="card-tech">
                    {data.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                  <button className="card-cta" onClick={() => scrollToSection('about')}>Explore</button>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-controls">
            <button className="carousel-btn" id="prevBtn" onClick={() => setCurrentIndex((prev) => (prev - 1 + portfolioData.length) % portfolioData.length)}>‹</button>
            <button className="carousel-btn" id="nextBtn" onClick={() => setCurrentIndex((prev) => (prev + 1) % portfolioData.length)}>›</button>
          </div>

          <div className="carousel-indicators" id="indicators">
            {portfolioData.map((_, index) => (
              <div
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                data-index={index}
                onClick={() => setCurrentIndex(index)}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Prism Philosophy Section (About) */}
      <section className="philosophy-section" id="about">
        <div className="philosophy-container">
          <div className="prism-line"></div>

          <h2 className="philosophy-headline">
            Refracting Ideas<br />Into Reality
          </h2>

          <p className="philosophy-subheading">
            At PRISM FLUX, we transform complex challenges into elegant solutions through the convergence of
            cutting-edge technology and visionary design. Every project is a spectrum of possibilities
            waiting to be discovered.
          </p>

          <div className="philosophy-pillars">
            <div className="pillar">
              <div className="pillar-icon">💎</div>
              <h3 className="pillar-title">Innovation</h3>
              <p className="pillar-description">
                Breaking boundaries with revolutionary approaches that redefine industry standards and push the limits of what's possible. Elevate your designs with premium vector stickers from <a href="https://www.vectorsticker.com" rel="nofollow" target="_blank">VectorSticker</a>.
              </p>
            </div>

            <div className="pillar">
              <div className="pillar-icon">🔬</div>
              <h3 className="pillar-title">Precision</h3>
              <p className="pillar-description">
                Meticulous attention to detail ensures every pixel, every line of code, and every interaction is perfectly crafted by <a href="https://templatemo.com" rel="nofollow" target="_blank" style={{color: 'var(--accent-cyan)', textDecoration: 'none'}}>TemplateMo</a>, enhanced with stunning visuals from <a href="https://unsplash.com" rel="nofollow" target="_blank" style={{color: 'var(--accent-cyan)', textDecoration: 'none'}}>Unsplash</a>.
              </p>
            </div>

            <div className="pillar">
              <div className="pillar-icon">∞</div>
              <h3 className="pillar-title">Evolution</h3>
              <p className="pillar-description">
                Continuous adaptation and growth, staying ahead of trends while building timeless solutions for tomorrow. Boost your productivity with the easy-to-use timer tools at <a href="https://timermo.com" rel="nofollow" target="_blank">TimerMo</a>.
              </p>
            </div>
          </div>

          <div className="philosophy-particles" id="particles"></div>
        </div>
      </section>

      {/* Stats Section with Content */}
      <section className="stats-section" id="stats">
        <div className="section-header">
          <h2 className="section-title">Performance Metrics</h2>
          <p className="section-subtitle">Real-time analytics and achievements powered by cutting-edge technology</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-number" data-target="150">0</div>
            <div className="stat-label">Projects Completed</div>
            <p className="stat-description">Successfully delivered enterprise-level solutions across multiple industries with 100% on-time completion rate.</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-number" data-target="99">0</div>
            <div className="stat-label">Client Satisfaction %</div>
            <p className="stat-description">Maintaining excellence through continuous feedback loops and agile development methodologies.</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-number" data-target="25">0</div>
            <div className="stat-label">Industry Awards</div>
            <p className="stat-description">Recognized globally for innovation in digital transformation and technological advancement.</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💎</div>
            <div className="stat-number" data-target="500">0</div>
            <div className="stat-label">Code Commits Daily</div>
            <p className="stat-description">Continuous integration and deployment with automated testing ensuring maximum code quality.</p>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section - Technical Arsenal */}
      <section className="skills-section" id="skills">
        <div className="skills-container">
          <div className="section-header">
            <h2 className="section-title">Technical Arsenal</h2>
            <p className="section-subtitle">Mastery of cutting-edge technologies and frameworks</p>
          </div>

          <div className="skill-categories">
            <div className={`category-tab ${activeCategory === 'all' ? 'active' : ''}`} data-category="all" onClick={() => setActiveCategory('all')}>All Skills</div>
            <div className={`category-tab ${activeCategory === 'frontend' ? 'active' : ''}`} data-category="frontend" onClick={() => setActiveCategory('frontend')}>Frontend</div>
            <div className={`category-tab ${activeCategory === 'backend' ? 'active' : ''}`} data-category="backend" onClick={() => setActiveCategory('backend')}>Backend</div>
            <div className={`category-tab ${activeCategory === 'cloud' ? 'active' : ''}`} data-category="cloud" onClick={() => setActiveCategory('cloud')}>Cloud & DevOps</div>
            <div className={`category-tab ${activeCategory === 'emerging' ? 'active' : ''}`} data-category="emerging" onClick={() => setActiveCategory('emerging')}>Emerging Tech</div>
          </div>

          <div className="skills-hexagon-grid" id="skillsGrid">
            {filteredSkills.map((skill, index) => (
              <div key={skill.name} className="skill-hexagon" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="hexagon-inner">
                  <div className="hexagon-content">
                    <div className="skill-icon-hex">{skill.icon}</div>
                    <div className="skill-name-hex">{skill.name}</div>
                    <div className="skill-level">
                      <div className="skill-level-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                    <div className="skill-percentage-hex">{skill.level}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="section-header">
          <h2 className="section-title">Initialize Connection</h2>
          <p className="section-subtitle">Ready to transform your vision into reality? Let's connect.</p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <a href="https://maps.google.com/?q=Silicon+Valley+CA+94025" target="_blank" className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-text">
                <h4>Location</h4>
                <p>Silicon Valley, CA 94025</p>
              </div>
            </a>

            <a href="mailto:hello@prismflux.io" className="info-item">
              <div className="info-icon">📧</div>
              <div className="info-text">
                <h4>Email</h4>
                <p>hello@prismflux.io</p>
              </div>
            </a>

            <a href="tel:+15551234567" className="info-item">
              <div className="info-icon">📱</div>
              <div className="info-text">
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </a>

            <a href="https://calendly.com" target="_blank" className="info-item">
              <div className="info-icon">📅</div>
              <div className="info-text">
                <h4>Schedule Meeting</h4>
                <p>Book a consultation</p>
              </div>
            </a>
          </div>

          <form className="contact-form" id="contactForm" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required></textarea>
            </div>

            <button type="submit" className="submit-btn">Transmit Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">
                <div className="logo-prism">
                  <div className="prism-shape"></div>
                </div>
              </div>
              <span className="logo-text">
                <span className="prism">PRISM</span>
                <span className="flux">FLUX</span>
              </span>
            </div>
            <p className="footer-description">
              Refracting complex challenges into brilliant solutions through the convergence of art, science, and technology.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon">f</a>
              <a href="#" className="social-icon">t</a>
              <a href="#" className="social-icon">in</a>
              <a href="#" className="social-icon">ig</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <div className="footer-links">
              <a href="#">Web Development</a>
              <a href="#">App Development</a>
              <a href="#">Cloud Solutions</a>
              <a href="#">AI Integration</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <div className="footer-links">
              <a href="#">About Us</a>
              <a href="#">Our Team</a>
              <a href="#">Careers</a>
              <a href="#">Press Kit</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <div className="footer-links">
              <a href="#">Documentation</a>
              <a href="#">API Reference</a>
              <a href="#">Blog</a>
              <a href="#">Support</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © 2026 PRISM FLUX. All rights reserved.
          </div>
          <div className="footer-credits">
            Designed by <a href="https://templatemo.com" rel="nofollow" target="_blank">TemplateMo</a>
          </div>
        </div>
      </footer>
    </>
  );
}
