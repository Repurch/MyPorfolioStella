import { useState, useEffect, useRef } from 'react';
import './App.css';
import { FaCertificate, FaWhatsapp } from 'react-icons/fa';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const sections = useRef([]);

  // Smooth scrolling and section detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      sections.current.forEach(section => {
        if (!section) return;
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  // Validate form function
  const validateForm = () => {
    let errors = {};
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Message validation
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setFormLoading(true);
      
      // Create WhatsApp message
      const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
      
      // Open WhatsApp with pre-filled message
      window.open(`https://wa.me/2348122066626?text=${whatsappMessage}`, '_blank');
      
      // Simulate loading
      setTimeout(() => {
        setFormLoading(false);
        setFormSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        
        // Reset form after 5 seconds
        setTimeout(() => setFormSubmitted(false), 5000);
      }, 1500);
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src="./src/assets/stell.png" alt="Stella's Logo" width={60} height={50} />
          </div>
          <div className="nav-links">
            {['home', 'about', 'projects', 'contact', 'testimonials', 'certification'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`nav-link ${activeSection === item ? 'active' : ''}`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="social-links">
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
        <a href="#">Twitter</a>
        <a href="#">Instagram</a>
        <a href="#">Facebook</a>
        <a href="#">Discord</a>
        <a href="#">TikTok</a>
        <a href="#">YouTube</a>
      </div>

      {/* Hero Section */}
      <section 
        id="home" 
        ref={el => sections.current[0] = el} 
        className="hero"
      >
        <div className="hero-content">
          <div className='bac-img-twin'>
            <h1 className="hero-title">
              <span>Hi, I'm </span> <br />
              <span className="highlight">Stella Onyinyechi</span>
              <span>.</span>
            </h1>
            <h2 className="hero-subtitle">Software Developer</h2>
            <p className="hero-text">
              I build exceptional digital experiences with modern technologies and clean code.
            </p>
            <button 
              onClick={() => scrollToSection('projects')}
              className="cta-button"
            >
              View My Work
            </button>
          </div>
          <div className="bac-img">
            <img src="./src/assets/mee.jpg" alt="Stella Onyinyechi" width={500} />
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="chevron"></div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        ref={el => sections.current[1] = el} 
        className="about"
      >
        <div className="section-container">
          <h2 className="section-title">
            <span className="highlight">About</span> Me
          </h2>
          
          <div className="about-content">
            <div className="about-image-container">
              <div className="about-image"></div>
            </div>
            
            <div className="about-text">
              <h3>Who I Am</h3>
              <p>
                I'm a passionate web developer with 3+ years of experience creating modern, responsive websites and applications. 
                I specialize in JavaScript frameworks like React and enjoy solving complex problems with clean, efficient code.
              </p>
              
              <h3>My Skills</h3>
              <div className="skills-grid">
                {['JavaScript', 'React', 'HTML5', 'CSS3', 'Node.js', 'MongoDB'].map((skill, index) => (
                  <div 
                    key={index} 
                    className="skill-card"
                  >
                    <div className="skill-icon">{skill.charAt(0)}</div>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
              
              <button className="download-button">
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        id="projects" 
        ref={el => sections.current[2] = el} 
        className="projects"
      >
        <div className="section-container">
          <h2 className="section-title">
            My <span className="highlight">Projects</span>
          </h2>
          <p className="section-subtitle">
            Here are some of my recent projects. Each one was built to solve a specific problem or explore new technologies.
          </p>
          
          <div className="projects-grid">
            {[
              {
                title: "E-Commerce Platform",
                description: "A full-stack e-commerce solution with React, Node.js, and MongoDB.",
                tags: ["React", "Node.js", "MongoDB"],
              },
              {
                title: "Task Management App",
                description: "A productivity application for organizing tasks with drag-and-drop functionality.",
                tags: ["React", "Firebase", "CSS3"],
              },
              {
                title: "Weather Dashboard",
                description: "Real-time weather information with interactive maps and forecasts.",
                tags: ["JavaScript", "API", "HTML5"],
              }
            ].map((project, index) => (
              <div 
                key={index}
                className="project-card"
              >
                <div className="project-image"></div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href="#">View Code</a>
                    <a href="#">Live Demo</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        ref={el => sections.current[3] = el} 
        className="contact"
      >
        <div className="section-container">
          <h2 className="section-title">
            Get In <span className="highlight">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
          </p>
          
          <div className="contact-options">
            <div className="contact-form-container">
              {formSubmitted ? (
                <div className="thank-you-message">
                  <div className="checkmark">✓</div>
                  <h3>Thank You!</h3>
                  <p>Your message has been sent successfully. I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      minLength="2"
                    />
                    <span className="error-message">{formErrors.name}</span>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="error-message">{formErrors.email}</span>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      minLength="10"
                    ></textarea>
                    <span className="error-message">{formErrors.message}</span>
                  </div>
                  
                  <button
                    type="submit"
                    className="submit-button"
                    disabled={formLoading}
                  >
                    {formLoading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
            
            <div className="whatsapp-contact">
              <div className="whatsapp-icon">
                <FaWhatsapp />
              </div>
              <h3>Chat directly on WhatsApp</h3>
              <p>Prefer instant messaging? Reach out to me directly on WhatsApp for quick responses.</p>
              <a 
                href="https://wa.me/2348122066626" 
                target="_blank" 
                rel="noopener noreferrer"
                className="whatsapp-button"
              >
                <FaWhatsapp />
                Message on WhatsApp
              </a>
              <small>Typically replies within a few hours</small>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        id="testimonials"
        ref={el => sections.current[4] = el} 
        className="testimonials"
      >
        <div className="section-container">
          <h2 className="section-title">
            Client <span className="highlight">Testimonials</span>
          </h2>
          <p className="section-subtitle">
            Here's what clients and colleagues have to say about working with me.
          </p>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-content">
                "Stella delivered an exceptional e-commerce platform for our business. 
                Her attention to detail and problem-solving skills made the entire process 
                smooth and efficient. The site has significantly increased our online sales."
              </p>
              <div className="testimonial-author">
                <div className="author-image">JD</div>
                <div className="author-details">
                  <span className="author-name">John Doe</span>
                  <span className="author-role">CEO, Fashion Retailer</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-content">
                "I've worked with many developers, but Stella stands out with her creativity 
                and technical expertise. She transformed our complex requirements into a 
                user-friendly application that our team loves using daily."
              </p>
              <div className="testimonial-author">
                <div className="author-image">SM</div>
                <div className="author-details">
                  <span className="author-name">Sarah Miller</span>
                  <span className="author-role">Product Manager, TechCorp</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-content">
                "Stella's ability to understand our vision and translate it into a functional 
                website was impressive. She was responsive, professional, and delivered ahead 
                of schedule. I highly recommend her services."
              </p>
              <div className="testimonial-author">
                <div className="author-image">RJ</div>
                <div className="author-details">
                  <span className="author-name">Robert Johnson</span>
                  <span className="author-role">Marketing Director, StartupCo</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-content">
                "The weather dashboard Stella developed for our organization has been invaluable. 
                It's both visually appealing and highly functional, providing our team with 
                accurate data in an easily digestible format."
              </p>
              <div className="testimonial-author">
                <div className="author-image">EW</div>
                <div className="author-details">
                  <span className="author-name">Emma Wilson</span>
                  <span className="author-role">Operations Manager, ClimateOrg</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section 
        id="certification" 
        ref={el => sections.current[5] = el} 
        className="certification"
      >
        <div className="section-container">
          <h2 className="section-title">
            My <span className="highlight">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Here are some of the certifications I've earned to enhance my skills and knowledge.
          </p>
          
          <div className="certifications-grid">
            <div className="certification-card">
              <div className="certification-header">
                <div className="certification-icon">
                  <FaCertificate />
                </div>
                <h3 className="certification-title">Full Stack Web Development</h3>
              </div>
              <div className="certification-body">
                <div className="certification-org">Script Route Academy</div>
                <div className="certification-date">Issued: June 2023 - Expires: Never</div>
                <p className="certification-desc">
                  Comprehensive full-stack development program covering HTML, CSS, JavaScript, 
                  React, Node.js, Express, and MongoDB.
                </p>
                <a href="#" className="certification-link">
                  View Certificate
                  <span className="link-icon">→</span>
                </a>
              </div>
            </div>
            
            <div className="certification-card">
              <div className="certification-header">
                <div className="certification-icon">
                  <FaCertificate />
                </div>
                <h3 className="certification-title">Advanced React Development</h3>
              </div>
              <div className="certification-body">
                <div className="certification-org">Meta</div>
                <div className="certification-date">Issued: March 2023 - Expires: March 2025</div>
                <p className="certification-desc">
                  Advanced concepts in React including hooks, context API, performance 
                  optimization, and testing with Jest.
                </p>
                <a href="#" className="certification-link">
                  View Certificate
                  <span className="link-icon">→</span>
                </a>
              </div>
            </div>
            
            <div className="certification-card">
              <div className="certification-header">
                <div className="certification-icon">
                  <FaCertificate />
                </div>
                <h3 className="certification-title">AWS Certified Developer</h3>
              </div>
              <div className="certification-body">
                <div className="certification-org">Amazon Web Services</div>
                <div className="certification-date">Issued: January 2023 - Expires: January 2026</div>
                <p className="certification-desc">
                  Professional certification demonstrating expertise in developing and 
                  maintaining applications on AWS.
                </p>
                <a href="#" className="certification-link">
                  View Certificate
                  <span className="link-icon">→</span>
                </a>
              </div>
            </div>
            
            <div className="certification-card">
              <div className="certification-header">
                <div className="certification-icon">
                  <FaCertificate />
                </div>
                <h3 className="certification-title">Responsive Web Design</h3>
              </div>
              <div className="certification-body">
                <div className="certification-org">FreeCodeCamp</div>
                <div className="certification-date">Issued: November 2022 - No Expiration</div>
                <p className="certification-desc">
                  Certification covering responsive design principles, CSS flexbox, grid, 
                  and accessibility best practices.
                </p>
                <a href="#" className="certification-link">
                  View Certificate
                  <span className="link-icon">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="copyright">
            © {new Date().getFullYear()} Stella Developer. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;